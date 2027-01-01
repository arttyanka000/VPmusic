const $=id=>document.getElementById(id);

const AC=window.AudioContext||window.webkitAudioContext;

const XF=5,SEC_PER_TURN=8,NB=14,EMPTY='Неизвестный исполнитель';

const IP='<path d="M8 5v14l11-7z"/>',IPA='<path d="M7 5h4v14H7zM13 5h4v14h-4z"/>';

const store=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){if(v!==undefined)say($t('msg.save_error'));return null}}; /* при ошибке записи сообщаем, а не проглатываем молча */



/* ---------- язык / переводы ---------- */

const LANG_RU='ru',LANG_EN='en';

const TR={

  ru:{

    'player.load_track':'Загрузи трек',

    'player.load_hint':'Свайпни вверх и нажми «Загрузить»',

    'player.read_error':'Не удалось прочитать файл: ',

    'track.save_error':'Трек не сохранился на устройстве: ',

    'load.loaded':'Загружено: ',

    'load.duplicate':'Такой трек уже есть, пропущено: ',

    'load.read_error_count':'Не удалось прочитать: ',

    'load.cover_search':'Ищу обложки…',

    'lrc.loaded':'Текст загружен: ',

    'lrc.adjust_hint':'Если он бежит впереди песни, нажми «+» над текстом',

    'lrc.no_timestamps':'В файле нет меток времени [мм:сс.xx]',

    'track.deleted':'Трек удалён',

    'track.deleted_reload':'Трек удалён. Этот файл можно загрузить снова',

    'queue.next':'Будет играть следующим',

    'queue.added':'Добавлено в очередь: №',

    'queue.already_playing':'Этот трек уже играет',

    'queue.already_queued':'Трек уже в очереди',

    'rep.normal':'Обычный режим: плейлист идёт по кругу',

    'rep.single':'Повтор: этот трек сыграет ещё один раз',

    'rep.loop':'Повтор: этот трек играет по кругу',

    'mix.load_first':'Загрузи треки: кнопка «Загрузить» вверху',

    'mix.load_for_wave':'Загрузи треки, чтобы запустить волну',

    'mix.playing':'Играет VP - микс',

    'mix.paused':'VP - микс на паузе',

    'mix.wave':'Бесконечная волна из твоей музыки',

    'fav.removed':'Убрано из избранного',

    'fav.added':'Добавлено в избранное',

    'fav.load_first':'Сначала загрузи трек',

    'playlist.empty':'В плейлисте нет треков',

    'playlist.shuffled':'Плейлист перемешан',

    'playlist.empty_add':'В плейлисте пока пусто. Нажми «+», чтобы добавить треки.',

    'playlist.removed':'Убрано из плейлиста',

    'playlist.created':'Плейлист создан. Добавь треки кнопкой «+»',

    'playlist.delete_confirm':'Нажми ещё раз, чтобы удалить',

    'playlist.delete':'Удалить плейлист',

    'playlist.deleted':'Плейлист удалён',

    'image.open_error':'Не удалось открыть картинку',

    'cover.updated':'Обложка обновлена',

    'wall.custom':'Своя картинка',

    'wall.current_track':'Сейчас: обложка трека',

    'wall.open_error':'Не удалось открыть эту картинку',

    'wall.save_warning':'Обои не сохранятся после перезапуска: не хватает места',

    'action.favorite':'В избранное',

    'action.collapse':'Свернуть плеер',

    'action.track_menu':'Действия с треком',

    'action.play_next':'Играть следующим',

    'action.add_to_playlist':'Добавить в плейлист',

    'action.remove_from_playlist':'Убрать из этого плейлиста',

    'action.choose_cover':'Выбрать обложку',

    'action.add_lyrics':'Добавить текст (.lrc)',

    'action.delete':'Удалить из плеера',

    'btn.done':'Готово',

    'lrc.earlier':'Текст раньше',

    'lrc.later':'Текст позже',

    'playlist.play':'Играть плейлист',

    'playlist.shuffle':'Перемешать',

    'playlist.add_tracks':'Добавить треки',

    'btn.upload':'Загрузить',

    'btn.settings':'Настройки',

    'btn.search':'Поиск',

    'playlist.create':'Создать плейлист',

    'label.cover':'Обложка',

    'label.optional':'Необязательно',

    'btn.remove':'Убрать',

    'btn.choose_image':'Выбрать картинку',

    'btn.create_playlist':'Создать плейлист',

    'playlist.new':'Новый плейлист',

    'search.placeholder':'Треки, исполнители, плейлисты',

    'lib.playlists':'Плейлисты',

    'lib.empty':'Пока нет треков. Нажми «Загрузить» вверху и выбери mp3.',

    'tab.library':'Моя медиатека',

    'btn.collapse':'Свернуть',

    'btn.play':'Играть',

    'btn.prev':'Предыдущий трек',

    'btn.next':'Следующий трек',

    'btn.volume':'Громкость',

    'btn.repeat':'Режим повтора',

    'btn.favorite':'В избранное',

    'btn.collapse_player':'Свернуть плеер',

    'btn.back':'Назад',

    'btn.playlist_settings':'Настройки плейлиста',

    'label.name':'Название',

    'label.playlist_cover':'Обложка плейлиста',

    'label.playlist_wall':'Обои плейлиста',

    'btn.delete_playlist':'Удалить плейлист',

    'settings.appearance':'Внешний вид',

    'settings.dark_menu':'Тёмное оформление меню',

    'settings.player_wallpaper':'Обои плеера',

    'settings.blur':'Размытие',

    'settings.dim':'Затемнение',

    'settings.eq':'Эквалайзер',

    'settings.eq_enable':'Включить эквалайзер',

    'settings.eq_reset':'Сбросить',

    'btn.remove_wall':'Убрать обои',

    'settings.automation':'Автоматизация',

    'settings.auto_pause':'Пауза, когда включается другое аудио, видео или съёмка',

    'settings.auto_resume':'Продолжить, когда звук освободится',

    'settings.performance':'Производительность',

    'settings.eco':'Экономия заряда: 30 кадров/с, меньше размытия и короче анимации',

    'settings.fx':'Стеклянное размытие панелей в плеере (красивее, но сильнее греет)',

    'about.version':'VP music · версия 0.1',

    'settings.lang':'Язык',

    'lang.ru':'Русский',

    'lang.en':'English',

    'settings.transitions':'Плавные переходы',

    'settings.transition_len':'Длина перехода (сек)',

    'settings.scratch':'Скретч пластинкой',

    'settings.scratch_sens':'Чувствительность скретча',

    'settings.accent':'Акцентный цвет',

    'settings.norm':'Нормализация громкости',

    'settings.balance':'Баланс L/R',

    'settings.export':'Экспорт медиатеки',

    'settings.import':'Импорт медиатеки',

    'settings.fav_cover':'Обложка «Избранное»',

    'settings.fav_wall':'Обои «Избранное»',

    'settings.all_cover':'Обложка «Все треки»',

    'settings.all_wall':'Обои «Все треки»',

    'msg.exported':'Экспорт готов. Файл vp-music-export.json',

    'msg.import_ok':'Импорт выполнен',

    'msg.import_err':'Ошибка импорта: ',

    'msg.nothing_to_import':'Нет данных для импорта',

    'msg.save_error':'Не удалось сохранить настройку — нет места в localStorage',

    'msg.db_blocked':'База открыта в другой вкладке — закрой лишние вкладки и открой заново',

    'search.y_searching':'Ищем в Яндекс.Музыке…',

    'search.y_none':'Ничего не найдено в Яндекс.Музыке',

    'search.y_empty':'в Яндексе пусто',

    'search.top80':'Показаны первые 80 совпадений. Уточни запрос, чтобы быстрее найти трек.',

    'search.hint':'Ищи по названию трека, исполнителю или плейлисту',

    'pl.noname':'Без названия',

    'load.no_file':'Нет файла трека — заново загрузи файл кнопкой «Загрузить»',

    'settings.xf_len':'Длина перехода',

    'settings.sens':'Чувствительность',

    'settings.bal_l':'Баланс L',

    'settings.bal_r':'Баланс R',

    'settings.accent_note':'Красный акцент приложения',

    'settings.fav_cover':'Обложка «Избранное»',

    'settings.fav_cover_sub':'Специальная обложка для избранного',

    'settings.fav_wall':'Обои «Избранное»',

    'settings.fav_wall_sub':'Фон для страницы избранного',

    'settings.all_cover':'Обложка «Все треки»',

    'settings.all_cover_sub':'Специальная обложка для всех треков',

    'settings.all_wall':'Обои «Все треки»',

    'settings.all_wall_sub':'Фон для страницы всех треков'

  },

  en:{

    'player.load_track':'Load track',

    'player.load_hint':'Swipe up and tap «Upload»',

    'player.read_error':'Failed to read file: ',

    'track.save_error':'Track not saved on device: ',

    'load.loaded':'Loaded: ',

    'load.duplicate':'Duplicate skipped: ',

    'load.read_error_count':'Failed to read: ',

    'load.cover_search':'Searching for covers…',

    'lrc.loaded':'Lyrics loaded: ',

    'lrc.adjust_hint':'If lyrics run ahead, tap «+» above text',

    'lrc.no_timestamps':'No timestamps [mm:ss.xx] in file',

    'track.deleted':'Track deleted',

    'track.deleted_reload':'Track deleted. You can load this file again',

    'queue.next':'Will play next',

    'queue.added':'Added to queue: №',

    'queue.already_playing':'This track is already playing',

    'queue.already_queued':'Track already in queue',

    'rep.normal':'Normal: playlist loops',

    'rep.single':'Repeat: this track plays once more',

    'rep.loop':'Repeat: this track loops',

    'mix.load_first':'Load tracks: tap «Upload» at the top',

    'mix.load_for_wave':'Load tracks to start the mix',

    'mix.playing':'VP - mix is playing',

    'mix.paused':'VP - mix paused',

    'mix.wave':'Endless mix from your music',

    'fav.removed':'Removed from favorites',

    'fav.added':'Added to favorites',

    'fav.load_first':'Load a track first',

    'playlist.empty':'Playlist has no tracks',

    'playlist.shuffled':'Playlist shuffled',

    'playlist.empty_add':'Playlist is empty. Tap «+» to add tracks.',

    'playlist.removed':'Removed from playlist',

    'playlist.created':'Playlist created. Add tracks with «+»',

    'playlist.delete_confirm':'Tap again to delete',

    'playlist.delete':'Delete playlist',

    'playlist.deleted':'Playlist deleted',

    'image.open_error':'Failed to open image',

    'cover.updated':'Cover updated',

    'wall.custom':'Custom picture',

    'wall.current_track':'Now: track cover',

    'wall.open_error':'Failed to open this picture',

    'wall.save_warning':'Wallpaper will not survive restart: not enough space',

    'action.favorite':'Add to favorites',

    'action.collapse':'Collapse player',

    'action.track_menu':'Track actions',

    'action.play_next':'Play next',

    'action.add_to_playlist':'Add to playlist',

    'action.remove_from_playlist':'Remove from this playlist',

    'action.choose_cover':'Choose cover',

    'action.add_lyrics':'Add lyrics (.lrc)',

    'action.delete':'Remove from player',

    'btn.done':'Done',

    'lrc.earlier':'Lyrics earlier',

    'lrc.later':'Lyrics later',

    'playlist.play':'Play playlist',

    'playlist.shuffle':'Shuffle',

    'playlist.add_tracks':'Add tracks',

    'btn.upload':'Upload',

    'btn.settings':'Settings',

    'btn.search':'Search',

    'playlist.create':'Create playlist',

    'label.cover':'Cover',

    'label.optional':'Optional',

    'btn.remove':'Remove',

    'btn.choose_image':'Choose image',

    'btn.create_playlist':'Create playlist',

    'playlist.new':'New playlist',

    'search.placeholder':'Tracks, artists, playlists',

    'lib.playlists':'Playlists',

    'lib.empty':'No tracks yet. Tap «Upload» at the top and select mp3.',

    'tab.library':'My library',

    'btn.collapse':'Collapse',

    'btn.play':'Play',

    'btn.prev':'Previous track',

    'btn.next':'Next track',

    'btn.volume':'Volume',

    'btn.repeat':'Repeat mode',

    'btn.favorite':'Favorites',

    'btn.collapse_player':'Collapse player',

    'btn.back':'Back',

    'btn.playlist_settings':'Playlist settings',

    'label.name':'Name',

    'label.playlist_cover':'Playlist cover',

    'label.playlist_wall':'Playlist wallpaper',

    'btn.delete_playlist':'Delete playlist',

    'settings.appearance':'Appearance',

    'settings.dark_menu':'Dark menu theme',

    'settings.player_wallpaper':'Player wallpaper',

    'settings.blur':'Blur',

    'settings.dim':'Dim',

    'settings.eq':'Equalizer',

    'settings.eq_enable':'Enable equalizer',

    'settings.eq_reset':'Reset',

    'btn.remove_wall':'Remove wallpaper',

    'settings.automation':'Automation',

    'settings.auto_pause':'Pause when other audio, video or recording starts',

    'settings.auto_resume':'Resume when sound is freed',

    'settings.performance':'Performance',

    'settings.eco':'Battery saver: 30 fps, less blur, shorter animations',

    'settings.fx':'Glass blur on player panels (prettier, but heats more)',

    'about.version':'VP music · version 0.1',

    'settings.lang':'Language',

    'lang.ru':'Russian',

    'lang.en':'English',

    'settings.transitions':'Smooth transitions',

    'settings.transition_len':'Transition length (sec)',

    'settings.scratch':'Scratch vinyl',

    'settings.scratch_sens':'Scratch sensitivity',

    'settings.accent':'Accent color',

    'settings.norm':'Volume normalization',

    'settings.balance':'Balance L/R',

    'settings.export':'Export library',

    'settings.import':'Import library',

    'settings.fav_cover':'Cover «Favorites»',

    'settings.fav_wall':'Wallpaper «Favorites»',

    'settings.all_cover':'Cover «All tracks»',

    'settings.all_wall':'Wallpaper «All tracks»',

    'settings.special_lists':'Специальные списки',

    'settings.export_import':'Импорт / Экспорт',

    'msg.exported':'Export ready. File vp-music-export.json',

    'msg.import_ok':'Import done',

    'msg.import_err':'Import error: ',

    'msg.nothing_to_import':'Nothing to import',

    'restore.loaded':'Сохранённые треки: ',

    'find.cover_not_found':'Обложку в интернете не нашёл, сделал свою',

    'mix.load_no_tracks':'Сначала загрузи треки',

    'msg.reading':'Читаю файл…',

    'playlist.now_adding':'Добавить в плейлист',

    'playlist.tracks_in':'Треки в «',

    'audio.pause_focus':'Пауза: включился другой звук',

    'msg.import_err':'Import error: ',

    'msg.nothing_to_import':'Nothing to import',

    'restore.loaded':'Restored tracks: ',

    'find.cover_not_found':'Cover not found online, made one',

    'mix.load_no_tracks':'Load tracks first',

    'msg.reading':'Reading file…',

    'playlist.now_adding':'Add to playlist',

    'playlist.tracks_in':'Tracks in «',

    'audio.pause_focus':'Pause: other sound started',

    'settings.special_lists':'Special lists',

    'settings.export_import':'Import / Export',

    'msg.save_error':'Could not save settings — localStorage is full',

    'msg.db_blocked':'Database is open in another tab — close extra tabs and reopen',

    'search.y_searching':'Searching in Yandex Music…',

    'search.y_none':'Nothing found in Yandex Music',

    'search.y_empty':'empty in Yandex',

    'search.top80':'Showing the first 80 matches. Refine your query to find tracks faster.',

    'search.hint':'Search by track title, artist or playlist',

    'pl.noname':'Untitled',

    'load.no_file':'Track file missing — load it again with the Upload button',

    'settings.xf_len':'Transition length',

    'settings.sens':'Sensitivity',

    'settings.bal_l':'Balance L',

    'settings.bal_r':'Balance R',

    'settings.accent_note':'App accent color',

    'settings.fav_cover':'Favorites cover',

    'settings.fav_cover_sub':'Custom cover for Favorites',

    'settings.fav_wall':'Favorites wallpaper',

    'settings.fav_wall_sub':'Background of the Favorites page',

    'settings.all_cover':'All-tracks cover',

    'settings.all_cover_sub':'Custom cover for all tracks',

    'settings.all_wall':'All-tracks wallpaper',

    'settings.all_wall_sub':'Background of the All-tracks page'

  }

};

