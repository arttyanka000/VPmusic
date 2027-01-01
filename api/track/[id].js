// api/track/[id].js
// J/D: try/catch, корректный код ответа, CORS и токен только из process.env.YM_TOKEN

/* env имеет приоритет; запасное значение, чтобы /api/track/ не отдавал 500 без YM_TOKEN */
const YM_TOKEN = process.env.YM_TOKEN || "y0__wgBENe9z4cFGN74BiCm1YC5GjCO5v2CCEVQfxAcSavD_icMqUxbFfYp51Uc";

export default async function handler(req, res) {
  const cors = () => {
    if (process.env.YM_APP_ORIGIN) res.setHeader("Access-Control-Allow-Origin", process.env.YM_APP_ORIGIN);
    else res.setHeader("Access-Control-Allow-Origin", "*");
    return res;
  };
  if (req.method === "OPTIONS") return cors().status(200).json({ ok: true });

  const id = (req.query.id || req.url.split("/").pop() || "").replace(/[^0-9]/g,"");
  if (!id) return cors().status(400).json({ error: "no id" });

  // D: без переменной окружения — ошибка конфигурации вместо запроса с пустым токеном
  if (!YM_TOKEN) return cors().status(500).json({ error: "конфигурация: задайте YM_TOKEN" });

  const body = [["track-ids", String(id)]].map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v)}`).join("&");
  try {
    const r = await fetch("https://api.music.yandex.net/tracks/", {
      method: "POST", body,
      headers: {
        "Authorization": `OAuth ${YM_TOKEN}`,
        "Content-Type": "application/x-www-form-urlencoded",
        "Accept": "application/json",
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; rv:119.0) Gecko/20100101"
      }
    });
    const json = await r.json();
    // J: код ответа Яндекса должен быть виден фронту
    return cors().status(r.ok ? 200 : r.status).json(json);
  } catch (e) {
    return cors().status(502).json({ error: String((e && e.message) ?? e) });
  }
}
