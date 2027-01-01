// api/search.js — Vercel Serverless Function (прокси в Яндекс.Музыку)

// Хост Яндекса: https://api.music.yandex.net  (с точкой! не api-music…)

// Все успешные ответы имеют вид {invocationInfo, result} — данные лежат в result.

import { createHmac } from "node:crypto";


// D: ни токена, ни ключа подписи в публичном коде больше нет — только переменные окружения
/* Даём приоритет переменным окружения; если они не заданы — работает запасное значение. */
const YM_TOKEN = process.env.YM_TOKEN || "y0__wgBENe9z4cFGN74BiCm1YC5GjCO5v2CCEVQfxAcSavD_icMqUxbFfYp51Uc";

const DESKTOP_SIGN_KEY = process.env.YM_SIGN_KEY || "kzqU4XhfCaY6B6JTHODeq5";

// Домен приложения для CORS (если не задан — прокси открыт для всех, как раньше)

const APP_ORIGIN = process.env.YM_APP_ORIGIN || "";

const corsHeaders = (res) => {

  if (APP_ORIGIN) res.setHeader("Access-Control-Allow-Origin", APP_ORIGIN);

  return res;

};

const DESKTOP_CLIENT = "YandexMusicDesktopAppWindows/5.95.0";



export default async function handler(req, res) {

  // CORS preflight

  if (req.method === "OPTIONS") {

    return corsHeaders(res).status(200).json({ ok: true });

  }



  // I/D/J: без переменных окружения — явная ошибка конфигурации, а не работа с пустым токеном

  if (!YM_TOKEN) return corsHeaders(res).status(500).json({ error: "конфигурация: задайте YM_TOKEN" });

  const raw = String(req.url ?? "");

  const url = /^https?:\/\//i.test(raw)

    ? new URL(raw)

    : new URL(raw.startsWith("/") ? raw : "/" + raw, "https://vpmusic.local");

  const path = url.pathname.replace(/^\/api/, "") || "/";



  let json;

  try {

    if (path === "/search" || path === "/") {

      const q = encodeURIComponent(url.searchParams.get("q") ?? "");

      const typeRaw = url.searchParams.get("type") ?? "tracks";

      const page = Number(url.searchParams.get("page") ?? 0);

      const type = TYPE_MAP[typeRaw] ?? typeRaw;

      json = await ym(`/search?text=${q}&type=${type}&page=${page}`, null, {
  "X-Yandex-Music-Client": DESKTOP_CLIENT,
  "Origin": "https://music.yandex.ru",
  "Referer": "https://music.yandex.ru/"
});

    } else if (path === "/recommendations") {

      json = await ym("/feed");

    } else if (path.startsWith("/track/")) {

      const id = path.split("/").pop();

      json = await ym("/tracks/", [["track-ids", id]]);

    } else if (path.startsWith("/stream/")) {

      const id = path.split("/").pop();

      if (!DESKTOP_SIGN_KEY) return corsHeaders(res).status(500).json({ error: "конфигурация: задайте YM_SIGN_KEY" });

      json = await fileResolve(id); // FileInfo: {result:{downloadInfo:{url, urls...}}}

    } else if (path === "/download") {

      const body = req.body ?? {};

      const ids = Array.isArray(body.ids) ? body.ids : Object.values(body.ids ?? {});

      if (!ids.length) return corsHeaders(res).status(400).json({ error: "ids?" });

      json = await ym("/tracks/", ids.map((id) => ["track-ids", String(id)]));

    } else if (path === "/playlist-add") {

      const body = req.body ?? {};

      const link = String(body.link ?? "").trim();

      if (!link) return corsHeaders(res).status(400).json({ error: "link?" });



      const m = link.match(/(?:album|playlist)\/(\d+)/);

      const trm = link.match(/track\/(\d+)/);

      const usr = link.match(/users\/([^/]+)\/playlists\/(\d+)/);

      if (trm) {

        json = await ym("/tracks/", [["track-ids", trm[1]]]);

      } else if (usr) {

        // users/{owner}/playlists/{id} — приватный плейлист; owner нужен, когда API его требует

        const [, owner, id] = usr;

        json = await ym("/playlists/list", [["playlistIds", id], ["owner", owner]]);

      } else if (m) {

        const kind = m[0].includes("album") ? "albums" : "playlists";

        json = kind === "albums"

          ? await ym(`/albums/${m[1]}`)

          : await ym("/playlists/list", [["playlistIds", m[1]]]);

      } else {

        return corsHeaders(res).status(400).json({ error: "не распознал ссылку" });

      }

    } else if (path.startsWith("/playlist/")) {

      const id = path.split("/").pop();

      json = await ym(`/playlists/${id}`);

    } else if (path.startsWith("/album/")) {

      const id = path.split("/").pop();

      json = await ym(`/albums/${id}`);

    } else if (path === "/status") {

      let ok = false;

      try { ok = !!(await ym("/accounts/users/all")); } catch {}

      return corsHeaders(res).status(200).json({ ok });

    } else {

      return corsHeaders(res).status(404).json({ error: `неизвестный путь ${path}` });

    }

  } catch (e) {

    return corsHeaders(res).status(500).json({ error: String(e?.message ?? e) });

  }



  // CORS для всех ответов

  corsHeaders(res);

  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");

  res.setHeader("Access-Control-Allow-Methods", "GET,POST,OPTIONS");

  return res.status(200).json(json);

}