let lang=(()=>{try{return JSON.parse(store('v_cfg')||'{}').lang}catch(e){return null}})()||LANG_RU;

document.documentElement.lang=lang; /* <html lang> при старте */

function $t(k){return (TR[lang]&&TR[lang][k])||k;}

function updateLangUI(){

  document.documentElement.lang=lang;

document.querySelectorAll('[data-i18n]').forEach(el=>{const k=el.getAttribute('data-i18n');if(k)el.textContent=$t(k);});

  document.querySelectorAll('[data-i18n-placeholder]').forEach(el=>{const k=el.getAttribute('data-i18n-placeholder');if(k)el.placeholder=$t(k);});

  document.querySelectorAll('[data-i18n-aria]').forEach(el=>{const k=el.getAttribute('data-i18n-aria');if(k)el.setAttribute('aria-label',$t(k));});

  /* опции селектора языка */

  const sel=$('langSel');if(sel){sel.querySelectorAll('option').forEach(o=>{const k=o.getAttribute('data-i18n');if(k)o.textContent=$t(k);});}

}

let ctx,an,spec,anL,anR,tdL,tdR,master,data,tracks=[],queue=[],ctxT=null,i=0,playing=false,busy=false,dragging=false,seeking=false,rep=0;

let buf=null,src=null,srcG=null,off=0,t0=0,xfDone=false,scr=null,lines=[],lastIdx=-2,ang=0,last=performance.now(),pal=null,pickK=0,sk=-1,offT,volT;

let vol=store('v_vol')===null?80:+store('v_vol');

let balSplit=null,balMerger=null,balGL=null,balGR=null;

const lv=new Array(NB).fill(0);

let sil=null,ownPlay=0,ownPause=0,autoPaused=false,anchorT;

const FAV='fav',ALL='all';

let lists=[{id:FAV,name:'Избранное',keys:[],cover:null,wall:null,sys:true,added:0},{id:'pl_searches',name:'Вы искали',keys:[],cover:null,wall:null,sys:true,added:2}],allMeta={id:ALL,name:'Все треки',keys:[],cover:null,wall:null,sys:true,added:1},order=[],openId=null,tab=1,searchRes=[];

let pvVis=false,playerClosing=false,libDirty=false,closeLibT=0,mixOn=false,cvDirty=true,preT,idleT,lastUi=0,lastT1='',lastT2='',lastP=-1,lastAng=NaN;

const fmt=s=>{s=Math.max(0,s|0);return (s/60|0)+':'+String(s%60).padStart(2,'0')};

const seq=()=>order.length?order:tracks;

const many=()=>seq().length>1;

const prevI=()=>{const s=seq(),b=s.indexOf(tracks[i]);return tracks.indexOf(s[((b<0?0:b)-1+s.length)%s.length])};

const peekNext=()=>{if(queue.length){const k=tracks.indexOf(queue[0]);if(k>=0)return k}mixWrap();const s=seq(),b=s.indexOf(ctxT),base=b<0?s.indexOf(tracks[i]):b;return tracks.indexOf(s[(base+1)%s.length])};

const esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

const pl=n=>{const ru=(n%10===1&&n%100!==11)?'трек':(n%10>=2&&n%10<=4&&(n%100<12||n%100>14))?'трека':'треков';const en=n===1?'track':'tracks';return n+' '+(lang===LANG_EN?en:ru)};

let tm;function say(m){const n=$('note');n.textContent=m;n.classList.toggle('on',!!m);clearTimeout(tm);if(m)tm=setTimeout(()=>n.classList.remove('on'),5000)}

function init(){

  if(ctx)return;

  ctx=new AC();an=ctx.createGain();an.channelCount=2;an.channelCountMode='explicit';

  spec=ctx.createAnalyser();spec.fftSize=512;spec.smoothingTimeConstant=.5;

  master=ctx.createGain();master.gain.value=Math.pow(vol/100,2);

  data=new Uint8Array(spec.frequencyBinCount);buildEq();spec.connect(master);master.connect(ctx.destination);

  const sp2=ctx.createChannelSplitter(2);anL=ctx.createAnalyser();anR=ctx.createAnalyser();anL.fftSize=anR.fftSize=1024;

  eqLast.connect(sp2);sp2.connect(anL,0);sp2.connect(anR,1);tdL=new Float32Array(anL.fftSize);tdR=new Float32Array(anR.fftSize);

  buildBalance();

}

function buildBalance(){

  if(balSplit)return;

  balSplit=ctx.createChannelSplitter(2);

  balMerger=ctx.createChannelMerger(2);

  balGL=ctx.createGain();balGR=ctx.createGain();

  balSplit.connect(balGL,0,0);balSplit.connect(balGR,1,0);

  balGL.connect(balMerger,0,0);balGR.connect(balMerger,0,1);

  applyBalance();

}

/* панорама: gL=min(1,L/50), gR=min(1,R/50) — при 50/50 обе ветки дают 1 без потери громкости (было sqrt-нормализацию ≈0.707, −3 дБ) */

function applyBalance(){if(!balGL||!balGR)return;balGL.gain.value=Math.min(1,balanceL/50);balGR.gain.value=Math.min(1,balanceR/50);}

/* ---------- сохранение ---------- */

let _db=null,_dbConn=null; /* соединение держим, чтобы закрыть его при onblocked */

const idb=()=>_db||(_db=new Promise((res,rej)=>{const r=indexedDB.open('vinyl-player',5);r.onupgradeneeded=()=>{const d=r.result;if(!d.objectStoreNames.contains('tracks'))d.createObjectStore('tracks',{keyPath:'key'});if(!d.objectStoreNames.contains('lists'))d.createObjectStore('lists',{keyPath:'id'});if(!d.objectStoreNames.contains('ymaudio'))d.createObjectStore('ymaudio');if(!d.objectStoreNames.contains('assets'))d.createObjectStore('assets');try{const os=r.transaction.objectStore('ymaudio');if(os&&!os.indexNames.contains('byTime'))os.createIndex('byTime','t')}catch(e){}}; /* H: индекс по времени записи */
r.onload=e=>{const db=e.target.result;_dbConn=db;res(db)};
r.onerror=()=>{_db=null;rej(r.error)}; /* O: сбрасываем кэш промиса, иначе отказ повторяется вечно */
r.onabort=()=>{_db=null};
r.onblocked=()=>{say($t('msg.db_blocked'));try{_dbConn&&_dbConn.close()}catch(e){}}; /* N: другая вкладка держит старую версию базы */}));

/* картинки настроек (обложки и обои Избранного / «Все треки») хранятся в сторe 'assets' */

async function assetGet(k){try{const db=await idb();return await new Promise(res=>{const r=db.transaction('assets').objectStore('assets').get(k);r.onsuccess=()=>res(r.result??null);r.onerror=()=>res(null)})}catch(e){return null}}
async function assetSet(k,v){try{const db=await idb();await new Promise((res,rej)=>{const tx=db.transaction('assets','readwrite');tx.objectStore('assets').put(v,k);tx.oncomplete=res;tx.onerror=()=>rej(tx.error)})}catch(e){return null}}
async function assetDel(k){try{const db=await idb();db.transaction('assets','readwrite').objectStore('assets').delete(k)}catch(e){}}

const rec=t=>({key:t.key,file:typeof t.file==='object'&&t.file&&typeof t.file.arrayBuffer==='function'?(t.key.startsWith('ym:')?{ym:t.key.slice(3)}:t.file):t.file,title:t.title,artist:t.artist,cover:t.cover,th:t.th,art:t.art,pal:t.pal,gen:t.gen,genre:t.genre,lines:t.lines,offs:t.offs||0,added:t.added});

async function dbPut(t){try{const db=await idb();await new Promise((res,rej)=>{const tx=db.transaction('tracks','readwrite');tx.objectStore('tracks').put(rec(t));tx.oncomplete=res;tx.onerror=tx.onabort=()=>rej(tx.error)})}catch(e){say($t('track.save_error')+((e&&e.name)||'ошибка'))}}

async function dbDel(key){try{const db=await idb();db.transaction('tracks','readwrite').objectStore('tracks').delete(key)}catch(e){}}

async function dbAll(){const db=await idb();return new Promise((res,rej)=>{const r=db.transaction('tracks').objectStore('tracks').getAll();r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)})}

const recL=l=>({id:l.id,name:l.name,keys:l.id===ALL?[]:l.keys,cover:l.cover,wall:l.wall,added:l.added,sys:!!l.sys});

async function dbPutList(l){try{const db=await idb(),save=l.id===ALL?Object.assign(allMeta,{cover:l.cover,wall:l.wall}):l;db.transaction('lists','readwrite').objectStore('lists').put(recL(save))}catch(e){}}

async function dbAllLists(){const db=await idb();return new Promise((res,rej)=>{const r=db.transaction('lists').objectStore('lists').getAll();r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)})}

async function dbDelList(id){try{const db=await idb();db.transaction('lists','readwrite').objectStore('lists').delete(id)}catch(e){}}

const YMA_MAX=200;                     /* максимум сущностей в кэше */

async function ymAudio(id){

  const key='ym_audio:'+id;

  try{

    const db=await idb();

    const cached=await new Promise(res=>{const r=db.transaction('ymaudio').objectStore('ymaudio').get(key);r.onsuccess=()=>res(r.result||null);r.onerror=()=>res(null)});

    if(cached)return cached.d||cached;              // новый формат {d,t} + старые ArrayBuffer

  }catch(e){}

  const resp=await fetch('/api/audio?id='+encodeURIComponent(id));

  if(!resp.ok)throw new Error('YM audio: HTTP '+resp.status);   /* не кэшируем тела ошибок */

  const data=await resp.arrayBuffer();

  try{

    const db2=await idb();

    const st=db2.transaction('ymaudio','readwrite').objectStore('ymaudio');

    st.put({d:data,t:Date.now()},key);

    // обрезка oldest-first при превышении лимита

    const cnt=await new Promise(res=>{const r=st.count();r.onsuccess=()=>res(r.result)});

    if(cnt>YMA_MAX){

      let del=YMA_MAX-Math.floor(YMA_MAX*0.8);   /* освободить ~20% */

      await new Promise((res,rej)=>{

        const tx=db2.transaction('ymaudio','readwrite');const store=tx.objectStore('ymaudio');

        let removed=0;

        const idx=store.index('byTime');                 /* H: курсор по индексу времени записи t, а не по порядку ключей */

        if(idx){

          const r=idx.openCursor();

          r.onsuccess=e=>{const cur=e.target.result;if(!cur||removed>=del)return res();
            store.delete(cur.key);removed++;e.target.continue()};

          r.onerror=()=>rej(r.error);

        }else{

          store.getAll().then(rows=>{                      /* запасной путь: сами сортируем по t */
            rows.sort((a,b)=>(a.t||0)-(b.t||0)).slice(0,del).forEach(x=>store.delete(x.key));res()}).catch(()=>rej(null))
        }

      });

    }

  }catch(e){}

  return data;

}

async function ymAudioDel(id){try{const db=await idb();db.transaction('ymaudio','readwrite').objectStore('ymaudio').delete('ym_audio:'+id)}catch(e){}}

