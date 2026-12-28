export default async function handler(req, res) {
  const id = req.query.id;
  if (!id) return res.status(400).end();
  
  // скачиваем метаданные трека из Яндекс.Музыки
  const trackData = await fetch(`https://api.music.yandex.net/tracks/${id}`);
  const json = await trackData.json();
  const result = json.result || {};
  
  let streamUrl;
  if (result.soundGuid) {
    // получаем URL через API
    const info = await fetch('https://api.music.yandex.net/tracks/urls?' + 
      new URLSearchParams({ track: id }).toString());
    const infoJson = await info.json();
    streamUrl = infoJson.result?.[id]?.['url'] || result.trackInfo?.recordingUrl;
  } else {
    // через локальный файл
    streamUrl = result.trackInfo?.recordingUrl;
  }
  
  if (!streamUrl) return res.status(404).end();
  
  // скачиваем mp3
  const audioResp = await fetch(streamUrl);
  
  // отдаём весь файл целиком (или по частям если есть Range)
  res.setHeader('Content-Type', 'audio/mpeg');
  res.setHeader('Cache-Control', 'max-age=604800'); // 7 дней кэш
  
  const buf = await audioResp.arrayBuffer();
  return res.send(buf);
}
