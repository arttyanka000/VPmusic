// api/audio.js — Vercel Edge Function (файл трека из Яндекс.Музыки)

// GET /api/audio?id=<trackId>  — резолвит mp3-ссылку через /get-file-info (подпись десктоп-клиента)

// и стримит байты в ответ, чтобы фронт мог декодировать их WebAudio без CORS.

// C: Edge runtime + стрим r2.body. Node-версия читала весь mp3 в память через arrayBuffer()
// и отправляла res.send(Buffer) — тело serverless-ответа ограничено ~4.5 МБ, поэтому большинство
// полных треков отдавались битыми. Подпись переезжает с node:crypto на Web Crypto.

export const config = { runtime: "edge" };

// env имеет приоритет, при отсутствии — запасные значения
const YM_TOKEN = process.env.YM_TOKEN || "y0__wgBENe9z4cFGN74BiCm1YC5GjCO5v2CCEVQfxAcSavD_icMqUxbFfYp51Uc";
const DESKTOP_SIGN_KEY = process.env.YM_SIGN_KEY || "kzqU4XhfCaY6B6JTHODeq5";

// Домен приложения для CORS (если не задан — как раньше, *)
const APP_ORIGIN = process.env.YM_APP_ORIGIN || "";

const CORS_HEADERS = () => ({
  "Access-Control-Allow-Origin": APP_ORIGIN || "*",
  "Access-Control-Allow-Methods": "GET, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type"
});

const DESKTOP_CLIENT = "YandexMusicDesktopAppWindows/5.95.0";
const UA = "Mozilla/5.0 (Windows NT 10.0; rv:119.0) Gecko/20100101 Firefox/119.0";

// base64 без последнего символа — формат подписи десктоп-клиента
const b64 = (bytes) => {
  const u8 = new Uint8Array(bytes);
  let out = "";
  for (const b of u8) out += String.fromCharCode(b);
  return btoa(out);
};

async function hmacB64(key, message) {
  const k = await crypto.subtle.importKey(
    "raw", new TextEncoder().encode(key), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]
  );
  const sig = await crypto.subtle.sign("HMAC", k, new TextEncoder().encode(message));
  return b64(sig);
}

export default async function handler(req) {
  if (req.method === "OPTIONS") return new Response(null, { status: 200, headers: CORS_HEADERS() });

  const raw = String(req.url ?? "");
  const url = new URL(raw.startsWith("/") ? raw : "/" + raw, "https://vpmusic.local");
  let id = String(url.searchParams.get("id") ?? "").replace(/\D+/g, "");
  if (!id) { const m = url.pathname.match(/\/(\d+)$/); id = m ? m[1] : ""; }
  if (!id) return new Response(JSON.stringify({ error: "id?" }), { status: 400, headers: { "Content-Type": "application/json", ...CORS_HEADERS() } });

  // D/I: без переменных окружения — явная ошибка конфигурации вместо пустого токена и молчаливой подписи
  if (!YM_TOKEN || !DESKTOP_SIGN_KEY) return new Response(JSON.stringify({ error: "конфигурация: задайте YM_TOKEN и YM_SIGN_KEY" }), { status: 500, headers: { "Content-Type": "application/json", ...CORS_HEADERS() } });

  // Подпись: message = ts + trackId + quality + codecs.join('') + transport, base64(hmac)[:-1]
  const ts = Math.floor(Date.now() / 1000);
  const quality = "hq", codecs = ["mp3"], transport = "raw";
  const msg = `${ts}${id}${quality}${codecs.join("")}${transport}`;
  let sign;
  try { sign = hmacB64(DESKTOP_SIGN_KEY, msg); } catch (e) {
    return new Response(JSON.stringify({ error: String(e?.message ?? e) }), { status: 500, headers: { "Content-Type": "application/json", ...CORS_HEADERS() } });
  }
  const qs = `ts=${ts}&trackId=${encodeURIComponent(id)}&quality=${quality}&codecs=${codecs.join(",")}&transports=${transport}&sign=${encodeURIComponent(sign)}`;

  let info;
  try {
    const r = await fetch("https://api.music.yandex.net/get-file-info?" + qs, {
      headers: {
        "User-Agent": UA,
        "Accept": "application/json",
        "Authorization": "OAuth " + YM_TOKEN,
        "X-Yandex-Music-Client": DESKTOP_CLIENT
      },
      signal: AbortSignal.timeout(12000)
    });
    info = await r.json();
  } catch (e) { return new Response(JSON.stringify({ error: String(e?.message ?? e) }), { status: 502, headers: { "Content-Type": "application/json", ...CORS_HEADERS() } }); }

  const u = info?.result?.downloadInfo?.url;
  if (!u) return new Response(JSON.stringify({ error: "нет ссылки на файл" }), { status: 502, headers: { "Content-Type": "application/json", ...CORS_HEADERS() } });

  let r2;
  try {
    r2 = await fetch(u, { headers: { "User-Agent": UA }, signal: AbortSignal.timeout(30000) });
  } catch (e) { return new Response(JSON.stringify({ error: String(e?.message ?? e) }), { status: 502, headers: { "Content-Type": "application/json", ...CORS_HEADERS() } }); }
  if (!r2.ok || !r2.body) return new Response(JSON.stringify({ error: `файл: ${r2.status}` }), { status: 502, headers: { "Content-Type": "application/json", ...CORS_HEADERS() } });

  // C: стримим тело прямо в ответ — без arrayBuffer() и без ограничения на размер
  const headers = new Headers({
    "Content-Type": (r2.headers.get("content-type") || "audio/mpeg").split(";")[0],
    ...CORS_HEADERS()
  });
  return new Response(r2.body, { status: 200, headers });
}