async function restore(){

  try{

    const L=await dbAllLists();

    L.sort((a,b)=>a.added-b.added).forEach(r=>{if(r.id===FAV)Object.assign(lists[0],{keys:r.keys||[],cover:r.cover||null,wall:r.wall||null});else if(r.id===ALL)Object.assign(allMeta,{cover:r.cover||null,wall:r.wall||null});else lists.push({...r,keys:r.keys||[]})});

  }catch(e){}



  try{

    const need=[...new Set(lists.flatMap(l=>l.keys.filter(k=>k.startsWith('ym:')&&!tracks.some(t=>t.key===k)).map(k=>k.slice(3))))];

    await Promise.all(need.map(async id=>{try{

      const j=await(await fetch('/api/track/'+id)).json();

      const tr=Array.isArray(j&&j.result)?j.result[0]:(j&&j.result)||{};

      ymMeta[id]={title:tr.title||'',artist:(tr.artists||[]).map(a=>a.name).join(', '),coverUri:tr.coverUri};

    }catch(e){}})).then(()=>need.forEach(id=>{const t=T('ym:'+id)||ymReg(id);if(t&&t.th!==undefined&&!t.th&&ymMeta[id])t.th=YMuri(ymMeta[id])}));

  }catch(e){}



  try{



    const all=await dbAll();

    if(all.length){

    all.sort((a,b)=>a.added-b.added);

for (const r of all) {

  const fl = r.file;

  let fileObj;

  

  if (fl && typeof fl === 'object' && fl.ym !== undefined) {

    // YM-трек — используем функцию ymAudio вместо прямого fetch

    fileObj = { arrayBuffer: () => ymAudio(fl.ym) };

  } else {

    fileObj = fl;

  }

  

    if(T(r.key))continue;   /* трек уже в tracks (обычно из ymReg) — пропускаем, но не прерываем восстановление */

  tracks.push({ ...r, file: fileObj, buf: null, lines: r.lines || [] });

}

      const k=tracks.findIndex(t=>t.key===store('v_cur'));i=k>=0?k:0;ctxT=tracks[i];

      init();await apply(false);say($t('restore.loaded')+tracks.length);

    }

  }catch(e){}

  renderLib();

}

/* ---------- звук ---------- */

const loopWanted=()=>!many()||rep===2;

const pos=()=>{if(!buf)return 0;const p=src?off+ctx.currentTime-t0:off;return src&&src.loop?p%buf.duration:Math.min(p,buf.duration)};

function fileStart(from,fade){

  filePause();const s=ctx.createBufferSource(),g=ctx.createGain();s.buffer=buf;s.loop=loopWanted();

  let trGain=1;

  if(normOn&&buf){const tr=tracks[i];if(tr&&tr.normGain)trGain=tr.normGain;else{trGain=calcNormGain(buf);if(tr)tr.normGain=trGain}}

  const n=ctx.currentTime;g.gain.setValueAtTime(fade?0:trGain,n);if(fade)g.gain.linearRampToValueAtTime(trGain,n+fade);

  buildBalance();s.connect(g).connect(balSplit).connect(balMerger).connect(an); /* B: баланс всегда в маршруте — раньше при 50/50 ветки давали √0.5 ≈ 0.707 и −3 дБ */

  s.onended=()=>{if(src!==s)return;src=null;off=0;

    if(rep===1){rep=0;repUI();fileStart(0);return}

    if(many())go(peekNext(),true,false,1);else fileStart(0)};

  off=from;t0=n;src=s;srcG=g;s.start(0,from);

}

function filePause(){if(!src)return;off=pos();const s=src;src=null;s.onended=null;try{s.stop()}catch(e){}}

function syncLoop(){if(!src)return;const p=pos();src.loop=loopWanted();off=p;t0=ctx.currentTime}

function fadeOutOld(){

  if(!src)return;const s=src,g=srcG,n=ctx.currentTime;src=null;s.onended=null;

  const xf=transitionsOn?xfLen:0;               /* если кроссфейд выключен — короткая остановка */

  g.gain.cancelScheduledValues(n);g.gain.setValueAtTime(g.gain.value,n);g.gain.linearRampToValueAtTime(0,n+xf);

  try{s.stop(n+(xf||.1)+.1)}catch(e){}

}

function loadBuf(t){

  if(t.buf)return Promise.resolve(t.buf);      // уже в памяти — отдаём сразу

  if(!t.p){                                    // кэшируем промис чтобы не грузить дважды

    /* E: у записи без файла (например, после импорта) — понятная ошибка, а не TypeError */

    const filePromise=t.key.startsWith('ym:')?ymAudio(t.key.slice(3)):(t.file&&typeof t.file.arrayBuffer==='function'?t.file.arrayBuffer():Promise.reject(new Error($t('load.no_file'))));

    t.p=filePromise.then(a=>ctx.decodeAudioData(a)).then(x=>{

      t.buf=x;

      if(normOn&&!t.normGain)t.normGain=calcNormGain(x);

      return x;

    });

    const my=t.p;

    my.catch(()=>{if(t.p===my){t.p=null;t.buf=null}});   /* отказ не закрепляется: повторная попытка заново */

  }

  return t.p;

}

function calcNormGain(b){

  let ch=b.numberOfChannels,rms=0,samples=0;

  for(let c=0;c<ch;c++){const d=b.getChannelData(c);for(let k=0;k<d.length;k++){rms+=d[k]*d[k];samples++;}}

  rms=Math.sqrt(rms/samples);if(rms<=0)return 1;

  const target=0.12,g=Math.min(2,target/rms);return g;

}

function slice(from,sec){   /* короткий кусочек задом наперёд, без копии всего трека */

  const sr=buf.sampleRate,n=Math.max(1,Math.min(Math.floor(sec*sr),buf.length)),i0=Math.floor(from*sr),o=ctx.createBuffer(buf.numberOfChannels,n,sr);

  for(let c=0;c<buf.numberOfChannels;c++){const s=buf.getChannelData(c),d=o.getChannelData(c);for(let k=0;k<n;k++)d[k]=s[i0-k]||0}

  return o;

}

function evict(keep){   /* в памяти держим только текущий и следующий трек */

  const nx=many()?tracks[peekNext()]:null;

  tracks.forEach(t=>{if(t!==keep&&t!==nx&&(t.buf||t.p)){t.buf=null;t.p=null}});

}

function schedulePreload(t){clearTimeout(preT);preT=setTimeout(()=>{if(tracks[i]===t&&many()){const nx=tracks[peekNext()];if(nx&&nx!==t)loadBuf(nx).catch(()=>{})}},3500)}

function scratchStart(){if(scratchOn&&buf)scr={last:off,lt:performance.now(),timer:setInterval(grain,40)}}

function scratchStop(){if(scr){clearInterval(scr.timer);scr=null}}

function grain(){

  if(!scr||!buf)return;const now=performance.now(),dtr=(now-scr.lt)/1000;if(dtr<=0)return;

  const v=(off-scr.last)/dtr,from=scr.last;scr.last=off;scr.lt=now;

  const sens=scratchSens||1,vv=v*sens;          /* чувствительность масштабирует скорость прокрутки */

  if(Math.abs(vv)<.15)return;

  const fwd=v>0,start=fwd?from:0;if(from<0||from>=buf.duration)return;

  const s=ctx.createBufferSource(),g=ctx.createGain(),n=ctx.currentTime;

  const rt=Math.min(Math.abs(vv),4);s.buffer=fwd?buf:slice(from,.08*Math.max(rt,1));s.playbackRate.value=rt;

  g.gain.setValueAtTime(0,n);g.gain.linearRampToValueAtTime(.9,n+.012);g.gain.setValueAtTime(.9,n+.045);g.gain.linearRampToValueAtTime(0,n+.07);

  s.connect(g).connect(an);s.start(n,start);s.stop(n+.075);

}

/* ---------- цвета и обложки ---------- */

function hsl(r,g,b){r/=255;g/=255;b/=255;const M=Math.max(r,g,b),m=Math.min(r,g,b),d=M-m,l=(M+m)/2;let h=0,s=0;

  if(d){s=d/(1-Math.abs(2*l-1));h=M===r?((g-b)/d)%6:M===g?(b-r)/d+2:(r-g)/d+4;h=(h*60+360)%360}return[h,s,l]}

const cl=(x,a,b)=>Math.min(b,Math.max(a,x));

const hd=(a,b)=>{const d=Math.abs(a-b)%360;return Math.min(d,360-d)};

const F=(c,l)=>`hsl(${(((c[0]%360)+360)%360)|0} ${cl(c[1]*105,0,92)|0}% ${l}%)`;

function palette(url){return new Promise((res,rej)=>{

  const im=new Image();if(!url.startsWith('data:'))im.crossOrigin='anonymous';

  im.onload=()=>{try{

    const sq=Math.min(im.naturalWidth,im.naturalHeight)||1,c=document.createElement('canvas');c.width=c.height=96;const x=c.getContext('2d');

    x.drawImage(im,(im.naturalWidth-sq)/2,(im.naturalHeight-sq)/2,sq,sq,0,0,96,96);

    const th=c.toDataURL('image/jpeg',.8),d=x.getImageData(0,0,96,96).data;

    const ac=document.createElement('canvas');ac.width=ac.height=512;ac.getContext('2d').drawImage(im,(im.naturalWidth-sq)/2,(im.naturalHeight-sq)/2,sq,sq,0,0,512,512);const art=ac.toDataURL('image/jpeg',.85);

    const bins=Array.from({length:12},()=>({w:0,r:0,g:0,b:0}));

    for(let k=0;k<d.length;k+=4){const[h,s,l]=hsl(d[k],d[k+1],d[k+2]);if(l<.1||l>.93)continue;const w=s*s*(1-Math.abs(l-.5))+.01,B=bins[Math.floor(h/30)%12];B.w+=w;B.r+=d[k]*w;B.g+=d[k+1]*w;B.b+=d[k+2]*w}

    const o=bins.filter(b=>b.w>0).sort((a,b)=>b.w-a.w).map(b=>({w:b.w,c:hsl(b.r/b.w,b.g/b.w,b.b/b.w)}));

    const A=o.length?o[0].c:[0,0,.5],P=[A],fill=[[A[0]+40,A[1],A[2]],[A[0]-40,A[1],A[2]],[A[0]+80,A[1],A[2]]];

    for(const b of o){if(P.length>=4)break;if(b.w>=o[0].w*.06&&P.every(p=>hd(p[0],b.c[0])>=30))P.push(b.c)}

    while(P.length<4)P.push(fill[P.length-1]);

    res({th,art,pal:{c0:`hsl(${A[0]|0} ${cl(A[1]*100,0,40)|0}% 9%)`,c1:F(P[0],62),c2:F(P[1],48),c3:F(P[2],56),c4:F(P[3],40)}});

  }catch(e){rej(e)}};

  im.onerror=rej;im.src=url})}

function genCover(a,b){

  const h=[...(a+b)].reduce((x,c)=>(x*31+c.charCodeAt(0))>>>0,7),h1=h%360,h2=(h1+60+h%90)%360,c=document.createElement('canvas');c.width=c.height=480;const x=c.getContext('2d');

  const g=x.createLinearGradient(0,0,480,480);g.addColorStop(0,`hsl(${h1} 70% 45%)`);g.addColorStop(1,`hsl(${h2} 75% 30%)`);x.fillStyle=g;x.fillRect(0,0,480,480);

  for(let k=0;k<5;k++){const r=60+((h>>>k)%140),px=(h>>>(k+3))%480,py=(h>>>(k+5))%480,rg=x.createRadialGradient(px,py,0,px,py,r*1.6);

    rg.addColorStop(0,`hsla(${(h1+k*40)%360} 90% 65% / .55)`);rg.addColorStop(1,'hsla(0 0% 0% / 0)');x.fillStyle=rg;x.fillRect(0,0,480,480)}

  x.fillStyle='rgba(255,255,255,.85)';x.font='700 220px Unbounded,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText((a||'♪')[0].toUpperCase(),240,250);

  return c.toDataURL('image/jpeg',.88);

}

async function setCover(t,url){t.cover=url;try{const r=await palette(url);t.pal=r.pal;t.th=r.th;t.art=r.art}catch(e){t.th=t.th||url}if(tracks[i]===t)paint();queueLib();try{await dbPut(t)}catch(e){}}

function paint(){mediaMeta();paintWall();paintMix();

  const t=tracks[i],r=document.documentElement.style;pal=t&&t.pal;

  $('disc').style.backgroundImage=t&&(t.art||t.cover)?`url("${t.art||t.cover}")`:'';cvDirty=true;

  const P=pal||{c0:'#1c1c1c',c1:'#9a9a9a',c2:'#5a5a5a',c3:'#7a7a7a',c4:'#444'};

  ['c0','c1','c2','c3','c4'].forEach(k=>r.setProperty('--'+k,P[k]||P.c2));

  if(pvVis)wakeDraw();

}

const nz=s=>s.toLowerCase().replace(/[^\p{L}\p{N}]/gu,'');

async function findCover(t){

  try{

    if(t.artist===EMPTY)throw 0;

    const ac=new AbortController();setTimeout(()=>ac.abort(),6000);

    const r=await fetch('https://itunes.apple.com/search?media=music&entity=song&limit=5&term='+encodeURIComponent(t.artist+' '+t.title),{signal:ac.signal});

    const x=((await r.json()).results||[]).find(x=>nz(x.artistName).includes(nz(t.artist))||nz(t.artist).includes(nz(x.artistName)));

    if(!x)throw 0;t.gen=false;await setCover(t,x.artworkUrl100.replace('100x100','600x600'));

  }catch(e){if(tracks[i]===t)say($t('find.cover_not_found'))}

}

/* ---------- плеер ---------- */

async function toggle(){autoPaused=false;

  if(!tracks.length){say($t('mix.load_no_tracks')+': свайп вверх, кнопка «Загрузить»');return}

  init();await ctx.resume();

  if(!buf){try{buf=await loadBuf(tracks[i])}catch(e){return}}

  if(!buf)return;

  if(playing){filePause();playing=false}else{fileStart(off>=buf.duration-.05?0:off);playing=true}

  ui();

}

function ui(){

  if('mediaSession' in navigator)navigator.mediaSession.playbackState=playing?'playing':'paused';

  syncAnchor();

  clearTimeout(idleT);if(!playing)idleT=setTimeout(()=>{if(!playing&&!seeking&&!dragging&&ctx&&ctx.state==='running')ctx.suspend()},25000);

  $('arm').classList.toggle('on',playing&&!busy);$('led').classList.toggle('on',playing);document.body.classList.toggle('isplaying',playing);updPlPlay();

  $('ico').innerHTML=playing?IPA:IP;$('nico').innerHTML=playing?IPA:IP;

  $('play').setAttribute('aria-label',playing?'Пауза':'Играть');

  paintMix();

}

function updOff(){const t=tracks[i],o=(t&&t.offs)||0;$('so').textContent=(o>0?'+':'')+o+'с'}

function show(){

  const t=tracks[i],n=tracks.length;lines=t?t.lines:[];lastIdx=-2;paint();

  $('title').textContent=t?t.title:$t('player.load_track');$('artist').textContent=t?t.artist:$t('player.load_hint');

  $('lp').textContent='';$('nxt').textContent='';$('cur').textContent=lines.length?'…':'';$('lyr').classList.toggle('hide',!lines.length);

  $('lsync').style.display=lines.length?'flex':'none';updOff();

  markCur();updFav();

}

