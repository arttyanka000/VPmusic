// api/track/[id].js
import { createHmac } from "node:crypto";
const DEFAULT_TOKEN = "y0__wgBENe9z4cFGN74BiCm1YC5GjCO5v2CCEVQfxAcSavD_icMqUxbFfYp51Uc";

export default async function handler(req, res) {
  const id = (req.query.id || req.url.split("/").pop() || "").replace(/[^0-9]/g,"");
  if(!id) return res.status(400).json({error:"no id"});
  const body=[["track-ids",String(id)]].map(([k,v])=>`${encodeURIComponent(k)}=${encodeURIComponent(v)}`).join("&");
  const r=await fetch("https://api.music.yandex.net/tracks/",{
    method:"POST",body,headers:{
      "Authorization":`OAuth ${DEFAULT_TOKEN}`,
      "Content-Type":"application/x-www-form-urlencoded",
      "User-Agent":"Mozilla/5.0 (Windows NT 10.0; rv:119.0) Gecko/20100101"
    }
  });
  return res.status(200).json(await r.json());
}
