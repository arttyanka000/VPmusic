# VP-music Worker (Vercel)

API-мост Яндекс.Музыки без своего сервера — прокси-ручка в `api-music.yandex.net`.

## Установка через дашборд Vercel
1. Project -> New Project
2. Имя проекта, например `vp-music-worker`
3. В редакторе кода создай папку `api/` и файл `search.js` — вставь код из `api/search.js`
4. Settings -> Environment Variables -> добавь `YM_TOKEN` (необязательно)

## Эндпоинты
| Метод | URL | Что делает |
|---|---|---|
| GET | `/api/search?q=...&type=tracks` | поиск |
| GET | `/api/recommendations` | лента рекомендаций |
| GET | `/api/track/:id` | инфо о треке + download-info |
| POST | `/api/download {ids:[...]}` | батч-инфо для скачивания |
| POST | `/api/playlist-add {link}` | resolve по URL |
| GET | `/api/playlist/:id` | плейлист |
| GET | `/api/album/:id` | альбом |
| GET | `/api/status` | health-check |

## CORS
Все ответы идут с `Access-Control-Allow-Origin: *`, поэтому фронт работает без прокси.

## Пример со статического сайта
```js
const BASE = "https://vp-music-worker.vercel.app";
const r = await fetch(`${BASE}/api/search?q=${encodeURIComponent('query')}&type=tracks`);
const json = await r.json();
```