async function apply(play,xf){

  const t=tracks[i];store('v_cur',t.key);

  if(!xf)filePause();               /* при кроссфейде старый звук продолжает играть, пока грузится новый */

  buf=null;off=0;xfDone=false;playing=false;show();ui();

  say($t('msg.reading'));

  try{

    await loadBuf(t);buf=t.buf;say('');ctx.resume();

    if(xf&&src)fadeOutOld();       /* глушим уже готовый старый источник */

    if(play){fileStart(0,xf?xfLen:0);playing=true}

    evict(t);schedulePreload(t);

  }catch(e){if(xf&&src)filePause();say($t('player.read_error')+((e&&e.message)||'формат не поддерживается'))}

  ui();

}

const wait=(a,ms)=>Promise.race([a.finished.catch(()=>{}),new Promise(r=>setTimeout(r,ms+200))]);

let goPend=null;

async function go(n,play,xf,dir){

  if(busy){goPend=[n,play,xf,dir];return}     /* один последний запрос: быстрые «далее» не теряются */

  if(n===i||!tracks.length||!tracks[n])return;

  init();busy=true;dir=dir||(n>i?1:-1);const was=play===undefined?playing:play;ui();

  const dur=(transitionsOn&&!xf)?xfLen*1000:0;

  const sl=$('slide'),targets=pvVis?[sl,$('title').parentElement]:[$('now')];

  let out=[];

  if(dur>0){

    out=targets.map(el=>el.animate([{transform:'none',opacity:1},{transform:`translateX(${-dir*(el===sl?125:100)}%)`,opacity:0}],{duration:dur,easing:'ease-in',fill:'forwards'}));

    await Promise.all(out.map(a=>wait(a,dur)));

  }

  const tn=tracks[n],qi=queue.indexOf(tn);if(qi>=0){queue.splice(qi,1);queueLib()}else ctxT=tn;

  i=n;await apply(was,xf);

  out.forEach(a=>a.cancel());

  if(dur>0){

    const enter=targets.map(el=>el.animate([{transform:`translateX(${dir*(el===sl?125:100)}%)`,opacity:0},{transform:'none',opacity:1}],{duration:dur,easing:'ease-out'}));

    await Promise.all(enter.map(a=>wait(a,dur)));

  }

  busy=false;ui();

  if(goPend){const a=goPend;goPend=null;if(a[0]!==i)go(a[0],a[1],a[2],a[3])}

}

const restart=()=>{if(buf){if(playing)fileStart(0);else off=0}};

$('play').onclick=toggle;$('nplay').onclick=e=>{e.stopPropagation();toggle()};

$('prev').onclick=()=>{if(buf&&pos()>3)restart();else if(many())go(prevI(),undefined,false,-1);else restart()};

$('next').onclick=()=>many()?go(peekNext(),undefined,false,1):restart();

function removeTrack(k){

  const rem=tracks[k],was=playing,cur=k===i;

  /* K: индекс соседа выбирается до удаления по старой позиции (следующий, иначе предыдущий) */

  const ctxIdx=(()=>{if(ctxT!==rem)return -1;if(k<tracks.length-1)return k;return k>0?k-1:-1})();

  if(cur){filePause();buf=null;playing=false}

  tracks.splice(k,1);queue=queue.filter(t=>t!==rem);order=order.filter(t=>t!==rem);dbDel(rem.key);lists.forEach(l=>{const q=l.keys.indexOf(rem.key);if(q>=0){l.keys.splice(q,1);dbPutList(l)}});

  if(rem.key.startsWith('ym:'))try{ymAudioDel(rem.key.slice(3))}catch(e){}   /* чистим кэш аудио Яндекса */

  if(!tracks.length){i=0;ctxT=null;playing=false;show();ui();renderLib();say($t('track.deleted'));return}

  if(k<i)i--;else if(cur)i=Math.min(k,tracks.length-1);

  if(ctxT===rem)ctxT=ctxIdx>=0&&ctxIdx<tracks.length?tracks[ctxIdx]:(cur?tracks[i]:null);   /* K: контекст — сосед по старым позициям */

  if(cur){ctxT=tracks[i];apply(was)}else show();

  ui();renderLib();say($t('track.deleted_reload'));

}

function enqueue(k){

  const t=tracks[k];if(t===tracks[i]){say($t('queue.already_playing'));return}

  if(queue.includes(t)){say($t('queue.already_queued'));return}

  queue.push(t);say(queue.length===1?$t('queue.next'):$t('queue.added')+queue.length);queueLib();

  schedulePreload(tracks[i]);

}

/* громкость и повтор */

function setVol(v){

  vol=v;if(master)master.gain.value=Math.pow(v/100,2);store('v_vol',v);$('vol').style.setProperty('--v',v);$('vol').setAttribute('aria-valuenow',v);

  $('vw').innerHTML=v===0?'<path d="M15 9l6 6M21 9l-6 6"/>':v<40?'<path d="M15.5 9.5a3.5 3.5 0 0 1 0 5"/>':'<path d="M15.5 9.5a3.5 3.5 0 0 1 0 5"/><path d="M18.5 6.5a7.5 7.5 0 0 1 0 11"/>';

}

const kick=()=>{clearTimeout(volT);volT=setTimeout(()=>$('volpop').classList.remove('on'),3500)};

$('volb').onclick=()=>{$('volpop').classList.toggle('on');kick()};

(()=>{

  const el=$('vol'),fromY=e=>{const r=el.getBoundingClientRect();setVol(Math.round(cl((r.bottom-14-e.clientY)/(r.height-28),0,1)*100));kick()};

  el.addEventListener('pointerdown',e=>{el.setPointerCapture(e.pointerId);fromY(e)});

  el.addEventListener('pointermove',e=>{if(el.hasPointerCapture(e.pointerId))fromY(e)});

  el.addEventListener('keydown',e=>{const d=(e.key==='ArrowUp'||e.key==='ArrowRight')?5:(e.key==='ArrowDown'||e.key==='ArrowLeft')?-5:0;if(d){setVol(cl(vol+d,0,100));e.preventDefault();kick()}});

})();

document.addEventListener('pointerdown',e=>{if(!e.target.closest('.volw'))$('volpop').classList.remove('on')});

function repUI(){$('rep').classList.toggle('on',rep>0);$('repb').textContent=rep===1?'1':rep===2?'∞':'';$('repb').style.display=rep?'grid':'none'}

$('rep').onclick=()=>{rep=(rep+1)%3;syncLoop();repUI();say([$t('rep.normal'),$t('rep.single'),$t('rep.loop')][rep])};

/* перемотка полосой: пластинка крутится вместе со звуком */

const seekEl=$('seek');

seekEl.addEventListener('pointerdown',()=>{if(!buf)return;init();seeking=true;wasPl=playing;if(playing)filePause();ctx.resume();scratchStart();wakeDraw()});

seekEl.addEventListener('input',e=>{

  if(!buf)return;const x=e.target.value/1000*buf.duration;

  if(seeking){ang+=(x-off)/SEC_PER_TURN*360;off=x}else{if(playing)fileStart(x);else off=x}

});

const endSeek=()=>{if(!seeking)return;seeking=false;scratchStop();if(wasPl&&buf)fileStart(off)};

window.addEventListener('pointerup',endSeek);window.addEventListener('pointercancel',endSeek);

/* прокрутка и скретч пластинкой */

const disc=$('disc');let a0=0,wasPl=false;

const pa=e=>{const r=disc.getBoundingClientRect();return Math.atan2(e.clientY-(r.top+r.height/2),e.clientX-(r.left+r.width/2))*180/Math.PI};

disc.addEventListener('pointerdown',e=>{if(busy)return;dragging=true;disc.setPointerCapture(e.pointerId);a0=pa(e);wasPl=playing;if(buf){if(playing)filePause();ctx.resume();scratchStart()}wakeDraw()});

disc.addEventListener('pointermove',e=>{

  if(!dragging)return;const a=pa(e);let d=a-a0;if(d>180)d-=360;if(d<-180)d+=360;a0=a;ang+=d;

  if(buf)off=Math.min(Math.max(0,off+d/360*SEC_PER_TURN),buf.duration);

});

const endDrag=()=>{if(!dragging)return;dragging=false;scratchStop();if(wasPl&&buf)fileStart(off)};

disc.addEventListener('pointerup',endDrag);disc.addEventListener('pointercancel',endDrag);

/* жесты: вверх открывает меню, вбок меняет трек */

let g=null;const pv=$('pv');

const pvReset=()=>{pv.classList.remove('drag');pv.style.transform='';pv.style.opacity=''};

pv.addEventListener('pointerdown',e=>{g=e.target.closest('#disc,input,button,.volpop')?null:{x:e.clientX,y:e.clientY,v:false}});

pv.addEventListener('pointermove',e=>{

  if(!g)return;const dx=e.clientX-g.x,dy=e.clientY-g.y;

  if(!g.v&&dy>14&&dy>Math.abs(dx)*1.3)g.v=true;

  if(g.v){const d=Math.max(0,dy);pv.classList.add('drag');pv.style.transform=`translateY(${d}px) scale(${1-Math.min(d,400)/2400})`;pv.style.opacity=1-Math.min(d,500)/900}

});

pv.addEventListener('pointerup',e=>{

  if(!g)return;const c=g,dx=e.clientX-c.x,dy=e.clientY-c.y;g=null;

  if(c.v){if(dy>110)closePlayer();else pvReset();return}

  if(Math.abs(dx)>60&&Math.abs(dy)<Math.abs(dx)&&many())dx<0?go(peekNext(),undefined,false,1):go(prevI(),undefined,false,-1);

});

pv.addEventListener('pointercancel',()=>{if(g&&g.v)pvReset();g=null});

function openPlayer(){

  if(!tracks.length){say($t('mix.load_no_tracks'));return}

  clearTimeout(closeLibT);playerClosing=false;pv.classList.remove('closing');pvReset();pvVis=true;cvDirty=true;lastUi=0;lastAng=NaN;

  pv.classList.add('on');pv.setAttribute('aria-hidden','false');document.body.classList.add('pvon');sizeCv();wakeDraw();

}

function closePlayer(){

  if(!pvVis&&!pv.classList.contains('on'))return;

  pvVis=false;playerClosing=true;stopDraw();pv.classList.add('closing');pv.classList.remove('drag','on');pv.style.transform='';pv.style.opacity='';pv.setAttribute('aria-hidden','true');

  document.body.classList.remove('pvon');$('volpop').classList.remove('on');clearTimeout(closeLibT);closeLibT=setTimeout(finishPlayerClose,eco||lowDevice?260:520);

}

function finishPlayerClose(){

  clearTimeout(closeLibT);closeLibT=0;if(pvVis||!playerClosing)return;playerClosing=false;pv.classList.remove('closing');

  if(!libDirty)return;

  const render=()=>{if(!pvVis&&!playerClosing&&libDirty)renderLib()};

  if('requestIdleCallback' in window)requestIdleCallback(render,{timeout:500});else setTimeout(render,40);

}

pv.addEventListener('transitionend',e=>{if(e.target===pv&&e.propertyName==='transform')finishPlayerClose()});

/* ---------- меню: медиатека, плейлисты, поиск ---------- */

const T=k=>tracks.find(t=>t.key===k);

const getList=id=>id===ALL?{...allMeta,keys:tracks.map(t=>t.key),virtual:true}:lists.find(l=>l.id===id);

const listTracks=l=>l?l.keys.map(T).filter(Boolean):[];

const isFav=t=>!!t&&lists[0].keys.includes(t.key);

const MORE='<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="5" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="12" cy="19" r="2"/></svg>';

const artCache=new Map();

function favArt(){

  if(artCache.has('fav'))return artCache.get('fav');

  const c=document.createElement('canvas');c.width=c.height=240;const x=c.getContext('2d'),g=x.createLinearGradient(0,0,240,240);

  g.addColorStop(0,'#ff6b73');g.addColorStop(1,'#b71c2c');x.fillStyle=g;x.fillRect(0,0,240,240);

  x.fillStyle='#fff';x.beginPath();x.moveTo(120,188);x.bezierCurveTo(28,128,40,48,96,54);x.bezierCurveTo(112,56,120,68,120,80);

  x.bezierCurveTo(120,68,128,56,144,54);x.bezierCurveTo(200,48,212,128,120,188);x.fill();

  const u=c.toDataURL('image/jpeg',.9);artCache.set('fav',u);return u;

}

function allArt(){

  if(artCache.has('all'))return artCache.get('all');

  const c=document.createElement('canvas');c.width=c.height=240;const x=c.getContext('2d'),g=x.createLinearGradient(0,0,240,240);

  g.addColorStop(0,'#34343a');g.addColorStop(1,'#111113');x.fillStyle=g;x.fillRect(0,0,240,240);

  x.fillStyle='#ff5964';[52,94,136,104,70].forEach((h,k)=>{const xx=42+k*34;x.fillRect(xx,120-h/2,20,h)});

  const u=c.toDataURL('image/jpeg',.9);artCache.set('all',u);return u;

}

const autoArt=n=>{if(!artCache.has(n))artCache.set(n,genCover(n,''));return artCache.get(n)};

function coverOf(l){return l.cover||(l.id===FAV?(favCover||favArt()):l.id===ALL?(allCover||allArt()):null)||(()=>{const t=listTracks(l)[0];return t&&(t.th||t.cover)})()||autoArt(l.name)}



const tileH=l=>`<div class="tile img" style="background-image:url('${coverOf(l)}')"></div>`;

const rowH=(t,lid)=>{const q=queue.indexOf(t);return `<div class="row${t===tracks[i]?' cur':''}" data-l="${esc(lid)}" data-key="${esc(t.key)}"><div class="th" style="background-image:url('${t.th||t.cover||''}')"></div><div class="rt"><b>${esc(t.title)}</b><span>${esc(t.artist)}${q>=0?' · в очереди №'+(q+1):''}</span></div><button class="more" aria-label="Действия с треком">${MORE}</button></div>`};

const allLists=()=>[getList(FAV),getList(ALL),...lists];

