// api/search.js — Vercel Serverless Function (прокси в Яндекс.Музыку)
// Хост Яндекса: https://api.music.yandex.net  (с точкой! не api-music…)
// Все успешные ответы имеют вид {invocationInfo, result} — данные лежат в result.
export default async function handler(req, res) {
  // CORS preflight
  if (req.method === "OPTIONS") {
    return res.status(200).json({ ok: true });
  }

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
      json = await ym(`/search?text=${q}&type=${type}&page=${page}`);
    } else if (path === "/recommendations") {
      json = await ym("/feed");
    } else if (path.startsWith("/track/")) {
      const id = path.split("/").pop();
      json = await ym("/tracks/", [["track-ids", id]]);
    } else if (path.startsWith("/stream/")) {
      const id = path.split("/").pop();
      json = await ym(`/tracks/${id}/download-info`);
    } else if (path === "/download") {
      const body = req.body ?? {};
      const ids = Array.isArray(body.ids) ? body.ids : Object.values(body.ids ?? {});
      if (!ids.length) return res.status(400).json({ error: "ids?" });
      json = await ym("/tracks/", ids.map((id) => ["track-ids", String(id)]));
    } else if (path === "/playlist-add") {
      const body = req.body ?? {};
      const link = String(body.link ?? "").trim();
      if (!link) return res.status(400).json({ error: "link?" });

      const m = link.match(/(?:album|playlist)\/(\d+)/);
      const trm = link.match(/track\/(\d+)/);
      if (trm) {
        json = await ym("/tracks/", [["track-ids", trm[1]]]);
      } else if (m) {
        const kind = m[0].includes("album") ? "albums" : "playlists";
        json = kind === "albums"
          ? await ym(`/albums/${m[1]}`)
          : await ym("/playlists/list", [["playlistIds", m[1]]]);
      } else {
        return res.status(400).json({ error: "не распознал ссылку" });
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
      return res.status(200).json({ ok, token: process.env.YM_TOKEN ? "есть" : "нет" });
    } else {
      return res.status(404).json({ error: `неизвестный путь ${path}` });
    }
  } catch (e) {
    return res.status(500).json({ error: String(e?.message ?? e) });
  }

  // CORS для всех ответов
  res.setHeader("Access-Control-Allow-Origin", "*");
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
// 3 попытки на сетевых ошибках + ретрай с Bearer вместо OAuth, если токен задан и ответ не 200.
async function ym(path, pairs) {
  const base = "https://api.music.yandex.net";
  const headers = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; rv:119.0) Gecko/20100101 Firefox/119.0",
    "Accept": "application/json"
  };
  if (pairs && pairs.length) {
    headers["Content-Type"] = "application/x-www-form-urlencoded";
  }
  const token = process.env.YM_TOKEN;
  if (token) headers["Authorization"] = `OAuth ${token}`;

  let body = null;
  if (pairs && pairs.length) {
    body = pairs.map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v)}`).join("&");
  }

  let res, err;
  for (let i = 0; i < 3; i++) {
    try {
      res = await fetch(base + path, { headers, body, signal: AbortSignal.timeout(12000) });
      break;
    } catch (e) {
      err = e;
      await new Promise((r) => setTimeout(r, 250 * (i + 1)));
    }
  }
  if (!res) {
    const c = (err && err.cause) || err || {};
    throw new Error(`сеть на ${path}: ${c.code ?? c.name ?? c.message ?? "unknown"}`);
  }

  if (!res.ok && token) {
    headers["Authorization"] = `Bearer ${token}`;
    try { const r2 = await fetch(base + path, { headers, body }); res = r2; } catch {}
  }
  if (!res.ok) throw new Error(`${res.status} на ${path}`);
  return await res.json();
}

// Fallback для совместимости (CJS-компиляция @vercel/node)
if (typeof module !== "undefined" && module.exports) {
  module.exports = { default: handler, handler };
}
