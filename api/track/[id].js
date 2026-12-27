// api/track/[id].js — Vercel Serverless Function (метаданные YM-трека по ID)
// GET /api/track/<trackId>  →  { result: { title, artists, coverUri } }

import { createHmac } from "node:crypto";

const DEFAULT_TOKEN = "y0__wgBENe9z4cFGN74BiCm1YC5GjCO5v2CCEVQfxAcSavD_icMqUxbFfYp51Uc";
const DESKTOP_SIGN_KEY = "kzqU4XhfCaY6B6JTHODeq5";
const DESKTOP_CLIENT = "YandexMusicDesktopAppWindows/5.95.0";

function sign(payload) {
  const timestamp = String(Math.floor(Date.now() / 10000));
  const data = `${timestamp}:${payload}`;
  const signStr = createHmac("sha1", DESKTOP_SIGN_KEY).update(data).digest("hex");
  return `?ticket=${timestamp}&token=...&sec=...`;
}

// simpler: reuse search.js pattern — same host api.music.yandex.net
const TOKEN = process.env.YM_TOKEN || DEFAULT_TOKEN;

export default async function handler(req, res) {
  const id = req.query.id || req.url.split("/api/track/")[1];
  if (!id) return res.status(400).json({ error: "no id" });

  const timestamp = String(Math.floor(Date.now() / 1000));
  const signData = `${DESKTOP_CLIENT} ${req.method} /stations/${...}`; // same as search.js
  
  try {
    const r = await fetch(
      `https://api.music.yandex.net/status/...`, // или /track-лирику? 
    );
    ...
  } catch (e) { ... }
}