function cardH(l){const tl=listTracks(l);return `<button class="plcard" type="button" data-open="${esc(l.id)}"><span class="plart" style="background-image:url('${coverOf(l)}')"></span><span class="plct">${esc(l.name)}</span><span class="plcn">${pl(tl.length)}</span></button>`}

const batchIds=new WeakMap();

function cancelBatch(el){batchIds.set(el,(batchIds.get(el)||0)+1)}

function renderBatch(el,items,row,empty){

  const token=(batchIds.get(el)||0)+1;batchIds.set(el,token);el.innerHTML='';

  if(!items.length){el.innerHTML=empty;return}

  let at=0;const append=()=>{if(batchIds.get(el)!==token||!el.isConnected)return;const end=Math.min(at+64,items.length);el.insertAdjacentHTML('beforeend',items.slice(at,end).map(row).join(''));at=end;if(at<items.length)requestAnimationFrame(append)};

  append();

}

function renderLib(){

  if(pvVis||playerClosing){libDirty=true;updFav();return}   /* отложить тяжёлый рендер до конца анимации закрытия */

  libDirty=false;

  const p1=$('p1'),st=p1.scrollTop,rail=$('plrail'),plx=rail?rail.scrollLeft:0,cards=allLists();

  $('p1c').innerHTML=`<h3 class="plsection" data-i18n="lib.playlists">Плейлисты</h3><div class="plrail" id="plrail"></div>`+(tracks.length?'':`<div class="empty" data-i18n="lib.empty">Пока нет треков. Нажми «Загрузить» вверху и выбери mp3.</div>`);

  $('plrail').scrollLeft=plx;renderBatch($('plrail'),cards,cardH,'');

  p1.scrollTop=st;

  if(openId)renderPl();

  if(tab===2)renderSearch();

  markNow();updFav();

}

let lq=0;const queueLib=()=>{libDirty=true;if(pvVis||playerClosing||lq)return;lq=requestAnimationFrame(()=>{lq=0;renderLib()})};

function markCur(){

  document.querySelectorAll('.row.cur').forEach(r=>r.classList.remove('cur'));

  const k=tracks[i]&&tracks[i].key;

  if(k)document.querySelectorAll('.row[data-key="'+CSS.escape(k)+'"]').forEach(r=>r.classList.add('cur'));

  markNow();

}

function markNow(){const t=tracks[i];$('now').style.display=t?'flex':'none';if(t){$('nth').style.backgroundImage=`url('${t.th||t.cover||''}')`;$('nt').textContent=t.title;$('na').textContent=t.artist}}

/* воспроизведение из списка: порядок следующих треков берётся из этого списка */

const shuf=(a,first)=>{const r=a.filter(t=>t!==first);for(let k=r.length-1;k>0;k--){const j=Math.floor(Math.random()*(k+1));[r[k],r[j]]=[r[j],r[k]]}return first?[first,...r]:r};

async function playFrom(tl,start,sh){

  if(!start||!tl.length)return;

  mixOn=false;order=sh?shuf(tl,start):[...tl];ctxT=start;

  const k=tracks.indexOf(start);

  if(k===i){if(!playing){await loadBuf(start).catch(()=>{});await toggle()}return}

  /* YM-трек — автоматически добавляем в плейлист "Вы искали" */

  const plS=getList('pl_searches');

  if(plS&&start.key.startsWith('ym:')&&!plS.keys.includes(start.key)){plS.keys.push(start.key);dbPutList(plS);queueLib()}

  /* для YM-треков: грузим буфер фоном, но не ждём пока скачается весь файл */

  init();await go(k,true,false);

}

async function pickFrom(lid,key){

  let t=T(key);

  if(!t&&lid==='ym'){t=ymReg(key.slice(3))||T(key)}

  if(!t)return;

  const tl=lid==='search'?searchRes:(lid==='ym'?[t]:listTracks(getList(lid)));

  if(t===tracks[i]&&playing){mixOn=false;order=[...tl];ctxT=t;await loadBuf(t).catch(()=>{});await toggle();return}

    if(t.key.startsWith('ym:')||!t.buf)loadBuf(t).catch(()=>{});

  await playFrom(tl,t);

}

function toggleIn(l,t){const k=l.keys.indexOf(t.key);if(k>=0)l.keys.splice(k,1);else if(l.id===FAV)l.keys.unshift(t.key);else l.keys.push(t.key);dbPutList(l);queueLib();updFav()}

function updFav(){const f=isFav(tracks[i]);$('fav').classList.toggle('on',f);$('fav').setAttribute('aria-pressed',f)}

$('fav').onclick=()=>{const t=tracks[i];if(!t){say($t('fav.load_first'));return}const was=isFav(t);toggleIn(lists[0],t);say(was?$t('fav.removed'):$t('fav.added'))};

$('pmore').onclick=()=>{if(tracks[i])openSheet(tracks[i],null)};

/* экран плейлиста */

function renderPl(){

  const l=getList(openId);if(!l){closePlaylist();return}

  const tl=listTracks(l);

  $('plname').textContent=l.name;$('plsub').textContent=pl(tl.length);

  $('plcover').style.backgroundImage=`url('${coverOf(l)}')`;

  const wl=(l.id===FAV&&favWall)||(l.id===ALL&&allWall)||l.wall;   /* свои обои спец-списков */

  $('plbg').style.backgroundImage=wl?`url("${wl}")`:'';$('plbg').classList.toggle('on',!!wl);$('plbgd').classList.toggle('on',!!wl);$('plscr').classList.toggle('wl',!!wl);

  $('plgear').style.visibility='visible';$('pladd').style.visibility=l.virtual?'hidden':'visible';

  renderBatch($('pllist'),tl,t=>rowH(t,l.id),'<div class="empty">В плейлисте пока пусто. Нажми «+», чтобы добавить треки.</div>');

  updPlPlay();

}

function updPlPlay(){const l=openId&&getList(openId);if(!l)return;$('plpico').innerHTML=(playing&&listTracks(l).includes(tracks[i]))?IPA:IP}

function openPlaylist(id){openId=id;renderPl();$('plwrap').scrollTop=0;$('plscr').classList.add('on');$('views').classList.add('pl')}

function closePlaylist(){openId=null;cancelBatch($('pllist'));$('plscr').classList.remove('on');$('views').classList.remove('pl')}

$('plback').onclick=closePlaylist;

$('plplay').onclick=()=>{const l=getList(openId);if(!l)return;const tl=listTracks(l);if(!tl.length)return;if(tl.includes(tracks[i]))toggle();else playFrom(tl,tl[0])};

$('plshuf').onclick=()=>{const l=getList(openId);if(!l)return;const tl=listTracks(l);if(!tl.length){say($t('playlist.empty'));return}playFrom(tl,tl[Math.floor(Math.random()*tl.length)],true);say($t('playlist.shuffled'))};

$('pladd').onclick=()=>openPick('tr',openId);

/* вкладки меню */

function switchTab(n){

  tab=n;closePlaylist();

  $('tabs').style.transform=`translateX(${-n*33.3333}%)`;

  document.querySelectorAll('.pane').forEach((p,k)=>p.classList.toggle('off',k!==n));

  if(n===2){document.querySelectorAll('.tb').forEach(b=>b.classList.remove('on'));}

  else document.querySelectorAll('.tb').forEach((b,k)=>b.classList.toggle('on',k===n));

  $('ltitle').textContent=[$t('playlist.new'),'VP music',$t('btn.search')][n];

  $('lup').style.visibility='visible';

  if(n===2)renderSearch();

}

$('up').onclick=closePlayer;$('pclose').onclick=closePlayer;

const now=$('now');let nowStart=null,skipNowClick=false;

now.addEventListener('pointerdown',e=>{if(e.isPrimary===false)return;nowStart={x:e.clientX,y:e.clientY}},{passive:true});

document.addEventListener('pointerup',e=>{

  if(!nowStart)return;const dx=e.clientX-nowStart.x,dy=e.clientY-nowStart.y;nowStart=null;

  if(Math.abs(dx)<48||Math.abs(dx)<Math.abs(dy)*1.3)return;

  skipNowClick=true;setTimeout(()=>{skipNowClick=false},0);

  if(many())dx<0?go(peekNext(),undefined,false,1):go(prevI(),undefined,false,-1);

});

document.addEventListener('pointercancel',()=>{nowStart=null});

now.addEventListener('click',e=>{if(skipNowClick){skipNowClick=false;e.preventDefault();e.stopImmediatePropagation()}},true);

now.onclick=openPlayer;

/* поиск по всей медиатеке */

function renderSearch(){

  const q=$('q').value.trim().toLowerCase(),el=$('sres');

  if(!q){searchRes=[];el.innerHTML=`<div class="empty">${$t('search.hint')}</div>`;return}

  const pls=allLists().filter(l=>l.name.toLowerCase().includes(q));

  searchRes=tracks.filter(t=>(t.title+' '+t.artist).toLowerCase().includes(q));

  let h='';

  if(pls.length)h+='<h4 class="sh">Плейлисты</h4>'+pls.map(l=>`<div class="row plrow" data-open="${l.id}">${tileH(l)}<div class="rt"><b>${esc(l.name)}</b><span>${pl(listTracks(l).length)}</span></div></div>`).join('');

  if(searchRes.length)h+='<h4 class="sh">Треки</h4>'+searchRes.slice(0,80).map(t=>rowH(t,'search')).join('');

  if(searchRes.length>80)h+=`<div class="empty">${$t('search.top80')}</div>`;

  el.innerHTML=h+'<h4 class="sh">Яндекс.Музыка</h4><div id="yms"></div>';

}

/* ======= Яндекс.Музыка: асинхронная секция под локальным поиском ======= */

let ymMeta={},ymSeq=0;

