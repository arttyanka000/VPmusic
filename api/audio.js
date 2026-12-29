// api/audio.js — Vercel Serverless Function (файл трека из Яндекс.Музыки)

// GET /api/audio?id=<trackId>  — резолвит mp3-ссылку через /get-file-info (подпись десктоп-клиента)

// и стримит байты назад, чтобы фронт мог декодировать их WebAudio без CORS.

import { createHmac } from "node:crypto";



const YM_TOKEN = process.env.YM_TOKEN || "";

const DESKTOP_SIGN_KEY = process.env.YM_SIGN_KEY || ""; // ключ подписи десктоп-приложения

// Домен приложения для CORS (если не задан — как раньше, *)

const APP_ORIGIN = process.env.YM_APP_ORIGIN || "";

const DESKTOP_CLIENT = "YandexMusicDesktopAppWindows/5.95.0";

const UA = "Mozilla/5.0 (Windows NT 10.0; rv:119.0) Gecko/20100101 Firefox/119.0";



export default async function handler(req, res) {

  if (req.method === "OPTIONS") return res.status(200).json({ ok: true });



  const raw = String(req.url ?? "");

  const url = new URL(raw.startsWith("/") ? raw : "/" + raw, "https://vpmusic.local");

  let id = String(url.searchParams.get("id") ?? "").replace(/\D+/g, "");

  if (!id) { const m = url.pathname.match(/\/(\d+)$/); id = m ? m[1] : ""; }

  if (!id) { res.setHeader("Access-Control-Allow-Origin", APP_ORIGIN || "*"); return res.status(400).json({ error: "id?" }); }



  if (!YM_TOKEN || !DESKTOP_SIGN_KEY) {

    res.setHeader("Access-Control-Allow-Origin", APP_ORIGIN || "*");

    return res.status(500).json({ error: "YM_TOKEN / YM_SIGN_KEY не заданы (переменные окружения Vercel)" });

  }

  // Подпись: message = ts + trackId + quality + codecs.join('') + transport, base64(hmac)[:-1]

  const ts = Math.floor(Date.now() / 1000);

  const quality = "hq", codecs = ["mp3"], transport = "raw";

  const msg = `${ts}${id}${quality}${codecs.join("")}${transport}`;

  const sign = createHmac("sha256", DESKTOP_SIGN_KEY).update(msg).digest("base64").slice(0, -1);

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

  } catch (e) { return res.status(502).json({ error: String(e?.message ?? e) }); }



  const u = info?.result?.downloadInfo?.url;

  if (!u) return res.status(502).json({ error: "нет ссылки на файл", info });



  let r2;

  try {

    r2 = await fetch(u, { headers: { "User-Agent": UA }, signal: AbortSignal.timeout(30000) });

  } catch (e) { return res.status(502).json({ error: String(e?.message ?? e) }); }

  if (!r2.ok) return res.status(502).json({ error: `файл: ${r2.status}` });



  const ab = await r2.arrayBuffer();

  res.setHeader("Content-Type", (r2.headers.get("content-type") || "audio/mpeg").split(";")[0]);

  res.setHeader("Access-Control-Allow-Origin", APP_ORIGIN || "*");

  return res.status(200).send(Buffer.from(ab));

}



// Fallback для совместимости (CJS-компиляция @vercel/node)

if (typeof module !== "undefined" && module.exports) {

  module.exports = { default: handler, handler };

}

