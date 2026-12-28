// api/track/[id].js — метаданные YM-трека по ID (подпись десктоп-клиента)
// GET /api/track/<trackId>  →  { result: [{ title, artists, coverUri }] }

const DEFAULT_TOKEN = "y0__wgBENe9z4cFGN74BiCm1YC5v2CCEVQfxAcSavD_icMqUxbFfYp51Uc";
const DESKTOP_SIGN_KEY = "kzqU4XhfCaY6B6JTHODeq5";
const DESKTOP_CLIENT = "YandexMusicDesktopAppWindows/5.95.0";

export default async function handler(req, res) {
  const id = (req.query.id || req.url.split("/api/track/")[1] || "").replace(/[^0-9]/g, "");
  if (!id) return res.status(400).json({ error: "no id" });

  try {
    const path = `/track/${id}.php?type=stocks%2Bfact`;
    const timestamp = String(Math.floor(Date.now() / 1000));
    const signData = `${DESKTOP_CLIENT} GET ${path} HTTP/1.1`;
    const { createHmac } = await import("node:crypto");
    const tsPlusKey = DESKTOP_SIGN_KEY + timestamp;
    const sign = createHmac("sha1", tsPlusKey).update(signData).digest("hex");

    const r = await fetch(`https://api.music.yandex.net` + path, {
      headers: {
        "Authorization": DEFAULT_TOKEN,
        "X-Client-Os-Version": timestamp,
        "Yandexmusic-Desktop-LoginToken": sign,
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; rv:119.0) Gecko/20100101",
      },
    });

    const json = await r.json();
    return res.status(200).json({ result: json && json.result ? [json.result] : [] });
  } catch (e) {
    return res.status(500).json({ error: String(e) });
  }
}