const YMuri=h=>{

  const u=typeof h.coverUri==='string'?h.coverUri.replace(/^https?:\/\//,''):'';

  return u?'https://avatars.yandex.net/'+u.replace('%%','xxl.jpg')

          :genCover(h.title||'?',(h.artists||[]).map(a=>a.name).join(', ')||'?');

};

function ymReg(id){const key='ym:'+id;let t=T(key);if(!t){const m=ymMeta[id]||{};t={key,title:m.title||'',artist:m.artist||'',th:YMuri(m),buf:null,file:{arrayBuffer:()=>ymAudio(id)},added:Date.now()};tracks.push(t);dbPut(t).catch(()=>{})}else if(!t.th&&ymMeta[id]){const m=ymMeta[id];t.title=m.title||'';t.artist=m.artist||'';t.th=YMuri(m)}return t}

function ymRowH(h){return `<div class="row" data-l="ym" data-key="ym:${h.id}"><div class="th" style="background-image:url('${YMuri(h)}')"></div><div class="rt"><b>${esc(h.title)}</b><span>${esc((h.artists||[]).map(a=>a.name).join(', '))}</span></div></div>`}

async function ymLoad(q){const box=$('yms');

if(!box)return;

if(q.length<2){box.innerHTML='';return}

const seq=++ymSeq;

box.innerHTML=`<div class="empty">${$t('search.y_searching')}</div>`;

let hits=[],err=null,txt='';

try{

  const r=await fetch('/api/search?type=tracks&q='+encodeURIComponent(q)+'&page=0');

  txt=await r.text();

  try{const j=JSON.parse(txt);hits=(j&&j.result&&j.result.tracks&&j.result.tracks.results)||[]}

  catch(pe){err='HTTP '+r.status+': '+txt.slice(0,140)}

}catch(e){err=String(e)}

if(seq!==ymSeq)return;

for(const h of hits)ymMeta[String(h.id)]={title:h.title,artist:(h.artists||[]).map(a=>a.name).join(', '),coverUri:h.coverUri};

const why=err?(typeof err==='string'?err:err.message||String(err)):$t('search.y_empty');

box.innerHTML=hits.length?hits.slice(0,25).map(ymRowH).join(''):`<div class="empty">${$t('search.y_none')}<br><small style="opacity:.6">${why}</small></div>`;

}

let searchDebounce;$('q').oninput=()=>{clearTimeout(searchDebounce);searchDebounce=setTimeout(()=>{renderSearch();ymLoad($('q').value.trim())},90)};

/* создание плейлиста */

let newCover=null;

$('newcov').onchange=async e=>{const f=e.target.files[0];if(!f)return;try{newCover=await shrink(f,600);$('newprev').style.backgroundImage=`url("${newCover}")`}catch(err){say($t('image.open_error'))}e.target.value=''};

$('newcx').onclick=()=>{newCover=null;$('newprev').style.backgroundImage=''};

$('newgo').onclick=()=>{

  const name=$('newname').value.trim()||('Плейлист '+lists.length),l={id:'pl'+Date.now().toString(36),name,keys:[],cover:newCover,wall:null,added:Date.now()};

  lists.push(l);dbPutList(l);newCover=null;$('newname').value='';$('newprev').style.backgroundImage='';

  switchTab(1);renderLib();openPlaylist(l.id);say($t('playlist.created'));

};

/* выбор: в какие плейлисты добавить трек / какие треки добавить в плейлист */

let pk=null;

const miniT=l=>`<div class="th" style="background-image:url('${coverOf(l)}')"></div>`;

function openPick(kind,arg){pk={kind,arg};renderPick();$('pick').classList.add('on')}

function renderPick(){

  const b=$('pickb');

  if(pk.kind==='pl'){

    $('pickt').textContent=$t('playlist.now_adding');

    cancelBatch(b);

    b.innerHTML=lists.map(l=>`<div class="prow${l.keys.includes(pk.arg.key)?' on':''}" data-id="${l.id}">${miniT(l)}<div class="rt"><b>${esc(l.name)}</b><span>${pl(l.keys.length)}</span></div><i class="chk"></i></div>`).join('');

  }else{

    const l=getList(pk.arg);$('pickt').textContent=$t('playlist.tracks_in')+l.name+'»';

    renderBatch(b,tracks,t=>`<div class="prow${l.keys.includes(t.key)?' on':''}" data-key="${esc(t.key)}"><div class="th" style="background-image:url('${t.th||t.cover||''}')"></div><div class="rt"><b>${esc(t.title)}</b><span>${esc(t.artist)}</span></div><i class="chk"></i></div>`,'<div class="empty">Сначала загрузи треки</div>');

  }

}

$('pickb').onclick=e=>{const r=e.target.closest('.prow');if(!r)return;if(pk.kind==='pl')toggleIn(getList(r.dataset.id),pk.arg);else toggleIn(getList(pk.arg),T(r.dataset.key));r.classList.toggle('on')};

$('pick').onclick=e=>{if(e.target.id==='pick'||e.target.id==='pickok'){cancelBatch($('pickb'));$('pick').classList.remove('on')}};

/* действия с треком (три точки) */

let shCtx=null;

function openSheet(t,ctx){if(!t)return;sk=tracks.indexOf(t);shCtx=ctx;$('sht').textContent=t.title;$('shrm').style.display=(ctx&&ctx!==ALL&&ctx!=='search')?'':'none';$('sheet').classList.add('on')}

$('sheet').onclick=e=>{

  const a=e.target.closest('[data-a]'),k=sk,ctx=shCtx;$('sheet').classList.remove('on');if(!a||k<0)return;pickK=k;const act=a.dataset.a;

  if(act==='next')enqueue(k);

  else if(act==='addpl')openPick('pl',tracks[k]);

  else if(act==='rmpl'){const l=getList(ctx);if(l){toggleIn(l,tracks[k]);say($t('playlist.removed'))}}

  else if(act==='cov')$('cov').click();else if(act==='lrc')$('lrc').click();else removeTrack(k);

};

/* настройки плейлиста: название, обложка, обои */

let nameT,delArm=0;

function openPlSet(){

  const l=getList(openId);if(!l)return;

  $('plni').value=l.name;$('plni').disabled=!!l.sys;

  $('plcp').style.backgroundImage=`url('${coverOf(l)}')`;$('plwp').style.backgroundImage=l.wall?`url("${l.wall}")`:'';

  $('pldel').style.display=l.sys?'none':'';$('pldel').textContent=$t('playlist.delete');$('plset').classList.add('on');

}

$('plgear').onclick=openPlSet;

$('plni').oninput=e=>{const l=getList(openId);if(!l||l.sys)return;l.name=e.target.value.slice(0,60)||$t('pl.noname');renderPl();clearTimeout(nameT);nameT=setTimeout(()=>{dbPutList(l);queueLib()},500)};

async function plImg(inp,key,max){const l=getList(openId),f=inp.files[0];if(!l||!f)return;try{l[key]=await shrink(f,max)}catch(err){say($t('image.open_error'))}inp.value='';dbPutList(l);$('plcp').style.backgroundImage=`url('${coverOf(l)}')`;$('plwp').style.backgroundImage=l.wall?`url("${l.wall}")`:'';renderPl();queueLib()}

$('plcf').onchange=e=>plImg(e.target,'cover',600);

$('plwf').onchange=e=>plImg(e.target,'wall',1600);

$('plcx').onclick=()=>{const l=getList(openId);if(!l)return;l.cover=null;dbPutList(l);$('plcp').style.backgroundImage=`url('${coverOf(l)}')`;renderPl();queueLib()};

$('plwx').onclick=()=>{const l=getList(openId);if(!l)return;l.wall=null;dbPutList(l);$('plwp').style.backgroundImage='';renderPl()};

$('pldel').onclick=()=>{

  const l=getList(openId);if(!l||l.sys)return;

  if(!delArm){delArm=1;$('pldel').textContent=$t('playlist.delete_confirm');setTimeout(()=>{delArm=0;$('pldel').textContent=$t('playlist.delete')},3000);return}

  delArm=0;lists=lists.filter(x=>x!==l);dbDelList(l.id);$('plset').classList.remove('on');closePlaylist();renderLib();say($t('playlist.deleted'));

};

$('plset').onclick=e=>{if(e.target.id==='plset'||e.target.id==='plok')$('plset').classList.remove('on')};

/* нажатия в меню (одно место для всех списков) */

$('lib').addEventListener('click',e=>{

  const tb=e.target.closest('.tb');if(tb){if(tb.dataset.t=='2'){openSettings();return}switchTab(+tb.dataset.t);return}

  const m=e.target.closest('.more');if(m){const r=m.closest('.row');openSheet(T(r.dataset.key),r.dataset.l);return}

  const o=e.target.closest('[data-open]');if(o){openPlaylist(o.dataset.open);return}

  const r=e.target.closest('.row[data-key]');if(r)pickFrom(r.dataset.l,r.dataset.key);

});

/* жесты в меню: вниз возвращает в плеер, вправо закрывает плейлист */

(()=>{

  let s=null;

  const top=t=>{const sc=t.closest('.pane,.plwrap');return sc?sc.scrollTop:0};

  const begin=(x,y,t)=>{s=t.closest('input,.vs,.sheet')?null:{x,y,top:top(t),pl:!!openId}};

  const end=(x,y)=>{if(!s)return;const dx=x-s.x,dy=y-s.y,c=s;s=null;

    if(c.pl&&openId&&dx>90&&dx>Math.abs(dy)*1.5)closePlaylist()};

  const lib=$('lib');

  lib.addEventListener('touchstart',e=>begin(e.touches[0].clientX,e.touches[0].clientY,e.target),{passive:true});

  lib.addEventListener('touchend',e=>end(e.changedTouches[0].clientX,e.changedTouches[0].clientY),{passive:true});

  lib.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse')begin(e.clientX,e.clientY,e.target)});

  lib.addEventListener('pointerup',e=>{if(e.pointerType==='mouse')end(e.clientX,e.clientY)});

})();

/* ---------- файлы ---------- */

const dataUrl=b=>new Promise(r=>{const f=new FileReader();f.onload=()=>r(f.result);f.readAsDataURL(b)});

function txt(d){

  const enc=d[0],b=d.subarray(1);let lab='windows-1251';

  if(enc===1)lab=(b[0]===0xFE&&b[1]===0xFF)?'utf-16be':'utf-16le';else if(enc===2)lab='utf-16be';else if(enc===3)lab='utf-8';

  return new TextDecoder(lab).decode(b).replace(/\0/g,'').replace(/^\uFEFF/,'').trim();

}

async function tags(f){

  const out={};

  try{

    const b=new Uint8Array(await f.slice(0,3000000).arrayBuffer());

    if(b[0]!==73||b[1]!==68||b[2]!==51)return out;

    const v=b[3],end=Math.min(10+((b[6]<<21)|(b[7]<<14)|(b[8]<<7)|b[9]),b.length);let p=10;

    while(p+10<end){

      const id=String.fromCharCode(b[p],b[p+1],b[p+2],b[p+3]);if(!/^[A-Z0-9]{4}$/.test(id))break;

      const s=v===4?((b[p+4]<<21)|(b[p+5]<<14)|(b[p+6]<<7)|b[p+7]):((b[p+4]<<24)|(b[p+5]<<16)|(b[p+6]<<8)|b[p+7]);

      if(!(s>0))break;const d=b.subarray(p+10,p+10+s);p+=10+s;

      if(id==='TIT2'||id==='TPE1')out[id]=txt(d);else if(id==='TCON')out.genre=txt(d);

      else if(id==='APIC'){

        const enc=d[0];let j=1;while(j<d.length&&d[j]!==0)j++;

        let mime=String.fromCharCode(...d.subarray(1,j));j+=2;

        if(enc===0||enc===3){while(j<d.length&&d[j]!==0)j++;j++}else{while(j+1<d.length&&!(d[j]===0&&d[j+1]===0))j+=2;j+=2}

        if(!mime.includes('/'))mime='image/jpeg';

        out.cover=await dataUrl(new Blob([d.subarray(j)],{type:mime}));

      }

    }

  }catch(e){}

  return out;

}

function parseLRC(txt){

  const out=[];let ofs=0;

  for(const raw of txt.split(/\r?\n/)){

    const om=raw.match(/^\s*\[offset:\s*([+-]?\d+)\s*\]/i);if(om){ofs=+om[1]/1000;continue}

    const ts=[...raw.matchAll(/\[(\d+):(\d+)(?:[.:](\d{1,3}))?\]/g)];if(!ts.length)continue;

    const s=raw.replace(/\[[^\]]*\]/g,'').trim();if(!s)continue;

    for(const m of ts)out.push({t:+m[1]*60+ +m[2]+(m[3]?+('0.'+m[3]):0)-ofs,s});

  }

  return out.sort((a,b)=>a.t-b.t);

}

$('mp3').onchange=async e=>{

  const fs=[...e.target.files];if(!fs.length)return;init();

  try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(e){}

  const first=tracks.length;let dup=0,bad=0;

  for(const f of fs){

    try{

      const tg=await tags(f),nm=f.name.replace(/\.[^.]+$/,''),[a,...r]=nm.split(' - ');

      const title=tg.TIT2||(r.length?r.join(' - '):nm),artist=tg.TPE1||(r.length?a:EMPTY),key=f.size+'|'+f.name,low=s=>s.toLowerCase();

      if(tracks.some(x=>x.key===key||(low(x.title)===low(title)&&low(x.artist)===low(artist)))){dup++;continue}

      /* E: совпадение size|name со уже импортированной записью — связываем файл вместо дубликата */

      const ex=tracks.find(x=>x.key===key&&!x.file);if(ex){Object.assign(ex,{file:f});continue}

      const t={file:f,buf:null,key,title,artist,cover:null,pal:null,th:null,gen:!tg.cover,genre:tg.genre||'',lines:[],offs:0,added:Date.now()+tracks.length};tracks.push(t);

      await setCover(t,tg.cover||genCover(title,artist));

    }catch(e){bad++}

  }

  e.target.value='';

  if(tracks.length>first){if(first===0){i=0;ctxT=tracks[0];await apply(false)}else await go(first,false)}

  renderLib();

  const ng=tracks.slice(first).filter(t=>t.gen);

  say((tracks.length>first?$t('load.loaded')+(tracks.length-first)+'. ':'')+(dup?$t('load.duplicate')+dup+'. ':'')+(bad?$t('load.read_error_count')+bad+'. ':'')+(ng.length?$t('load.cover_search'):''));

  ng.forEach(findCover);

};

$('cov').onchange=async e=>{const f=e.target.files[0],t=tracks[pickK];if(!f||!t)return;t.gen=false;await setCover(t,await dataUrl(f));e.target.value='';say($t('cover.updated'))};

$('lrc').onchange=async e=>{

  const f=e.target.files[0],t=tracks[pickK];if(!f||!t)return;const ls=parseLRC(await f.text());

  t.lines=ls;t.offs=0;dbPut(t);if(t===tracks[i]){lines=ls;lastIdx=-2;show()}e.target.value='';

  say(ls.length?$t('lrc.loaded')+ls.length+' строк. '+$t('lrc.adjust_hint'):$t('lrc.no_timestamps'));

};

function adj(d){const t=tracks[i];if(!t)return;t.offs=Math.round(((t.offs||0)+d)*100)/100;updOff();lastIdx=-2;clearTimeout(offT);offT=setTimeout(()=>dbPut(t),600)}

$('sm').onclick=()=>adj(-.25);$('sp').onclick=()=>adj(.25);

/* ---------- импорт / экспорт ---------- */

function exportLib(){

  const data={

    ver:1,

    lang:lang,cfg:{blur:blurPx,dim:dimPc,ap:autoPause,ar:autoResume,eco:eco,fx:fx,mt:mtDark?'dark':'light',tr:transitionsOn,xfl:xfLen,sc:scratchOn,scs:scratchSens,ac:accent,no:normOn,bl:balanceL,br:balanceR,lang:lang,fc:favCover,fw:favWall,acv:allCover,aw:allWall} /* картинки настроек едут внутри экспорта; в v_cfg плеера их нет (стор 'assets') */,

    lists:lists.map(l=>({id:l.id,name:l.name,keys:l.keys,cover:l.cover,wall:l.wall,added:l.added,sys:l.sys})),

    tracks:tracks.map(t=>({key:t.key,title:t.title,artist:t.artist,cover:t.cover,th:t.th,art:t.art,pal:t.pal,gen:t.gen,genre:t.genre,lines:t.lines,offs:t.offs,added:t.added}))

  };

  const blob=new Blob([JSON.stringify(data)],{type:'application/json'});

  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='vp-music-export.json';a.click();URL.revokeObjectURL(a.href);

  say($t('msg.exported'));

}

async function importLib(f){

  if(!f){say($t('msg.nothing_to_import'));return;}

  try{

    const txt=await f.text();const d=JSON.parse(txt);

    if(d.lang){lang=d.lang;applyCfg();}

    if(d.cfg){const c=d.cfg;blurPx=c.blur??blurPx;dimPc=c.dim??dimPc;autoPause=c.ap!==false;autoResume=c.ar!==false;eco=c.eco===undefined?eco:c.eco;fx=c.fx===true;mtDark=c.mt==='dark';transitionsOn=c.tr!==false;xfLen=c.xfl??xfLen;scratchOn=c.sc!==false;scratchSens=c.scs??scratchSens;accent=c.ac??accent;normOn=c.no!==false;balanceL=c.bl??balanceL;balanceR=c.br??balanceR;favCover=c.fc??null;favWall=c.fw??null;allCover=c.acv??null;allWall=c.aw??null;applyCfg();}

    if(d.lists){d.lists.forEach(l=>{const ex=lists.find(x=>x.id===l.id);if(ex){Object.assign(ex,{keys:l.keys||[],cover:l.cover||null,wall:l.wall||null});dbPutList(ex);}});}

    if(d.tracks){

      const byKey=new Map(tracks.map(t=>[t.key,t]));

            /* E: новые записи сохраняем в IndexedDB; локальные помечаем «нужно загрузить файл снова» */

      d.tracks.forEach(t=>{if(!byKey.has(t.key)){const t2={...t,file:null,buf:null,lines:t.lines||[],needFile:!String(t.key).startsWith('ym:')};tracks.push(t2);dbPut(t2);byKey.set(t.key,true);}else{const ex=byKey.get(t.key);Object.assign(ex,{title:t.title,artist:t.artist,cover:t.cover,th:t.th,art:t.art,pal:t.pal,gen:t.gen,genre:t.genre,lines:t.lines||[],offs:t.offs});}});

    }

    saveCfg();renderLib();paint();say($t('msg.import_ok'));

  }catch(e){say($t('msg.import_err')+e.message);}

}

$('imexp').onclick=()=>exportLib();

$('imimp').onclick=()=>$('imfile').click();

$('imfile').onchange=async e=>{const f=e.target.files[0];if(f)await importLib(f);e.target.value='';};

/* ---------- отрисовка (экономная) ---------- */