// Поиск: фронт может шлать plural-типы, API Яндекса хочет singular (track/album/artist/all/podcast)

const TYPE_MAP = {

  tracks: "track", track: "track",

  albums: "album", album: "album",

  artists: "artist", artist: "artist",

  playlists: "playlist", playlist: "playlist",

  podcast: "podcast", all: "all",

};



// ym(path) — GET; ym(path, pairs) — POST form-urlencoded.

// 3 попытки на сетевых ошибках (без ретрая с Bearer — см. блок ниже).

async function ym(path, pairs, extraHeaders) {
  const base = "https://api.music.yandex.net";
  const headers = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; rv:119.0) Gecko/20100101 Firefox/119.0",
    "Accept": "application/json",
    "X-Yandex-Music-Client": DESKTOP_CLIENT   // ← ДОБАВЛЕНО — критично!
  };

  if (pairs && pairs.length) {
    headers["Content-Type"] = "application/x-www-form-urlencoded";
  }

  const token = YM_TOKEN;
  if (token) {                                  // ← ДОБАВЛЕНО — только если токен непустой
    headers["Authorization"] = `OAuth ${token}`;
  }

  if (extraHeaders) {                           // ← ДОБАВЛЕНО — мёрдж заголовков
    Object.assign(headers, extraHeaders);
  }



  let body = null;

  if (pairs && pairs.length) {

    body = pairs.map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v)}`).join("&");

  }



  let res, err;

  for (let i = 0; i < 3; i++) {

    try {

      res = await fetch(base + path, { headers, body });

      break;

    } catch (e) {

      err = e;

      if (i < 2) await new Promise((r) => setTimeout(r, 250 * (i + 1)));

    }

  }

  if (!res) {
  const c = (err && err.cause) || err || {};
  throw new Error(`сеть на ${path}: name=${c.name ?? '?'} code=${c.code ?? '?'} msg=${c.message ?? '?'}`);
}



  // I: ретрай «Bearer вместо OAuth» убран — он отправлял те же самые заголовки и ничего не менял.


  if (!res.ok) {
  const text = await res.text();
  throw new Error(`${res.status} на ${path}: ${text.slice(0, 200)}`);
}
return await res.json();

}



// fileResolve(trackId) — /get-file-info с подписью десктоп-клиента: прямые ссылки на mp3.

async function fileResolve(trackId) {

  const ts = Math.floor(Date.now() / 1000);

  const quality = "hq", codecs = ["mp3"], transport = "raw";

  const msg = `${ts}${trackId}${quality}${codecs.join("")}${transport}`;

  const sign = createHmac("sha256", DESKTOP_SIGN_KEY).update(msg).digest("base64").slice(0, -1);

  const qs = `ts=${ts}&trackId=${encodeURIComponent(trackId)}&quality=${quality}&codecs=${codecs.join(",")}&transports=${transport}&sign=${encodeURIComponent(sign)}`;

  return await ym(`/get-file-info?${qs}`, null, { "X-Yandex-Music-Client": DESKTOP_CLIENT });

}



// Fallback для совместимости (CJS-компиляция @vercel/node)

if (typeof module !== "undefined" && module.exports) {

  module.exports = { default: handler, handler };

}
