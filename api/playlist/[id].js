// api/playlist/[id].js — Vercel Serverless Function
// GET /api/playlist/{playlistId} — данные о плейлисте из Яндекс.Музыки

const YM_TOKEN = process.env.YM_TOKEN || "y0__wgBENe9z4cFGN74BiCm1YC5GjCO5v2CCEVQfxAcSavD_icMqUxbFfYp51Uc";
const DESKTOP_CLIENT = "YandexMusicDesktopAppWindows/5.95.0";

export default async function handler(req, res) {
  if (req.method === "OPTIONS") return res.status(200).json({ ok: true });

  const id = (req.query.id || req.url.split("/").pop() || "").replace(/[^0-9]/g, "");
  if (!id) {
    res.setHeader("Access-Control-Allow-Origin", "*");
    return res.status(400).json({ error: "нет id" });
  }

  let json;
  try {
    const r = await fetch(`https://api.music.yandex.net/playlists/${id}`, {
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; rv:119.0) Gecko/20100101 Firefox/119.0",
        "Accept": "application/json",
        "Authorization": `OAuth ${YM_TOKEN}`,
        "X-Yandex-Music-Client": DESKTOP_CLIENT,
      },
    });
    json = await r.json();
  } catch (e) {
    res.setHeader("Access-Control-Allow-Origin", "*");
    return res.status(502).json({ error: String(e?.message ?? e) });
  }

  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
  res.setHeader("Access-Control-Allow-Methods", "GET,OPTIONS");
  return res.status(200).json(json);
}