const cv=$('viz'),c2=cv.getContext('2d');

const NR=12,rl=new Float32Array(NR),rp=new Float32Array(NR),rpt=new Float64Array(NR);

let lvL=0,lvR=0,pkL=0,pkR=0,pkLt=0,pkRt=0,cvW=0,cvH=0,cvD=1,drawRaf=0;

const dbF=db=>cl((db+60)/60,0,1);

function rmsDb(n,a){n.getFloatTimeDomainData(a);let s=0;for(let k=0;k<a.length;k++)s+=a[k]*a[k];return 20*Math.log10(Math.sqrt(s/a.length)+1e-6)}

function sizeCv(){

  const r=cv.getBoundingClientRect();if(!r.width)return;

  cvD=Math.min(window.devicePixelRatio||1,2);cvW=Math.round(r.width*cvD);cvH=Math.round(r.height*cvD);

  if(cv.width!==cvW||cv.height!==cvH){cv.width=cvW;cv.height=cvH}cvDirty=true;if(pvVis)wakeDraw();

}

if('ResizeObserver' in window)new ResizeObserver(sizeCv).observe(cv);else addEventListener('resize',sizeCv);

function drawCanvas(now,dt){

  const dpr=cvD,W=cvW,H=cvH;if(!W)return;

  c2.clearRect(0,0,W,H);

  const col1=pal?pal.c1:'#ddd',x0=18*dpr,mh=46*dpr,Hw=H-mh;

  const segCol=(s,n)=>s>n*.86?'#fff':s>n*.7?'#ff7b80':col1;

  /* светодиодная полоса: уровень lv, пик pk (без теней, они дорогие для телефона) */

  const led=(y,h,lv,pk,n)=>{

    const gap=2*dpr,sw=(W-x0-gap*(n-1))/n;

    for(let s=0;s<n;s++){

      const xx=x0+s*(sw+gap);

      if(lv>=(s+.5)/n){c2.fillStyle=segCol(s,n);c2.globalAlpha=.22;c2.fillRect(xx-dpr,y-dpr,sw+2*dpr,h+2*dpr);c2.globalAlpha=1;c2.fillRect(xx,y,sw,h)}

      else{c2.fillStyle=(pk>.02&&Math.floor(pk*n-.001)===s)?'rgba(255,255,255,.9)':'rgba(255,255,255,.1)';c2.fillRect(xx,y,sw,h)}

    }

  };

  if(spec)spec.getByteFrequencyData(data);

  const pitch=(Hw-2*dpr)/NR,rh=pitch*.62;

  c2.font=`500 ${7.5*dpr}px Onest,sans-serif`;c2.textBaseline='middle';c2.textAlign='left';

  for(let k=0;k<NR;k++){

    const lo=Math.floor(1.5*Math.pow(150/1.5,k/NR)),hi=Math.max(lo+1,Math.floor(1.5*Math.pow(150/1.5,(k+1)/NR)));

    let raw=0;if(spec)for(let q=lo;q<hi;q++)raw=Math.max(raw,data[q]);

    const tg=Math.min(1,Math.pow(raw/255,1.3)*(1+k/NR*.7));

    rl[k]=tg>rl[k]?tg:rl[k]*.86+tg*.14;

    if(rl[k]>=rp[k]){rp[k]=rl[k];rpt[k]=now}else if(now-rpt[k]>600)rp[k]=Math.max(rl[k],rp[k]-dt*.7);

    const y=Hw-(k+1)*pitch+(pitch-rh)/2;

    led(y,rh,rl[k],rp[k],18);

    if(k%3===0&&ctx){const f=Math.pow(150/1.5,(k+.5)/NR)*1.5*ctx.sampleRate/512;c2.fillStyle='rgba(255,255,255,.5)';c2.fillText(f<1000?String(Math.round(f/10)*10):(f/1000).toFixed(f<10000?1:0)+'k',0,y+rh/2)}

  }

  let dL=-90,dR=-90;if(anL){dL=rmsDb(anL,tdL);dR=rmsDb(anR,tdR)}

  const fl=dbF(dL),fr=dbF(dR);

  lvL=fl>lvL?fl:lvL*.9+fl*.1;lvR=fr>lvR?fr:lvR*.9+fr*.1;

  if(fl>=pkL){pkL=fl;pkLt=now}else if(now-pkLt>800)pkL=Math.max(fl,pkL-dt*.6);

  if(fr>=pkR){pkR=fr;pkRt=now}else if(now-pkRt>800)pkR=Math.max(fr,pkR-dt*.6);

  const my=Hw+8*dpr,sh=7*dpr;

  c2.font=`500 ${8*dpr}px Onest,sans-serif`;

  [[lvL,pkL,'L',0],[lvR,pkR,'R',1]].forEach(([lv2,pk,lab,row])=>{

    const y=my+row*(sh+4*dpr);led(y,sh,lv2,pk,22);

    c2.fillStyle='rgba(255,255,255,.6)';c2.fillText(lab,0,y+sh/2);

  });

  const ly=my+2*(sh+4*dpr)+6*dpr;c2.textAlign='center';c2.fillStyle='rgba(255,255,255,.55)';

  [[-48,'-48'],[-36,''],[-24,'-24'],[-18,''],[-12,'-12'],[-6,''],[0,'0']].forEach(([db,t])=>{const x=x0+dbF(db)*(W-x0)-(db===0?2*dpr:0);c2.fillRect(x-.5*dpr,ly-8*dpr,dpr,t?3*dpr:2*dpr);if(t)c2.fillText(t,x,ly)});

  c2.textAlign='left';c2.fillText('дБ',0,ly);

}

/* время, полоса и текст: обновляются редко и только при изменении */

function uiTick(){

  const t=buf?pos():0,d=buf?buf.duration:0,s1=fmt(t),s2=fmt(d);

  if(s1!==lastT1){lastT1=s1;$('t1').textContent=s1}

  if(s2!==lastT2){lastT2=s2;$('t2').textContent=s2}

  const p=d?Math.round(t/d*2000)/2:0;

  if(p!==lastP){lastP=p;$('seek').value=p;$('seek').style.setProperty('--p',p/10+'%')}

  if(!lines.length)return;

  const lat=ctx?Math.min(.6,(ctx.outputLatency||0)+(ctx.baseLatency||0)):0,tl=t-lat-((tracks[i]&&tracks[i].offs)||0);

  let idx=-1;for(let k=0;k<lines.length;k++){if(tl>=lines[k].t)idx=k;else break}

  if(idx!==lastIdx){lastIdx=idx;

    $('lp').textContent=lines[idx-1]?lines[idx-1].s:'';$('cur').textContent=idx>=0?lines[idx].s:'…';$('nxt').textContent=lines[idx+1]?lines[idx+1].s:'';

    const el=$('cur');el.style.animation='none';el.offsetWidth;el.style.animation='';}

}

function draw(){

  drawRaf=0;

  if(document.hidden||!pvVis)return;

  const now=performance.now(),fast=dragging||seeking;

  if(now-last<((eco||lowDevice)&&!fast?1000/30:1000/60)){wakeDraw();return}

  const dt=Math.min((now-last)/1000,.1);last=now;

  if(playing&&!dragging&&!seeking)ang+=dt*80;

  if(ang!==lastAng){lastAng=ang;disc.style.transform=`rotate(${ang.toFixed(1)}deg)`}

  let moving=playing||fast||cvDirty||lvL>.004||lvR>.004||pkL>.02||pkR>.02;

  if(!moving)for(let k=0;k<NR;k++)if(rl[k]>.004||rp[k]>.02){moving=true;break}

  if(moving){drawCanvas(now,dt);cvDirty=false}            /* на паузе после затухания холст не перерисовывается */

  if(fast||now-lastUi>120){lastUi=now;uiTick()}

  let active=playing||fast||cvDirty||lvL>.004||lvR>.004||pkL>.02||pkR>.02;

  if(!active)for(let k=0;k<NR;k++)if(rl[k]>.004||rp[k]>.02){active=true;break}

  if(active)wakeDraw();

}

function wakeDraw(){if(!drawRaf&&pvVis&&!document.hidden)drawRaf=requestAnimationFrame(draw)}

function stopDraw(){if(drawRaf){cancelAnimationFrame(drawRaf);drawRaf=0}}

document.addEventListener('visibilitychange',()=>document.hidden?stopDraw():wakeDraw());

/* ---------- связь с Android: шторка, наушники, автопауза ---------- */

/* Web Audio система «не видит» как медиаплеер. Поэтому параллельно играет беззвучная дорожка:

   Chrome показывает уведомление, принимает кнопки наушников и сообщает, когда другое приложение забрало звук. */

