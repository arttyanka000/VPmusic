// api/status.js — Vercel Serverless Function
// GET /api/status — проверка доступности Яндекс.Музыки API

const YM_TOKEN = process.env.YM_TOKEN || "y0__wgBENe9z4cFGN74BiCm1YC5GjCO5v2CCEVQfxAcSavD_icMqUxbFfYp51Uc";
const DESKTOP_CLIENT = "YandexMusicDesktopAppWindows/5.95.0";

export default async function handler(req, res) {
  if (req.method === "OPTIONS") return res.status(200).json({ ok: true });

  let ok = false;
  try {
    const r = await fetch("https://api.music.yandex.net/accounts/users/all", {
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; rv:119.0) Gecko/20100101 Firefox/119.0",
        "Accept": "application/json",
        "Authorization": `OAuth ${YM_TOKEN}`,
        "X-Yandex-Music-Client": DESKTOP_CLIENT,
      },
    });
    ok = !!(await r.json());
  } catch {}

  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
  res.setHeader("Access-Control-Allow-Methods", "GET,OPTIONS");
  return res.status(200).json({ ok });
}
