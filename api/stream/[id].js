// api/stream/[id].js — Vercel Serverless Function
// GET /api/stream/{trackId} — резолвит прямую mp3-ссылку через /get-file-info

import { createHmac } from "node:crypto";

const YM_TOKEN = process.env.YM_TOKEN || "y0__wgBENe9z4cFGN74BiCm1YC5GjCO5v2CCEVQfxAcSavD_icMqUxbFfYp51Uc";
const DESKTOP_SIGN_KEY = process.env.YM_SIGN_KEY || "kzqU4XhfCaY6B6JTHODeq5";
const DESKTOP_CLIENT = "YandexMusicDesktopAppWindows/5.95.0";

export default async function handler(req, res) {
  if (req.method === "OPTIONS") return res.status(200).json({ ok: true });

  const id = (req.query.id || req.url.split("/").pop() || "").replace(/[^0-9]/g, "");
  if (!id) {
    res.setHeader("Access-Control-Allow-Origin", "*");
    return res.status(400).json({ error: "нет id" });
  }

  const ts = Math.floor(Date.now() / 1000);
  const quality = "hq", codecs = ["mp3"], transport = "raw";
  const msg = `${ts}${id}${quality}${codecs.join("")}${transport}`;
  const sign = createHmac("sha256", DESKTOP_SIGN_KEY).update(msg).digest("base64").slice(0, -1);
  const qs = `ts=${ts}&trackId=${encodeURIComponent(id)}&quality=${quality}&codecs=${codecs.join(",")}&transports=${transport}&sign=${encodeURIComponent(sign)}`;

  let json;
  try {
    const r = await fetch("https://api.music.yandex.net/get-file-info?" + qs, {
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