function silentWav(){

  const rate=8000,n=rate*12,b=new ArrayBuffer(44+n*2),v=new DataView(b),w=(o,s)=>{for(let k=0;k<s.length;k++)v.setUint8(o+k,s.charCodeAt(k))};

  w(0,'RIFF');v.setUint32(4,36+n*2,true);w(8,'WAVEfmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);

  v.setUint32(24,rate,true);v.setUint32(28,rate*2,true);v.setUint16(32,2,true);v.setUint16(34,16,true);w(36,'data');v.setUint32(40,n*2,true);

  for(let k=0;k<n;k++)v.setInt16(44+k*2,k%2?1:-1,true);

  return new Blob([b],{type:'audio/wav'});

}

function ensureAnchor(){

  if(sil)return;

  sil=new Audio();sil.loop=true;sil.src=URL.createObjectURL(silentWav());

  sil.addEventListener('pause',()=>{

    if(ownPause>0){ownPause--;return}

    /* паузу вызвала система: другое приложение взяло звук (видео, съёмка, звонок) */

    if(autoPause&&playing){autoPaused=true;filePause();playing=false;ui();say($t('audio.pause_focus'))}

  });

  sil.addEventListener('play',()=>{

    if(ownPlay>0){ownPlay--;return}

    if(autoPaused&&autoResume){autoPaused=false;toggle()}

  });

}

function syncAnchor(){

  clearTimeout(anchorT);

  if(playing){

    ensureAnchor();

    if(sil.paused){ownPlay++;sil.play().catch(()=>{ownPlay=Math.max(0,ownPlay-1)})}

  }else if(sil&&!sil.paused){

    anchorT=setTimeout(()=>{if(!playing&&sil&&!sil.paused){ownPause++;sil.pause()}},busy?5000:250);

  }

}

function mediaMeta(){

  if(!('mediaSession' in navigator)||typeof MediaMetadata==='undefined')return;

  const t=tracks[i];if(!t){navigator.mediaSession.metadata=null;return}

  try{navigator.mediaSession.metadata=new MediaMetadata({title:t.title,artist:t.artist,album:'VP music',artwork:t.cover?[{src:t.th||t.cover,sizes:'96x96'},{src:t.art||t.cover,sizes:'512x512'}]:[]})}catch(e){}

}

if('mediaSession' in navigator){

  const h=(a,f)=>{try{navigator.mediaSession.setActionHandler(a,f)}catch(e){}};

  const jump=x=>{if(!buf)return;x=Math.min(Math.max(0,x),buf.duration);if(playing)fileStart(x);else off=x};

  h('play',()=>{if(!playing)toggle()});h('pause',()=>{if(playing)toggle()});h('stop',()=>{if(playing)toggle()});

  h('previoustrack',()=>$('prev').click());h('nexttrack',()=>$('next').click());

  h('seekto',e=>jump(e.seekTime));h('seekbackward',()=>jump(pos()-10));h('seekforward',()=>jump(pos()+10));

}

/* таймер вместо кадров анимации: работает и при выключенном экране */

setInterval(()=>{

  if(!buf)return;const t=pos(),d=buf.duration;

  /* A: xfLen вместо XF=5 и только при включённых переходах — иначе срабатывало за 5с до конца; при выключенных переходы делает onended */

  if(playing&&!busy&&!dragging&&!seeking&&!xfDone&&rep===0&&src&&many()&&transitionsOn&&d-t<=xfLen){xfDone=true;go(peekNext(),true,true,1)}

  if('mediaSession' in navigator&&navigator.mediaSession.setPositionState&&d>0){try{navigator.mediaSession.setPositionState({duration:d,position:Math.min(t,d),playbackRate:1})}catch(e){}}

},500);

if('serviceWorker' in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('sw.js').catch(()=>{});

/* ---------- обои и настройки ---------- */

const cfg=(()=>{try{return JSON.parse(store('v_cfg')||'{}')}catch(e){return{}}})();

const lowPower=(navigator.hardwareConcurrency||8)<=4||(navigator.deviceMemory||8)<=4,coarseDevice=matchMedia('(pointer:coarse)').matches,lowDevice=lowPower||coarseDevice;

let blurPx=cfg.blur??28,dimPc=cfg.dim??35,wall=store('v_wall')||null,autoPause=cfg.ap!==false,autoResume=cfg.ar!==false,eco=cfg.eco===undefined?lowDevice:cfg.eco,fx=cfg.fx===true,mtDark=cfg.mt==='dark';

/* новые настройки */

let transitionsOn=cfg.tr!==false,xfLen=cfg.xfv===2?(cfg.xfl??0.5):0.5,scratchOn=cfg.sc!==false,scratchSens=cfg.scs??1,accent=cfg.ac||'#e53935',normOn=cfg.no!==false,balanceL=cfg.bl??50,balanceR=cfg.br??50;

let favCover=cfg.fc??null,favWall=cfg.fw??null,allCover=cfg.acv??null,allWall=cfg.aw??null; /* совместимость со старыми записями v_cfg */

(async()=>{try{const [fc,fw,acv,aw]=await Promise.all(['fc','fw','acv','aw'].map(assetGet));if(fc)favCover=fc;if(fw)favWall=fw;if(acv)allCover=acv;if(aw)allWall=aw;applyCfg()}catch(e){}})(); /* картинки читаем из IndexedDB */

const WL=[$('wallA'),$('wallB')];let wallCur='',wi=0,wtok=0;

function paintWall(){

  const t=tracks[i],url=wall||(t&&(t.art||t.cover))||'';if(url===wallCur)return;wallCur=url;const tok=++wtok;

  if(!url){WL.forEach(l=>l.classList.remove('on'));return}

  const im=new Image();

  im.onload=()=>{if(tok!==wtok)return;const nx=1-wi;WL[nx].style.backgroundImage=`url("${url}")`;WL[nx].classList.add('on');WL[wi].classList.remove('on');wi=nx};

  im.src=url;

}

function applyCfg(){

  const r=document.documentElement.style;r.setProperty('--blur',blurPx+'px');r.setProperty('--dimv',dimPc/100);

  r.setProperty('--acc',accent);

  $('blur').value=blurPx;$('dimr').value=dimPc;$('blur').style.setProperty('--p',blurPx/40*100+'%');$('dimr').style.setProperty('--p',dimPc/85*100+'%');$('bv').textContent=blurPx;$('dv').textContent=dimPc+'%';

  $('wpd').textContent=wall?$t('wall.custom'):$t('wall.current_track');

  const t=tracks[i],pv2=wall||(t&&t.cover)||'';$('wpth').style.backgroundImage=pv2?`url("${pv2}")`:'';

  $('wpx').style.display=wall?'':'none';$('apause').checked=autoPause;$('ares').checked=autoResume;$('eco').checked=eco;$('fxs').checked=fx;$('mtdark').checked=mtDark;document.documentElement.dataset.mt=mtDark?'dark':'light';document.documentElement.dataset.perf=eco||lowDevice?'low':'full';document.body.classList.toggle('fx',fx);paintWall();

  /* новые настройки UI */

  $('trOn').checked=transitionsOn;$('trLen').value=xfLen;$('trLenLab').textContent=xfLen+'с';

  $('scOn').checked=scratchOn;$('scSens').value=scratchSens;$('scSensLab').textContent=scratchSens;

  $('noOn').checked=normOn;$('balL').value=balanceL;$('balR').value=balanceR;$('balLLab').textContent=balanceL;$('balRLab').textContent=balanceR;

  $('langSel').value=lang;

  /* фавы/все обложки и обои */

  $('fcp').style.backgroundImage=favCover?`url("${favCover}")`:'';$('fwp').style.backgroundImage=favWall?`url("${favWall}")`:'';

  $('acp').style.backgroundImage=allCover?`url("${allCover}")`:'';$('awp').style.backgroundImage=allWall?`url("${allWall}")`:'';

}

const saveCfg=()=>store('v_cfg',JSON.stringify({blur:blurPx,dim:dimPc,ap:autoPause,ar:autoResume,eco:eco,fx:fx,mt:mtDark?'dark':'light',tr:transitionsOn,xfv:2,xfl:xfLen,sc:scratchOn,scs:scratchSens,ac:accent,no:normOn,bl:balanceL,br:balanceR,lang:lang}) /* F: картинки ушли в IndexedDB (стор 'assets') */);

$('blur').oninput=e=>{blurPx=+e.target.value;applyCfg();saveCfg()};

$('dimr').oninput=e=>{dimPc=+e.target.value;applyCfg();saveCfg()};

$('apause').onchange=e=>{autoPause=e.target.checked;saveCfg()};$('ares').onchange=e=>{autoResume=e.target.checked;saveCfg()};

$('eco').onchange=e=>{eco=e.target.checked;applyCfg();saveCfg()};$('fxs').onchange=e=>{fx=e.target.checked;document.body.classList.toggle('fx',fx);saveCfg()};

$('mtdark').onchange=e=>{mtDark=e.target.checked;applyCfg();saveCfg()};

/* новые настройки: обработчики */

$('trOn').onchange=e=>{transitionsOn=e.target.checked;saveCfg();};

$('trLen').oninput=e=>{xfLen=+e.target.value;$('trLenLab').textContent=xfLen+'с';saveCfg();};

$('scOn').onchange=e=>{scratchOn=e.target.checked;saveCfg();};

$('scSens').oninput=e=>{scratchSens=+e.target.value;$('scSensLab').textContent=scratchSens;saveCfg();};

$('noOn').onchange=e=>{normOn=e.target.checked;saveCfg();};

$('balL').oninput=e=>{balanceL=+e.target.value;$('balLLab').textContent=balanceL;applyBalance();saveCfg()};

$('balR').oninput=e=>{balanceR=+e.target.value;$('balRLab').textContent=balanceR;applyBalance();saveCfg()};

$('langSel').onchange=e=>{lang=e.target.value;document.documentElement.lang=lang;applyCfg();saveCfg();updateLangUI();};

/* обложки и обои для Избранного / Всех треков */

async function favImg(inp,key){const f=inp.files[0];if(!f)return;try{const url=await shrink(f,600);if(key==='fc')favCover=url;else if(key==='fw')favWall=url;else if(key==='acv')allCover=url;else if(key==='aw')allWall=url;await assetSet(key,url);applyCfg();saveCfg()}catch(err){say($t('image.open_error'))}inp.value='';}

$('fcf').onchange=e=>favImg(e.target,'fc');$('fwf').onchange=e=>favImg(e.target,'fw');

$('acf').onchange=e=>favImg(e.target,'acv');$('awf').onchange=e=>favImg(e.target,'aw');

$('fcx').onclick=()=>{favCover=null;assetDel('fc');applyCfg();saveCfg();};

$('fwx').onclick=()=>{favWall=null;assetDel('fw');applyCfg();saveCfg();};

$('acx').onclick=()=>{allCover=null;assetDel('acv');applyCfg();saveCfg();};

$('awx').onclick=()=>{allWall=null;assetDel('aw');applyCfg();saveCfg();};

/* цвет акцента */

$('accf').oninput=e=>{accent=e.target.value;applyCfg();saveCfg();};

$('accx').onclick=()=>{accent='#e53935';$('accf').value=accent;applyCfg();saveCfg();};

function openSettings(){applyCfg();updateLangUI();$('settings').classList.add('on');$('settings').setAttribute('aria-hidden','false')}

function closeSettings(){$('settings').classList.remove('on');$('settings').setAttribute('aria-hidden','true')}

$('gear').onclick=openSettings;$('gear2').onclick=()=>switchTab(2);$('setback').onclick=closeSettings;

(()=>{let s=null;const st=$('settings');

  st.addEventListener('touchstart',e=>{s=e.target.closest('input,.eqs')?null:{x:e.touches[0].clientX,y:e.touches[0].clientY}},{passive:true});

  st.addEventListener('touchend',e=>{if(!s)return;const dx=e.changedTouches[0].clientX-s.x,dy=e.changedTouches[0].clientY-s.y;s=null;if(dx>100&&dx>Math.abs(dy)*1.6)closeSettings()},{passive:true});

})();

/* ---------- эквалайзер ---------- */

const EQ_F=[31,62,125,250,500,1000,2000,4000,8000,16000],EQ_L=['31','62','125','250','500','1k','2k','4k','8k','16k'];

const EQ_P={'Плоский':[0,0,0,0,0,0,0,0,0,0],'Бас':[6,5,4,2,0,0,0,0,0,0],'Бас и высокие':[5,4,2,0,-1,-1,0,2,4,5],'Вокал':[-2,-2,-1,1,3,4,3,1,0,-1],'Рок':[4,3,2,0,-1,-1,1,3,4,4],'Электроника':[5,4,1,0,-2,2,1,2,4,5],'Чёткость':[-2,-1,0,0,0,1,2,4,5,6]};

const eqCfg=(()=>{try{return JSON.parse(store('v_eq')||'{}')}catch(e){return{}}})();

let eqOn=eqCfg.on===true,eqG=(Array.isArray(eqCfg.g)&&eqCfg.g.length===10)?eqCfg.g.map(Number):EQ_P['Плоский'].slice(),eqF=null,eqPre=null,eqLast=null;

function buildEq(){

  eqPre=ctx.createGain();an.connect(eqPre);let prev=eqPre;

  eqF=EQ_F.map((f,k)=>{const n=ctx.createBiquadFilter();n.type=k===0?'lowshelf':k===EQ_F.length-1?'highshelf':'peaking';n.frequency.value=f;n.Q.value=1.1;prev.connect(n);prev=n;return n});

  prev.connect(spec);eqLast=prev;applyEq(true);

}

function applyEq(now){

  if(!eqF)return;const t=ctx.currentTime,tc=now?0.001:.03;

  eqF.forEach((f,k)=>f.gain.setTargetAtTime(eqOn?eqG[k]:0,t,tc));

  eqPre.gain.setTargetAtTime(eqOn?Math.pow(10,-Math.max(0,...eqG)/20):1,t,tc);   /* запас по громкости, чтобы подъём не искажал */

}

const saveEq=()=>store('v_eq',JSON.stringify({on:eqOn,g:eqG}));

function eqUI(){

  $('eqon').checked=eqOn;$('eqbands').classList.toggle('off',!eqOn);

  eqG.forEach((v,k)=>{const el=document.querySelector(`.eqs[data-k="${k}"]`);if(!el)return;

    el.style.setProperty('--p',(v+12)/24*100);el.style.setProperty('--fb',v>=0?50:50+v/24*100);el.style.setProperty('--fh',Math.abs(v)/24*100);

    el.setAttribute('aria-valuenow',v);$('eqv'+k).textContent=(v>0?'+':'')+v});

  document.querySelectorAll('.chip').forEach(c=>c.classList.toggle('on',eqOn&&EQ_P[c.dataset.p].every((x,k)=>x===eqG[k])));

}

function setBand(k,v){eqG[k]=cl(v,-12,12);eqOn=true;eqUI();applyEq();saveEq()}

function buildEqUI(){

  $('eqbands').innerHTML=EQ_L.map((l,k)=>`<div class="eqb"><span class="eqv" id="eqv${k}"></span><div class="eqs" data-k="${k}" role="slider" tabindex="0" aria-label="${l} Гц" aria-orientation="vertical" aria-valuemin="-12" aria-valuemax="12"><i></i><b></b></div><span>${l}</span></div>`).join('');

  $('eqchips').innerHTML=Object.keys(EQ_P).map(n=>`<button class="chip" data-p="${n}">${n}</button>`).join('');

  document.querySelectorAll('.eqs').forEach(el=>{

    const k=+el.dataset.k,fromY=e=>{const r=el.getBoundingClientRect();setBand(k,Math.round((cl((r.bottom-e.clientY)/r.height,0,1)*24-12)*2)/2)};

    el.addEventListener('pointerdown',e=>{el.setPointerCapture(e.pointerId);fromY(e)});

    el.addEventListener('pointermove',e=>{if(el.hasPointerCapture(e.pointerId))fromY(e)});

    el.addEventListener('dblclick',()=>setBand(k,0));

    el.addEventListener('keydown',e=>{const d=e.key==='ArrowUp'?.5:e.key==='ArrowDown'?-.5:0;if(d){setBand(k,eqG[k]+d);e.preventDefault()}});

  });

  $('eqchips').onclick=e=>{const b=e.target.closest('.chip');if(!b)return;eqG=EQ_P[b.dataset.p].slice();eqOn=true;eqUI();applyEq();saveEq()};

  $('eqon').onchange=e=>{eqOn=e.target.checked;eqUI();applyEq();saveEq()};

  $('eqreset').onclick=()=>{eqG=EQ_P['Плоский'].slice();eqUI();applyEq();saveEq()};

  eqUI();

}

/* ---------- ВП-микс: бесконечная перемешанная подборка ---------- */

const MX=[$('mixA'),$('mixB')];let mixCur=null,mxi=0,mtok=0;

function mixWrap(){

  if(!mixOn||order.length<2)return;

  if(order.indexOf(ctxT)===order.length-1)order=[ctxT,...shuf(tracks.filter(t=>t!==ctxT))];

}

async function startMix(){

  if(!tracks.length){say($t('mix.load_first'));return}

  if(mixOn&&tracks[i]){await toggle();return}

  mixOn=true;

  const start=tracks[Math.floor(Math.random()*tracks.length)];

  order=shuf(tracks,start);ctxT=start;

  const k=tracks.indexOf(start);

  if(k===i){if(!playing)await toggle()}else{init();await go(k,true,false)}

  paintMix();

}

function paintMix(){

  const t=tracks[i],url=t?(t.art||t.cover||''):'';

  $('mixsub').textContent=!tracks.length?$t('mix.load_for_wave'):mixOn&&playing?$t('mix.playing'):mixOn?$t('mix.paused'):$t('mix.wave');

  $('mixico').innerHTML=(mixOn&&playing)?IPA:IP;

  $('mixcov').classList.toggle('empty',!url);

  if(url===mixCur)return;mixCur=url;const tok=++mtok;

  if(!url){MX.forEach(l=>l.classList.remove('on'));return}

  const im=new Image();

  im.onload=()=>{if(tok!==mtok)return;const nx=1-mxi;MX[nx].style.backgroundImage=`url("${url}")`;MX[nx].classList.add('on');MX[mxi].classList.remove('on');mxi=nx};

  im.src=url;

}

(()=>{

  const el=$('mixcov');let s=null;

  el.addEventListener('pointerdown',e=>{s={x:e.clientX,y:e.clientY}});

  el.addEventListener('pointercancel',()=>{s=null});

  el.addEventListener('pointerup',e=>{

    if(!s)return;const dx=e.clientX-s.x,dy=e.clientY-s.y;s=null;if(e.target.closest('#mixplay'))return;

    if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.3){if(many())dx<0?go(peekNext(),undefined,false,1):go(prevI(),undefined,false,-1);return}

    if(Math.abs(dx)<12&&Math.abs(dy)<12)startMix();

  });

})();

$('mixplay').onclick=e=>{e.stopPropagation();startMix()};

function shrink(f,max){return new Promise((res,rej)=>{const im=new Image(),u=URL.createObjectURL(f);im.onload=()=>{const k=Math.min(1,max/Math.max(im.naturalWidth,im.naturalHeight)),c=document.createElement('canvas');c.width=Math.round(im.naturalWidth*k);c.height=Math.round(im.naturalHeight*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);res(c.toDataURL('image/jpeg',.82))};im.onerror=rej;im.src=u})}

$('wpf').onchange=async e=>{

  const f=e.target.files[0];if(!f)return;

  try{const url=await shrink(f,1600);wall=url;store('v_wall',url);if(store('v_wall')!==url)say($t('wall.save_warning'))}catch(err){say($t('wall.open_error'))}

  applyCfg();e.target.value='';

};

$('wpx').onclick=()=>{wall=null;try{localStorage.removeItem('v_wall')}catch(e){}applyCfg()};

 setVol(vol);repUI();buildEqUI();applyCfg();updateLangUI();show();sizeCv();renderLib();wakeDraw();restore();

