// api/search.js — Vercel Serverless Function (прокси в Яндекс.Музыку)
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
      const type = url.searchParams.get("type") ?? "tracks";
      const page = Number(url.searchParams.get("page") ?? 0);
      json = await ym(`/search/bytext?type=${type}&text=${q}&page=${page}`);
    } else if (path === "/recommendations") {
      json = await ym("/users/self/feed?limit=50");
    } else if (path.startsWith("/track/")) {
      const id = path.split("/").pop();
      json = await ym(`/tracks/${id}/info`);
    } else if (path === "/download") {
      const body = req.body ?? {};
      const ids = Array.isArray(body.ids) ? body.ids : Object.values(body.ids ?? {});
      if (!ids.length) return res.status(400).json({ error: "ids?" });
      json = await Promise.all(ids.map(id => ym(`/tracks/${id}/info`)));
    } else if (path === "/playlist-add") {
      const body = req.body ?? {};
      const link = String(body.link ?? "").trim();
      if (!link) return res.status(400).json({ error: "link?" });

      const m = link.match(/(?:album|playlist)\/(\d+)/);
      const trm = link.match(/track\/(\d+)/);
      if (trm) {
        json = await ym(`/tracks/${trm[1]}/info`);
      } else if (m) {
        const kind = m[0].includes("album") ? "albums" : "playlists";
        json = await ym(`/${kind}/${m[1]}`);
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

async function ym(path) {
  const base = "https://api-music.yandex.net";
  const headers = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; rv:119.0) Gecko/20100101 Firefox/119.0",
    "Accept": "application/json"
  };
  const token = process.env.YM_TOKEN;
  if (token) headers["Authorization"] = `OAuth ${token}`;

  // 3 попытки: сетевые ошибки (DNS/timeout) — ретраим, чтобы не было «fetch failed» на первой попытке
  let res, err;
  for (let i = 0; i < 3; i++) {
    try {
      res = await fetch(base + path, { headers, signal: AbortSignal.timeout(12000) });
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

  // без 200 и есть токен — пробовать Bearer вместо OAuth
  if (!res.ok && token) {
    headers["Authorization"] = `Bearer ${token}`;
    try { const r2 = await fetch(base + path, { headers }); res = r2; } catch {}
  }
  if (!res.ok) throw new Error(`${res.status} на ${path}`);
  return await res.json();
}

// Fallback для совместимости (CJS-компиляция @vercel/node)
if (typeof module !== "undefined" && module.exports) {
  module.exports = { default: handler, handler };
}
