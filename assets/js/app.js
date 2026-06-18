/* ===================================================================
   Фронтенд «Путеводителя».
   Данные теперь приходят с сервера (api/places.php), а не из localStorage.
   =================================================================== */

const API = 'api/places.php';

/* ===================== РЕГИОНЫ И ЗОНЫ (статика) =====================
   Зоны (id) должны совпадать с ALLOWED_ZONES в api/config.php. */
const REGIONS = [
  {id:'belgorod', name:'Белгородская область', sub:'Белгород', color:'#C2462C', c:[50.5997,36.5983], zones:[]},
  {id:'bryansk', name:'Брянская область', sub:'Брянск', color:'#C2462C', c:[53.2434,34.3656], zones:[]},
  {id:'vladimir', name:'Владимирская область', sub:'Владимир', color:'#C2462C', c:[56.129,40.407], zones:[]},
  {id:'voronezh', name:'Воронежская область', sub:'Воронеж', color:'#C2462C', c:[51.6608,39.2003], zones:[]},
  {id:'ivanovo', name:'Ивановская область', sub:'Иваново', color:'#C2462C', c:[57.0,40.9739], zones:[]},
  {id:'kaluga', name:'Калужская область', sub:'Калуга', color:'#C2462C', c:[54.5293,36.2754], zones:[]},
  {id:'kostroma', name:'Костромская область', sub:'Кострома', color:'#C2462C', c:[57.7677,40.9264], zones:[]},
  {id:'kursk', name:'Курская область', sub:'Курск', color:'#C2462C', c:[51.7304,36.1926], zones:[]},
  {id:'lipetsk', name:'Липецкая область', sub:'Липецк', color:'#C2462C', c:[52.6031,39.5708], zones:[]},
  {id:'moscow_obl', name:'Московская область', sub:'Красногорск', color:'#C2462C', c:[55.5043,38.0353], zones:[]},
  {id:'oryol', name:'Орловская область', sub:'Орёл', color:'#C2462C', c:[52.9685,36.0692], zones:[]},
  {id:'ryazan', name:'Рязанская область', sub:'Рязань', color:'#C2462C', c:[54.6296,39.7367], zones:[]},
  {id:'smolensk', name:'Смоленская область', sub:'Смоленск', color:'#C2462C', c:[54.7826,32.0453], zones:[]},
  {id:'tambov', name:'Тамбовская область', sub:'Тамбов', color:'#C2462C', c:[52.7212,41.4523], zones:[]},
  {id:'tver', name:'Тверская область', sub:'Тверь', color:'#C2462C', c:[56.8587,35.9176], zones:[]},
  {id:'tula', name:'Тульская область', sub:'Тула', color:'#C2462C', c:[54.1931,37.6173], zones:[]},
  {id:'yaroslavl', name:'Ярославская область', sub:'Ярославль', color:'#C2462C', c:[57.6261,39.8845], zones:[]},
  {id:'moscow', name:'Москва', sub:'Город федерального значения', color:'#C2462C', c:[55.7558,37.6173], zones:[]},
  {id:'kareliya', name:'Республика Карелия', sub:'Петрозаводск', color:'#2E6E7E', c:[61.7849,34.3469], zones:[]},
  {id:'komi', name:'Республика Коми', sub:'Сыктывкар', color:'#2E6E7E', c:[61.6688,50.8364], zones:[]},
  {id:'arkhangelsk', name:'Архангельская область', sub:'Архангельск', color:'#2E6E7E', c:[64.5393,40.5169], zones:[]},
  {id:'vologda', name:'Вологодская область', sub:'Вологда', color:'#2E6E7E', c:[59.2181,39.8886], zones:[]},
  {id:'kaliningrad', name:'Калининградская область', sub:'Калининград', color:'#2E6E7E', c:[54.7104,20.4522], zones:[]},
  {id:'leningrad_obl', name:'Ленинградская область', sub:'Гатчина', color:'#2E6E7E', c:[59.5763,30.1283], zones:[]},
  {id:'murmansk', name:'Мурманская область', sub:'Мурманск', color:'#2E6E7E', c:[68.9585,33.0827], zones:[]},
  {id:'novgorod', name:'Новгородская область', sub:'Великий Новгород', color:'#2E6E7E', c:[58.5215,31.2755], zones:[]},
  {id:'pskov', name:'Псковская область', sub:'Псков', color:'#2E6E7E', c:[57.8194,28.3318], zones:[]},
  {id:'nenets', name:'Ненецкий автономный округ', sub:'Нарьян-Мар', color:'#2E6E7E', c:[67.638,53.0069], zones:[]},
  {id:'spb', name:'Санкт-Петербург', sub:'Город федерального значения', color:'#2E6E7E', c:[59.9311,30.3609], zones:[]},
  {id:'adygeya', name:'Республика Адыгея', sub:'Майкоп', color:'#B06A3B', c:[44.6098,40.1006], zones:[]},
  {id:'kalmykiya', name:'Республика Калмыкия', sub:'Элиста', color:'#B06A3B', c:[46.3084,44.2558], zones:[]},
  {id:'krasnodar', name:'Краснодарский край', sub:'Море, горы и виноградники юга', color:'#B06A3B', c:[45.0355,38.9753], zones:[{id:'chernomore',name:'Черноморье'},{id:'predgorye',name:'Горы и предгорья'},{id:'ravnina',name:'Равнина и Кубань'},{id:'priazovye',name:'Приазовье'}]},
  {id:'astrakhan', name:'Астраханская область', sub:'Астрахань', color:'#B06A3B', c:[46.3479,48.0336], zones:[]},
  {id:'volgograd', name:'Волгоградская область', sub:'Волгоград', color:'#B06A3B', c:[48.708,44.5133], zones:[]},
  {id:'rostov', name:'Ростовская область', sub:'Тихий Дон, казаки и Азовское море', color:'#B06A3B', c:[47.2225,39.7188], zones:[{id:'rostov_gorod',name:'Ростов-на-Дону'},{id:'priazovye',name:'Приазовье'},{id:'sever',name:'Север · Придонье'},{id:'vostok',name:'Восток'}]},
  {id:'dagestan', name:'Республика Дагестан', sub:'Махачкала', color:'#3F7D5A', c:[42.9849,47.5047], zones:[]},
  {id:'ingushetiya', name:'Республика Ингушетия', sub:'Магас', color:'#3F7D5A', c:[43.1683,44.8133], zones:[]},
  {id:'kbr', name:'Кабардино-Балкарская Республика', sub:'Нальчик', color:'#3F7D5A', c:[43.4806,43.607], zones:[]},
  {id:'kchr', name:'Карачаево-Черкесская Республика', sub:'Черкесск', color:'#3F7D5A', c:[44.227,42.0466], zones:[]},
  {id:'osetiya', name:'Республика Северная Осетия — Алания', sub:'Владикавказ', color:'#3F7D5A', c:[43.0241,44.681], zones:[]},
  {id:'chechnya', name:'Чеченская Республика', sub:'Грозный', color:'#3F7D5A', c:[43.3179,45.6948], zones:[]},
  {id:'stavropol', name:'Ставропольский край', sub:'Кавминводы, курорты и степь', color:'#3F7D5A', c:[45.0428,41.9734], zones:[{id:'yugozapad',name:'Юго-запад · Кавминводы'},{id:'tsentr',name:'Центр'},{id:'yug',name:'Юг'},{id:'vostok',name:'Восток'}]},
  {id:'bashkortostan', name:'Республика Башкортостан', sub:'Уфа', color:'#9A6A3C', c:[54.7388,55.9721], zones:[]},
  {id:'mariyel', name:'Республика Марий Эл', sub:'Йошкар-Ола', color:'#9A6A3C', c:[56.6344,47.899], zones:[]},
  {id:'mordoviya', name:'Республика Мордовия', sub:'Саранск', color:'#9A6A3C', c:[54.1838,45.1749], zones:[]},
  {id:'tatarstan', name:'Республика Татарстан', sub:'Кремли, мечети и волжские острова', color:'#9A6A3C', c:[55.7963,49.1088], zones:[{id:'kazan',name:'Казань и окрестности'},{id:'ostrova',name:'Волжские острова'},{id:'zakamye',name:'Закамье и юг'}]},
  {id:'udmurtiya', name:'Удмуртская Республика', sub:'Ижевск', color:'#9A6A3C', c:[56.8526,53.2045], zones:[]},
  {id:'chuvashiya', name:'Чувашская Республика', sub:'Чебоксары', color:'#9A6A3C', c:[56.1322,47.2519], zones:[]},
  {id:'perm', name:'Пермский край', sub:'Пермь', color:'#9A6A3C', c:[58.0105,56.2502], zones:[]},
  {id:'kirov', name:'Кировская область', sub:'Киров', color:'#9A6A3C', c:[58.6036,49.668], zones:[]},
  {id:'nizhny', name:'Нижегородская область', sub:'Слияние Оки и Волги, ремёсла', color:'#9A6A3C', c:[56.2965,43.9361], zones:[{id:'nn_gorod',name:'Нижний Новгород'},{id:'sever',name:'Север · Поволжье'},{id:'yug',name:'Юг · Дивеево'}]},
  {id:'orenburg', name:'Оренбургская область', sub:'Оренбург', color:'#9A6A3C', c:[51.7682,55.0969], zones:[]},
  {id:'penza', name:'Пензенская область', sub:'Пенза', color:'#9A6A3C', c:[53.1959,45.0183], zones:[]},
  {id:'samara', name:'Самарская область', sub:'Самара', color:'#9A6A3C', c:[53.1959,50.1002], zones:[]},
  {id:'saratov', name:'Саратовская область', sub:'Саратов', color:'#9A6A3C', c:[51.5331,46.0342], zones:[]},
  {id:'ulyanovsk', name:'Ульяновская область', sub:'Ульяновск', color:'#9A6A3C', c:[54.3142,48.4031], zones:[]},
  {id:'kurgan', name:'Курганская область', sub:'Курган', color:'#5B6B7A', c:[55.45,65.3333], zones:[]},
  {id:'sverdlovsk', name:'Свердловская область', sub:'Столица Урала, заводы и скалы', color:'#5B6B7A', c:[56.8389,60.6057], zones:[{id:'ekb',name:'Екатеринбург'},{id:'sever',name:'Север'},{id:'zapad',name:'Запад · природа'}]},
  {id:'tyumen', name:'Тюменская область', sub:'Тюмень', color:'#5B6B7A', c:[57.153,65.5343], zones:[]},
  {id:'chelyabinsk', name:'Челябинская область', sub:'Озёра и хребты Южного Урала', color:'#5B6B7A', c:[55.1644,61.4368], zones:[{id:'gornozavod',name:'Горнозаводская зона'},{id:'ozyora',name:'Озёрный край'},{id:'step',name:'Южная степь'},{id:'gorod',name:'Челябинск'}]},
  {id:'hmao', name:'Ханты-Мансийский АО — Югра', sub:'Ханты-Мансийск', color:'#5B6B7A', c:[61.0042,69.0019], zones:[]},
  {id:'yanao', name:'Ямало-Ненецкий автономный округ', sub:'Салехард', color:'#5B6B7A', c:[66.5299,66.6014], zones:[]},
  {id:'altay_resp', name:'Республика Алтай', sub:'Горно-Алтайск', color:'#6B7A3F', c:[51.9581,85.9603], zones:[]},
  {id:'tyva', name:'Республика Тыва', sub:'Кызыл', color:'#6B7A3F', c:[51.7191,94.4378], zones:[]},
  {id:'khakasiya', name:'Республика Хакасия', sub:'Абакан', color:'#6B7A3F', c:[53.7223,91.4437], zones:[]},
  {id:'altay_kray', name:'Алтайский край', sub:'Барнаул', color:'#6B7A3F', c:[53.3548,83.7698], zones:[]},
  {id:'krasnoyarsk', name:'Красноярский край', sub:'Красноярск', color:'#6B7A3F', c:[56.0153,92.8932], zones:[]},
  {id:'irkutsk', name:'Иркутская область', sub:'Иркутск', color:'#6B7A3F', c:[52.287,104.305], zones:[]},
  {id:'kemerovo', name:'Кемеровская область — Кузбасс', sub:'Кемерово', color:'#6B7A3F', c:[55.3547,86.0873], zones:[]},
  {id:'novosibirsk', name:'Новосибирская область', sub:'Новосибирск', color:'#6B7A3F', c:[55.0084,82.9357], zones:[]},
  {id:'omsk', name:'Омская область', sub:'Омск', color:'#6B7A3F', c:[54.9885,73.3242], zones:[]},
  {id:'tomsk', name:'Томская область', sub:'Томск', color:'#6B7A3F', c:[56.4847,84.9482], zones:[]},
  {id:'buryatiya', name:'Республика Бурятия', sub:'Улан-Удэ', color:'#7A5AA0', c:[51.8335,107.5841], zones:[]},
  {id:'yakutiya', name:'Республика Саха (Якутия)', sub:'Якутск', color:'#7A5AA0', c:[62.0281,129.7326], zones:[]},
  {id:'zabaykalye', name:'Забайкальский край', sub:'Чита', color:'#7A5AA0', c:[52.034,113.4994], zones:[]},
  {id:'kamchatka', name:'Камчатский край', sub:'Петропавловск-Камчатский', color:'#7A5AA0', c:[53.037,158.6559], zones:[]},
  {id:'primorye', name:'Приморский край', sub:'Владивосток', color:'#7A5AA0', c:[43.1155,131.8855], zones:[]},
  {id:'khabarovsk', name:'Хабаровский край', sub:'Хабаровск', color:'#7A5AA0', c:[48.4827,135.0838], zones:[]},
  {id:'amur', name:'Амурская область', sub:'Благовещенск', color:'#7A5AA0', c:[50.2907,127.5272], zones:[]},
  {id:'magadan', name:'Магаданская область', sub:'Магадан', color:'#7A5AA0', c:[59.5682,150.8085], zones:[]},
  {id:'sakhalin', name:'Сахалинская область', sub:'Южно-Сахалинск', color:'#7A5AA0', c:[46.9591,142.738], zones:[]},
  {id:'eao', name:'Еврейская автономная область', sub:'Биробиджан', color:'#7A5AA0', c:[48.4808,132.0093], zones:[]},
  {id:'chukotka', name:'Чукотский автономный округ', sub:'Анадырь', color:'#7A5AA0', c:[64.7337,177.4969], zones:[]},
];

function regionById(id){ return REGIONS.find(r=>r.id===id); }
function zoneName(regionId, zoneId){
  const r = regionById(regionId); if(!r||!zoneId) return '';
  const z = (r.zones||[]).find(z=>z.id===zoneId); return z ? z.name : '';
}

/* ===================== МАКРОРЕГИОНЫ (части России) =====================
   «Юг» → все южные регионы и т.д. Должно совпадать с MACRO_REGIONS
   в api/config.php. */
const MACROS = [
  {id:'cfo', name:'Центральный', sub:'Сердце России: Москва и древние города', color:'#C2462C', regions:['belgorod','bryansk','vladimir','voronezh','ivanovo','kaluga','kostroma','kursk','lipetsk','moscow_obl','oryol','ryazan','smolensk','tambov','tver','tula','yaroslavl','moscow']},
  {id:'szfo', name:'Северо-Западный', sub:'Балтика, Север и Карелия', color:'#2E6E7E', regions:['kareliya','komi','arkhangelsk','vologda','kaliningrad','leningrad_obl','murmansk','novgorod','pskov','nenets','spb']},
  {id:'yufo', name:'Южный', sub:'Море, Дон и волжские степи', color:'#B06A3B', regions:['adygeya','kalmykiya','krasnodar','astrakhan','volgograd','rostov']},
  {id:'skfo', name:'Северо-Кавказский', sub:'Горы Кавказа и минеральные воды', color:'#3F7D5A', regions:['dagestan','ingushetiya','kbr','kchr','osetiya','chechnya','stavropol']},
  {id:'pfo', name:'Приволжский', sub:'Волга, Урал-предгорья, кремли и ремёсла', color:'#9A6A3C', regions:['bashkortostan','mariyel','mordoviya','tatarstan','udmurtiya','chuvashiya','perm','kirov','nizhny','orenburg','penza','samara','saratov','ulyanovsk']},
  {id:'urfo', name:'Уральский', sub:'Хребты, заводы и нефтяной Север', color:'#5B6B7A', regions:['kurgan','sverdlovsk','tyumen','chelyabinsk','hmao','yanao']},
  {id:'sfo', name:'Сибирский', sub:'Алтай, Енисей и сибирские реки', color:'#6B7A3F', regions:['altay_resp','tyva','khakasiya','altay_kray','krasnoyarsk','irkutsk','kemerovo','novosibirsk','omsk','tomsk']},
  {id:'dfo', name:'Дальневосточный', sub:'Океан, тайга, вулканы и Якутия', color:'#7A5AA0', regions:['buryatiya','yakutiya','zabaykalye','kamchatka','primorye','khabarovsk','amur','magadan','sakhalin','eao','chukotka']},
];
function macroById(id){ return MACROS.find(m=>m.id===id); }
function regionsOfMacro(id){ const m=macroById(id); return m ? m.regions.map(regionById).filter(Boolean) : []; }
function placesOfMacro(id){ const m=macroById(id); if(!m) return []; return PLACES.filter(p=>m.regions.includes(p.region)); }
function macroOfRegionId(regionId){ const m=MACROS.find(m=>m.regions.includes(regionId)); return m?m.id:null; }
// Бар «соседних» регионов того же округа — для навигации со страницы региона.
function regionSiblingsBar(regionId){
  const mId = macroOfRegionId(regionId);
  const sib = regionsOfMacro(mId);
  if(sib.length<2) return '';
  return `<nav class="selector zone-bar" aria-label="Регионы округа">
    <span class="lbl">Регион округа</span>
    ${sib.map(r=>`<a href="#/region/${r.id}" class="${r.id===regionId?'active':''}">${escapeHtml(r.name)}</a>`).join('')}
  </nav>`;
}

/* ===================== ДАННЫЕ С СЕРВЕРА ===================== */
let PLACES = [];                       // кэш всех мест, заполняется loadPlaces()
let ME = null;                         // текущий пользователь {id,username,isAdmin} или null

async function loadPlaces(){
  const res = await fetch(API, {cache:'no-store', credentials:'same-origin'});
  if(!res.ok) throw new Error('Сервер вернул ошибку при загрузке мест.');
  PLACES = await res.json();
}
async function loadMe(){
  try{
    const res = await fetch('api/auth.php', {cache:'no-store', credentials:'same-origin'});
    const data = await res.json();
    ME = data.user || null;
  }catch(e){ ME = null; }
  renderAuthBox();
}
function isAdmin(){ return !!(ME && ME.isAdmin); }
function ownsPlace(p){ return !!(ME && p && (p.userId === ME.id)); }
function canDelete(p){ return isAdmin() || (isUser(p) && ownsPlace(p)); }
function canEdit(p){ return isAdmin() || (isUser(p) && ownsPlace(p)); }
function allPlaces(){ return PLACES; }
function placesOf(region){ return PLACES.filter(p=>p.region===region); }
function findPlace(id){ return PLACES.find(p=>p.id===id); }
function isUser(p){ return !!p.isUser || String(p.id).startsWith('u-'); }

/* ===================== ФОТО ===================== */
const CAT_EMOJI = {'Парк':'🌳','Горы':'⛰️','Природа':'🌊','Озеро':'🏞️','История':'🏛️',
  'Архитектура':'🕌','Город':'🏙️','Религия':'⛪','Музей':'🖼️','Развлечения':'🎡'};
const CAT_TAG = {'Парк':'park','Горы':'mountains','Природа':'nature','Озеро':'lake','История':'history',
  'Архитектура':'architecture','Город':'city','Религия':'church','Музей':'museum','Развлечения':'park'};
function emojiFor(cat){ return CAT_EMOJI[cat] || '📍'; }
function hashHue(str){ let h=0; for(let i=0;i<str.length;i++) h=(h*31+str.charCodeAt(i))%360; return h; }
function seedInt(str){ let h=0; for(let i=0;i<str.length;i++) h=(h*131+str.charCodeAt(i))>>>0; return h%100000; }
function flickr(tags,lock){ return 'https://loremflickr.com/1200/800/'+tags+'?lock='+lock; }
// Стабильный запасной источник: всегда отдаёт картинку, привязанную к seed.
function picsum(seed){ return 'https://picsum.photos/seed/'+seed+'/1200/800'; }

function imgListFor(p, idx){
  idx = idx||0;
  const list = [];
  const ex = (p.img||[]).filter(Boolean);
  if(ex.length){ list.push(ex[idx % ex.length]); }
  const tags = p.tags || (CAT_TAG[p.cat] ? CAT_TAG[p.cat]+',russia' : 'russia,travel');
  const seed = seedInt(p.id);
  list.push(flickr(tags, seed + idx));
  if(p.tags2) list.push(flickr(p.tags2, seed + 53 + idx));
  // Надёжный финальный фолбэк, если loremflickr недоступен — чтобы вместо
  // пустой заглушки всё равно показалась фотография.
  list.push(picsum('pv-' + p.id + '-' + idx));
  return list;
}

function makePhoto(place, label, idx){
  const wrap = document.createElement('div');
  wrap.className = 'ph';
  const hue = hashHue(place.name);
  wrap.style.background = `linear-gradient(135deg, hsl(${hue} 42% 38%), hsl(${(hue+38)%360} 48% 26%))`;
  const fb = document.createElement('div');
  fb.className = 'ph-fallback';
  fb.innerHTML = `<span class="emoji">${emojiFor(place.cat)}</span>` +
                 (label!==false ? `<span class="nm">${escapeHtml(place.name)}</span>` : '');
  wrap.appendChild(fb);
  const urls = imgListFor(place, idx);
  const img = document.createElement('img');
  let i = 0;
  const tryNext = ()=>{ if(i>=urls.length) return; img.src = urls[i++]; };
  img.onload = ()=>img.classList.add('on');
  img.onerror = ()=>{ if(i<urls.length) tryNext(); };
  wrap.appendChild(img);
  tryNext();
  return wrap;
}
function escapeHtml(s){ return String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }

/* ===================== ИКОНКИ ===================== */
const ICO_ARROW = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
const ICO_BACK  = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M11 18l-6-6 6-6"/></svg>';
const ICO_PIN   = '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C8.1 2 5 5.1 5 9c0 5.2 7 13 7 13s7-7.8 7-13c0-3.9-3.1-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/></svg>';

function pinIcon(){
  return L.divIcon({className:'',
    html:`<div style="transform:translate(-50%,-100%);filter:drop-shadow(0 4px 6px rgba(0,0,0,.35))">
      <svg width="38" height="50" viewBox="0 0 38 50" xmlns="http://www.w3.org/2000/svg">
      <path d="M19 0C8.5 0 0 8.5 0 19c0 13.5 19 31 19 31s19-17.5 19-31C38 8.5 29.5 0 19 0z" fill="#E0573A"/>
      <circle cx="19" cy="19" r="7.5" fill="#fff"/></svg></div>`,
    iconSize:[0,0], iconAnchor:[0,0]});
}

/* ===================== РОУТЕР ===================== */
const app = document.getElementById('app');
let activeMaps = [];
let bgTimer = null;
function clearMaps(){ activeMaps.forEach(m=>{try{m.remove()}catch(e){}}); activeMaps=[]; }
function clearBg(){ if(bgTimer){ clearInterval(bgTimer); bgTimer=null; } }

function router(){
  clearMaps(); clearBg();
  const hash = location.hash || '#/';
  const parts = hash.replace(/^#\//,'').split('/').filter(Boolean);
  window.scrollTo(0,0);
  if(parts[0]==='region'  && parts[1]) return renderRegion(parts[1]);
  if(parts[0]==='place'   && parts[1]) return renderPlace(parts[1]);
  if(parts[0]==='macro'   && parts[1]) return renderMacro(parts[1]);
  if(parts[0]==='account')             return renderAccount();
  if(parts[0]==='admin')               return renderAdmin();
  return renderHome();
}

/* Панель частей России (макрорегионы): «Юг» → все южные регионы. */
function macroBar(activeMacro){
  const link = (href, label, on) => `<a href="${href}" class="${on?'active':''}">${label}</a>`;
  return `<nav class="selector macro-bar" aria-label="Части России">
    <span class="lbl">Часть России</span>
    ${link('#/', 'Все', !activeMacro)}
    ${MACROS.map(m=>link('#/macro/'+m.id, m.name, activeMacro===m.id)).join('')}
  </nav>`;
}

function selectorBar(activeId){
  return `<nav class="selector" aria-label="Выбор региона">
    <span class="lbl">Регион</span>
    <a href="#/" class="${!activeId?'active':''}">Все</a>
    ${REGIONS.map(r=>`<a href="#/region/${r.id}" class="${activeId===r.id?'active':''}">${r.name}</a>`).join('')}
  </nav>`;
}

/* ---------- Главная ---------- */
const BG_TAGS = ['kazan,kremlin','sochi,mountains','ural,lake','russia,church','sochi,sea','tatarstan,mosque'];

function renderHome(){
  const total = allPlaces().length;
  app.innerHTML = `
  <section class="hero">
    <div class="hero-bg" id="heroBg"></div>
    <div class="hero-scrim"></div>
    <div class="wrap">
      <span class="eyebrow">Туризм и гостеприимство · ${REGIONS.length} ${plural(REGIONS.length,'регион','региона','регионов')}</span>
      <h1>Поезжайте туда, где вас <em>ждут</em></h1>
      <p class="lede">Маршруты, достопримечательности и природные места регионов России. Выберите регион — и собирайте своё путешествие. Не нашли любимое место? Добавьте его сами.</p>
      <div class="hero-cta">
        <a class="btn coral" href="#/account">${ME ? '👤 Личный кабинет' : '👤 Войти / Регистрация'}</a>
        ${isAdmin() ? '<a class="btn ghost" href="#/admin">⚙️ Админ-панель</a>' : ''}
      </div>
      <div class="hero-stat">
        <div><div class="n">${REGIONS.length}</div><div class="t">${plural(REGIONS.length,'регион','региона','регионов')}</div></div>
        <div><div class="n">${total}</div><div class="t">мест на карте</div></div>
        <div><div class="n">∞</div><div class="t">можно добавить</div></div>
      </div>
      <div class="hero-selector">${macroBar(null)}</div>
    </div>
    <span class="hero-credit">фото: loremflickr.com</span>
  </section>

  <section class="section">
    <div class="wrap">
      <div class="section-head"><div><span class="eyebrow">Части России</span><h2>Выберите направление</h2></div></div>
      <div class="macro-grid" id="macroGrid"></div>
    </div>
  </section>

  <section class="section">
    <div class="wrap">
      <div class="section-head"><div><span class="eyebrow">Куда поехать</span><h2>Выберите регион</h2></div></div>
      <div class="region-grid" id="regionGrid"></div>
    </div>
  </section>`;

  initHeroSlideshow();

  const macroGrid = document.getElementById('macroGrid');
  MACROS.forEach(m=>{
    const cnt = placesOfMacro(m.id).length;
    const a = document.createElement('a');
    a.className = 'macro-card';
    a.href = `#/macro/${m.id}`;
    a.style.setProperty('--mc', m.color);
    a.innerHTML = `<span class="mc-name">${m.name}</span>
      <span class="mc-sub">${m.sub}</span>
      <span class="mc-meta">${ICO_PIN} ${m.regions.length} ${plural(m.regions.length,'регион','региона','регионов')} · ${cnt} ${plural(cnt,'место','места','мест')}</span>
      <span class="arrow">Открыть ${ICO_ARROW}</span>`;
    macroGrid.appendChild(a);
  });

  const grid = document.getElementById('regionGrid');
  REGIONS.forEach(r=>{
    const ps = placesOf(r.id);
    const cover = ps[0] || {name:r.name, cat:'Природа', tags:'russia,landscape', id:r.id};
    const card = document.createElement('a');
    card.className = 'region-card';
    card.href = `#/region/${r.id}`;
    card.appendChild(makePhoto(cover, false, 0));
    const meta = document.createElement('div');
    meta.className = 'meta';
    meta.innerHTML = `
      <p class="reg-name">${r.name}</p>
      <p class="reg-sub">${ICO_PIN} ${ps.length} ${plural(ps.length,'место','места','мест')} · ${r.sub}</p>
      <span class="arrow">Смотреть места ${ICO_ARROW}</span>`;
    card.appendChild(meta);
    grid.appendChild(card);
  });
}

function initHeroSlideshow(){
  const host = document.getElementById('heroBg');
  if(!host) return;
  const slides = BG_TAGS.map((t,i)=>{
    const d = document.createElement('div');
    d.className = 'bg-slide';
    d.style.backgroundImage = `url("${flickr(t, 700+i)}")`;
    if(i===0) d.classList.add('on');
    host.appendChild(d);
    return d;
  });
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(reduce || slides.length<2) return;
  let cur = 0;
  bgTimer = setInterval(()=>{
    slides[cur].classList.remove('on');
    cur = (cur+1) % slides.length;
    slides[cur].classList.add('on');
  }, 5000);
}

/* ---------- Регион ---------- */
function zoneBar(region, activeZone){
  const zones = region.zones || [];
  if(!zones.length) return '';
  const link = (z, name) => `<a href="#" data-zone="${z}" class="${activeZone===z?'active':''}">${escapeHtml(name)}</a>`;
  return `<nav class="selector zone-bar" aria-label="Зоны региона">
    <span class="lbl">Зона</span>
    ${link('all','Все')}
    ${zones.map(z=>link(z.id, z.name)).join('')}
  </nav>`;
}

function placeCardEl(p, opts){
  opts = opts || {};
  const card = document.createElement('a');
  card.className = 'place-card';
  card.href = `#/place/${p.id}`;
  const photo = makePhoto(p, false, 0);
  photo.insertAdjacentHTML('beforeend', `<span class="tag badge-cat">${escapeHtml(p.cat)}</span>`);
  if(isUser(p)) photo.insertAdjacentHTML('beforeend', `<span class="userflag">Моё</span>`);
  card.appendChild(photo);
  const zn = zoneName(p.region, p.zone);
  const reg = opts.showRegion ? (regionById(p.region)||{}).name : '';
  const place = reg || (zn || 'на карте');
  const body = document.createElement('div');
  body.className = 'body';
  body.innerHTML = `<h3>${escapeHtml(p.name)}</h3>
    <p>${escapeHtml(p.short || (p.long||'').split('\n')[0])}</p>
    <div class="row"><span style="color:var(--ink-soft);font-size:.86rem">${ICO_PIN} ${escapeHtml(place)}</span>
    <span class="arrow" style="color:var(--coral-dark);font-weight:600;display:inline-flex;gap:6px;align-items:center">Открыть ${ICO_ARROW}</span></div>`;
  card.appendChild(body);
  return card;
}

function renderRegion(regionId){
  const region = REGIONS.find(r=>r.id===regionId);
  if(!region){ location.hash='#/'; return; }
  const ps = placesOf(regionId);
  app.innerHTML = `
  <section class="section">
    <div class="wrap">
      <a class="backlink" href="#/">${ICO_BACK} Все регионы</a>
      <div class="section-head">
        <div><span class="eyebrow">Регион · ${ps.length} ${plural(ps.length,'место','места','мест')}</span><h2>${region.name}</h2></div>
        <button class="btn coral sm" onclick="openModal('${regionId}')">+ Добавить место</button>
      </div>
      <div style="margin-bottom:14px">${macroBar(macroOfRegionId(regionId))}${regionSiblingsBar(regionId)}</div>
      <div id="zoneBarHost" style="margin-bottom:28px">${zoneBar(region,'all')}</div>
      <div class="place-grid" id="placeGrid"></div>
    </div>
  </section>`;

  let activeZone = 'all';
  const grid = document.getElementById('placeGrid');

  function paint(){
    const list = activeZone==='all' ? ps : ps.filter(p=>p.zone===activeZone);
    grid.innerHTML = '';
    if(!ps.length){
      grid.innerHTML = `<div class="empty" style="grid-column:1/-1"><div class="emoji">🧭</div>
        <p>Здесь пока нет мест. Станьте первым — добавьте достопримечательность этого региона.</p>
        <button class="btn coral" onclick="openModal('${regionId}')">+ Добавить место</button></div>`;
      return;
    }
    if(!list.length){
      grid.innerHTML = `<div class="empty" style="grid-column:1/-1"><div class="emoji">🧭</div>
        <p>В этой зоне пока нет мест. Добавьте первое — выберите зону «${escapeHtml(zoneName(regionId,activeZone))}» при создании.</p>
        <button class="btn coral" onclick="openModal('${regionId}')">+ Добавить место</button></div>`;
      return;
    }
    list.forEach(p=>grid.appendChild(placeCardEl(p)));
  }

  const host = document.getElementById('zoneBarHost');
  host.addEventListener('click', e=>{
    const a = e.target.closest('a[data-zone]');
    if(!a) return;
    e.preventDefault();
    activeZone = a.dataset.zone;
    host.querySelectorAll('a[data-zone]').forEach(x=>x.classList.toggle('active', x===a));
    paint();
  });

  paint();
}

/* ---------- Макрорегион (часть России) ---------- */
function renderMacro(macroId){
  const macro = macroById(macroId);
  if(!macro){ location.hash='#/'; return; }
  const regions = regionsOfMacro(macroId);
  const ps = placesOfMacro(macroId);

  const regionLinks = [`<a href="#" data-reg="all" class="active">Все регионы</a>`]
    .concat(regions.map(r=>`<a href="#" data-reg="${r.id}">${escapeHtml(r.name)}</a>`)).join('');

  app.innerHTML = `
  <section class="section">
    <div class="wrap">
      <a class="backlink" href="#/">${ICO_BACK} На главную</a>
      <div class="section-head">
        <div><span class="eyebrow">Часть России · ${ps.length} ${plural(ps.length,'место','места','мест')}</span><h2>${macro.name}</h2></div>
      </div>
      <div style="margin-bottom:14px">${macroBar(macroId)}</div>
      <nav class="selector zone-bar" id="macroRegBar" aria-label="Регионы части России">
        <span class="lbl">Регион</span>${regionLinks}
      </nav>
      <div class="region-strip">${regions.map(r=>`<a class="chip-region" href="#/region/${r.id}">${escapeHtml(r.name)} ${ICO_ARROW}</a>`).join('')}</div>
      <div class="place-grid" id="placeGrid" style="margin-top:22px"></div>
    </div>
  </section>`;

  let activeReg = 'all';
  const grid = document.getElementById('placeGrid');
  function paint(){
    const list = activeReg==='all' ? ps : ps.filter(p=>p.region===activeReg);
    grid.innerHTML = '';
    if(!list.length){
      grid.innerHTML = `<div class="empty" style="grid-column:1/-1"><div class="emoji">🧭</div>
        <p>Здесь пока нет мест.</p></div>`;
      return;
    }
    list.forEach(p=>grid.appendChild(placeCardEl(p, {showRegion:true})));
  }
  const bar = document.getElementById('macroRegBar');
  bar.addEventListener('click', e=>{
    const a = e.target.closest('a[data-reg]'); if(!a) return;
    e.preventDefault();
    activeReg = a.dataset.reg;
    bar.querySelectorAll('a[data-reg]').forEach(x=>x.classList.toggle('active', x===a));
    paint();
  });
  paint();
}

/* ---------- Личный кабинет ---------- */
function renderAccount(){
  if(!ME){ return renderAuthPage(); }
  const mine = PLACES.filter(p=>ownsPlace(p));
  app.innerHTML = `
  <section class="section">
    <div class="wrap" style="max-width:920px">
      <a class="backlink" href="#/">${ICO_BACK} На главную</a>
      <div class="account-head">
        <div class="avatar">${escapeHtml(ME.username.slice(0,1).toUpperCase())}</div>
        <div>
          <h2 style="margin:0">${escapeHtml(ME.username)}</h2>
          <div class="acc-badges">
            ${ME.isAdmin?'<span class="pill admin">Администратор</span>':'<span class="pill">Пользователь</span>'}
          </div>
        </div>
        <div class="spacer"></div>
        <div class="acc-actions">
          ${ME.isAdmin?'<a class="btn ghost sm" href="#/admin">⚙️ Админ-панель</a>':''}
          <button class="btn ghost sm" id="logoutBtn">Выйти</button>
        </div>
      </div>

      <div class="section-head" style="margin-top:30px">
        <div><span class="eyebrow">Мои места · ${mine.length}</span><h2 style="font-size:1.5rem">Добавленные мной</h2></div>
        <button class="btn coral sm" id="accAdd">+ Добавить место</button>
      </div>
      <div class="place-grid" id="myGrid"></div>
    </div>
  </section>`;

  document.getElementById('logoutBtn').onclick = doLogout;
  document.getElementById('accAdd').onclick = ()=>openModal(REGIONS[0].id);

  const grid = document.getElementById('myGrid');
  if(!mine.length){
    grid.innerHTML = `<div class="empty" style="grid-column:1/-1"><div class="emoji">📍</div>
      <p>Вы пока не добавили ни одного места. Нажмите «Добавить место» — оно появится здесь и на карте.</p>
      <button class="btn coral" onclick="openModal('${REGIONS[0].id}')">+ Добавить место</button></div>`;
    return;
  }
  mine.forEach(p=>{
    const card = placeCardEl(p, {showRegion:true});
    card.insertAdjacentHTML('beforeend',
      `<div class="card-tools">
        <button class="card-tool" title="Редактировать" onclick="event.preventDefault();event.stopPropagation();openEditModal('${p.id}')">✏️</button>
        <button class="card-tool del" title="Удалить" onclick="event.preventDefault();event.stopPropagation();deletePlace('${p.id}')">✕</button>
      </div>`);
    grid.appendChild(card);
  });
}

/* ---------- Админ-панель ---------- */
async function renderAdmin(){
  if(!ME){ return renderAuthPage(); }
  if(!ME.isAdmin){ app.innerHTML = `<div class="wrap"><div class="empty"><div class="emoji">🔒</div><p>Этот раздел доступен только администратору.</p><a class="btn coral" href="#/">На главную</a></div></div>`; return; }

  app.innerHTML = `<section class="section"><div class="wrap" style="max-width:1040px">
    <a class="backlink" href="#/account">${ICO_BACK} Личный кабинет</a>
    <div class="section-head"><div><span class="eyebrow">Управление</span><h2>Админ-панель</h2></div></div>
    <div class="admin-tabs">
      <button class="atab active" data-tab="users">Пользователи</button>
      <button class="atab" data-tab="places">Места / новости</button>
    </div>
    <div id="adminBody"><div class="loading"><div class="spinner"></div>Загрузка…</div></div>
  </div></section>`;

  const body = document.getElementById('adminBody');
  const tabs = app.querySelector('.admin-tabs');
  tabs.addEventListener('click', e=>{
    const b = e.target.closest('.atab'); if(!b) return;
    tabs.querySelectorAll('.atab').forEach(x=>x.classList.toggle('active', x===b));
    if(b.dataset.tab==='users') showUsersTab(body); else showPlacesTab(body);
  });
  showUsersTab(body);
}

async function fetchUsers(){
  const res = await fetch('api/admin.php', {cache:'no-store', credentials:'same-origin'});
  const data = await res.json();
  if(!res.ok) throw new Error(data.error||'Ошибка загрузки пользователей.');
  return data.users||[];
}
async function adminAction(action, userId){
  const res = await fetch('api/admin.php', {method:'POST', credentials:'same-origin',
    headers:{'Content-Type':'application/json'}, body:JSON.stringify({action,userId})});
  const data = await res.json();
  if(!res.ok) throw new Error(data.error||'Не удалось выполнить действие.');
  return data.users||[];
}

async function showUsersTab(body){
  body.innerHTML = `<div class="loading"><div class="spinner"></div>Загрузка…</div>`;
  let users;
  try{ users = await fetchUsers(); }
  catch(e){ body.innerHTML = `<div class="empty"><p>${escapeHtml(e.message)}</p></div>`; return; }

  const rows = users.map(u=>{
    const tags = [
      u.isRoot?'<span class="pill admin">root</span>':'',
      u.isAdmin && !u.isRoot?'<span class="pill admin">админ</span>':'',
      u.isBanned?'<span class="pill ban">бан</span>':''
    ].join(' ');
    const self = ME && u.id===ME.id;
    const acts = [];
    if(!u.isAdmin) acts.push(`<button class="mini" data-act="makeAdmin" data-id="${u.id}">Сделать админом</button>`);
    if(u.isAdmin && !u.isRoot && !self) acts.push(`<button class="mini" data-act="removeAdmin" data-id="${u.id}">Снять админа</button>`);
    if(!u.isBanned && !u.isRoot && !self) acts.push(`<button class="mini danger" data-act="ban" data-id="${u.id}">Забанить</button>`);
    if(u.isBanned) acts.push(`<button class="mini" data-act="unban" data-id="${u.id}">Разбанить</button>`);
    return `<tr>
      <td>${u.id}</td>
      <td><b>${escapeHtml(u.username)}</b> ${tags}</td>
      <td>${u.placesCount}</td>
      <td class="acts">${acts.join(' ')||'—'}</td>
    </tr>`;
  }).join('');

  body.innerHTML = `<div class="table-wrap"><table class="admin-table">
    <thead><tr><th>ID</th><th>Логин</th><th>Мест</th><th>Действия</th></tr></thead>
    <tbody>${rows}</tbody></table></div>`;

  body.querySelectorAll('button[data-act]').forEach(btn=>{
    btn.onclick = async ()=>{
      const act = btn.dataset.act, id = +btn.dataset.id;
      if(act==='ban' && !confirm('Заблокировать этого пользователя?')) return;
      btn.disabled = true;
      try{ await adminAction(act, id); await showUsersTab(body); }
      catch(e){ alert(e.message); btn.disabled=false; }
    };
  });
}

async function showPlacesTab(body){
  body.innerHTML = `<div class="loading"><div class="spinner"></div>Загрузка…</div>`;
  try{ await loadPlaces(); }catch(e){}
  const rows = PLACES.map(p=>{
    const reg = (regionById(p.region)||{}).name||p.region;
    const who = isUser(p) ? (p.author?escapeHtml(p.author):'пользователь') : 'из базы';
    return `<tr>
      <td><a href="#/place/${p.id}">${escapeHtml(p.name)}</a></td>
      <td>${escapeHtml(reg)}</td>
      <td>${escapeHtml(p.cat)}</td>
      <td>${who}</td>
      <td class="acts"><button class="mini" data-edit="${p.id}">Изм.</button> <button class="mini danger" data-del="${p.id}">Удалить</button></td>
    </tr>`;
  }).join('');
  body.innerHTML = `<p class="muted" style="margin:0 0 12px">Администратор может редактировать и удалить любое место (в том числе из исходной базы).</p>
    <div class="table-wrap"><table class="admin-table">
    <thead><tr><th>Название</th><th>Регион</th><th>Категория</th><th>Автор</th><th></th></tr></thead>
    <tbody>${rows}</tbody></table></div>`;

  body.querySelectorAll('button[data-edit]').forEach(btn=>{
    btn.onclick = ()=> openEditModal(btn.dataset.edit);
  });
  body.querySelectorAll('button[data-del]').forEach(btn=>{
    btn.onclick = async ()=>{
      const id = btn.dataset.del;
      if(!confirm('Удалить это место?')) return;
      btn.disabled = true;
      try{
        const res = await fetch(API+'?id='+encodeURIComponent(id), {method:'DELETE', credentials:'same-origin'});
        const d = await res.json().catch(()=>({}));
        if(!res.ok) throw new Error(d.error||'Не удалось удалить.');
        await showPlacesTab(body);
      }catch(e){ alert(e.message); btn.disabled=false; }
    };
  });
}

/* ---------- Страница входа / регистрации (когда заходят в ЛК без входа) ---------- */
function renderAuthPage(){
  app.innerHTML = `<section class="section"><div class="wrap" style="max-width:460px">
    <a class="backlink" href="#/">${ICO_BACK} На главную</a>
    <div class="auth-card">
      <div class="auth-tabs">
        <button class="atab active" data-mode="login">Вход</button>
        <button class="atab" data-mode="register">Регистрация</button>
      </div>
      <div class="field"><label>Логин</label><input id="au_user" type="text" autocomplete="username" placeholder="Ваш логин"></div>
      <div class="field"><label>Пароль</label><input id="au_pass" type="password" autocomplete="current-password" placeholder="Пароль"></div>
      <div class="err" id="au_err"></div>
      <button class="btn coral" id="au_submit" style="width:100%">Войти</button>
      <p class="muted" style="margin:14px 0 0;font-size:.85rem">Добавлять места и сохранять их могут только зарегистрированные пользователи.</p>
    </div>
  </div></section>`;

  let mode = 'login';
  const tabs = app.querySelector('.auth-tabs');
  const submit = document.getElementById('au_submit');
  tabs.addEventListener('click', e=>{
    const b = e.target.closest('.atab'); if(!b) return;
    mode = b.dataset.mode;
    tabs.querySelectorAll('.atab').forEach(x=>x.classList.toggle('active', x===b));
    submit.textContent = mode==='login' ? 'Войти' : 'Зарегистрироваться';
    document.getElementById('au_err').textContent='';
  });
  const run = ()=> mode==='login' ? doLogin() : doRegister();
  submit.onclick = run;
  document.getElementById('au_pass').addEventListener('keydown', e=>{ if(e.key==='Enter') run(); });
}

/* ---------- Авторизация: действия ---------- */
async function authRequest(action){
  const username = document.getElementById('au_user').value.trim();
  const password = document.getElementById('au_pass').value;
  const err = document.getElementById('au_err');
  err.textContent='';
  const res = await fetch('api/auth.php', {method:'POST', credentials:'same-origin',
    headers:{'Content-Type':'application/json'}, body:JSON.stringify({action,username,password})});
  const data = await res.json().catch(()=>({}));
  if(!res.ok) throw new Error(data.error||'Ошибка.');
  ME = data.user;
  renderAuthBox();
}
async function doLogin(){
  try{ await authRequest('login'); await loadPlaces(); location.hash='#/account'; router(); }
  catch(e){ const el=document.getElementById('au_err'); if(el) el.textContent=e.message; }
}
async function doRegister(){
  try{ await authRequest('register'); await loadPlaces(); location.hash='#/account'; router(); }
  catch(e){ const el=document.getElementById('au_err'); if(el) el.textContent=e.message; }
}
async function doLogout(){
  try{ await fetch('api/auth.php',{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json'},body:JSON.stringify({action:'logout'})}); }catch(e){}
  ME = null; renderAuthBox();
  await loadPlaces();
  location.hash='#/'; router();
}

/* ---------- Верхняя панель: блок аккаунта ---------- */
function renderAuthBox(){
  const box = document.getElementById('authBox');
  if(!box) return;
  if(ME){
    box.innerHTML = `${ME.isAdmin?'<a class="navlink" href="#/admin">⚙️ Админка</a>':''}
      <a class="navlink user" href="#/account">👤 ${escapeHtml(ME.username)}</a>`;
  }else{
    box.innerHTML = `<a class="navlink" href="#/account">Войти</a>`;
  }
}

/* ---------- Место ---------- */
function renderPlace(id){
  const p = findPlace(id);
  if(!p){ location.hash='#/'; return; }
  const region = REGIONS.find(r=>r.id===p.region);
  const slidesCount = 3;

  app.innerHTML = `
  <div class="wrap">
    <a class="backlink" href="#/region/${p.region}">${ICO_BACK} ${region?region.name:'Регион'}</a>
    <div class="detail-head">
      <div class="detail-meta">
        <span class="tag">${escapeHtml(p.cat)}</span>
        <span>${ICO_PIN} ${region?region.name:''}</span>
        ${isUser(p)?`<span class="tag" style="background:#FBF0DA;border-color:#EAD7B5;color:#8a6620">Добавил: ${p.author?escapeHtml(p.author):'пользователь'}</span>`:''}
      </div>
      <h1>${escapeHtml(p.name)}</h1>
    </div>
    <div class="gallery" id="gallery"></div>
    <div class="detail-grid">
      <div class="prose" id="prose"></div>
      <aside class="info-card">
        <div class="map" id="placeMap"></div>
        <div class="info-row"><span class="k">Регион</span><span class="v">${region?region.name:''}</span></div>
        ${zoneName(p.region,p.zone)?`<div class="info-row"><span class="k">Зона</span><span class="v">${escapeHtml(zoneName(p.region,p.zone))}</span></div>`:''}
        <div class="info-row"><span class="k">Категория</span><span class="v">${escapeHtml(p.cat)}</span></div>
        ${p.addr?`<div class="info-row"><span class="k">Адрес</span><span class="v">${escapeHtml(p.addr)}</span></div>`:''}
        <div class="info-row"><span class="k">Координаты</span><span class="v">${(+p.lat).toFixed(4)}, ${(+p.lng).toFixed(4)}</span></div>
        <a class="info-row" style="color:var(--teal);font-weight:600;text-decoration:none" target="_blank"
           href="https://www.openstreetmap.org/?mlat=${p.lat}&mlon=${p.lng}#map=15/${p.lat}/${p.lng}">
           <span class="k">Маршрут</span><span class="v">Открыть карту ↗</span></a>
        ${p.tip?`<div class="tip"><b>Совет.</b> ${escapeHtml(p.tip)}</div>`:''}
        ${(canEdit(p)||canDelete(p))?`<div class="detail-actions">
          ${canEdit(p)?`<button class="btn ghost sm" onclick="openEditModal('${p.id}')">✏️ Редактировать</button>`:''}
          ${canDelete(p)?`<button class="danger" onclick="deletePlace('${p.id}')">Удалить${(!isUser(p)&&isAdmin())?' (админ)':''}</button>`:''}
        </div>`:''}
      </aside>
    </div>
  </div>
  <div style="height:50px"></div>`;

  document.getElementById('prose').innerHTML =
    (p.long||'').split('\n').filter(s=>s.trim()).map(par=>`<p>${escapeHtml(par)}</p>`).join('');

  const gal = document.getElementById('gallery');
  const slides = [];
  for(let i=0;i<slidesCount;i++){
    const s = makePhoto(p, false, i);
    s.classList.add('slide'); if(i===0) s.classList.add('on');
    gal.appendChild(s); slides.push(s);
  }
  let cur=0;
  const dotsHtml = slides.map((_,i)=>`<b data-i="${i}" class="${i===0?'on':''}"></b>`).join('');
  gal.insertAdjacentHTML('beforeend',
    `<button class="nav prev" aria-label="Назад">‹</button>
     <button class="nav next" aria-label="Вперёд">›</button>
     <div class="dots">${dotsHtml}</div>`);
  const dots = gal.querySelectorAll('.dots b');
  const go = n=>{ slides[cur].classList.remove('on'); dots[cur].classList.remove('on');
                 cur=(n+slidesCount)%slidesCount; slides[cur].classList.add('on'); dots[cur].classList.add('on'); };
  gal.querySelector('.prev').onclick=()=>go(cur-1);
  gal.querySelector('.next').onclick=()=>go(cur+1);
  dots.forEach(d=>d.onclick=()=>go(+d.dataset.i));

  setTimeout(()=>{
    const map = L.map('placeMap',{scrollWheelZoom:false}).setView([p.lat,p.lng],14);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'© OpenStreetMap'}).addTo(map);
    L.marker([p.lat,p.lng],{icon:pinIcon()}).addTo(map).bindPopup(`<b>${escapeHtml(p.name)}</b>`);
    map.on('click',()=>map.scrollWheelZoom.enable());
    activeMaps.push(map);
    setTimeout(()=>map.invalidateSize(),50);
  },60);
}

window.deletePlace = async function(id){
  if(!confirm('Удалить это место?')) return;
  try{
    const res = await fetch(API + '?id=' + encodeURIComponent(id), {method:'DELETE', credentials:'same-origin'});
    const data = await res.json().catch(()=>({}));
    if(!res.ok) throw new Error(data.error || 'Не удалось удалить место.');
    await loadPlaces();
    // Если мы были на странице самого места — уходим в его регион, иначе остаёмся.
    if((location.hash||'').startsWith('#/place/')){
      const region = (findPlace(id)||{}).region || '';
      location.hash = region ? `#/region/${region}` : '#/';
    }
    router();
  }catch(e){ alert(e.message); }
};

/* ===================== МОДАЛКА ===================== */
const overlay = document.getElementById('overlay');
let pickMap=null, pickMarker=null;
let chosenFiles = [];     // новые файлы для загрузки
let existingImages = [];  // уже сохранённые картинки (при редактировании)
let editingId = null;     // id редактируемого места или null (новое)

function fillRegionSelect(preset){
  const sel = document.getElementById('f_region');
  sel.innerHTML = REGIONS.map(r=>`<option value="${r.id}">${r.name}</option>`).join('');
  if(preset) sel.value = preset;
}
function fillZoneSelect(regionId){
  const sel = document.getElementById('f_zone');
  const region = regionById(regionId);
  const zones = region ? (region.zones||[]) : [];
  sel.innerHTML = zones.map(z=>`<option value="${z.id}">${z.name}</option>`).join('');
  // У большинства регионов зон нет — тогда поле прячем.
  const field = document.getElementById('zoneField');
  if(field) field.style.display = zones.length ? '' : 'none';
}
window.openModal = function(presetRegion){
  if(!ME){
    // Добавлять места могут только вошедшие пользователи — отправляем в ЛК.
    location.hash = '#/account';
    return;
  }
  editingId = null;
  existingImages = [];
  document.getElementById('modalTitle').textContent = 'Новое место';
  document.getElementById('modalSave').textContent = 'Сохранить место';
  fillRegionSelect(presetRegion);
  fillZoneSelect(document.getElementById('f_region').value);
  ['f_name','f_short','f_long','f_addr','f_img','f_lat','f_lng'].forEach(id=>document.getElementById(id).value='');
  document.getElementById('f_files').value='';
  chosenFiles = [];
  renderPreviews();
  document.getElementById('formErr').textContent='';
  overlay.classList.add('open');
  document.body.style.overflow='hidden';
  setTimeout(initPickMap,80);
};

window.openEditModal = function(id){
  const p = findPlace(id);
  if(!p) return;
  if(!ME || !canEdit(p)){ location.hash = '#/account'; return; }
  editingId = id;
  existingImages = (p.img||[]).slice();
  document.getElementById('modalTitle').textContent = 'Редактировать место';
  document.getElementById('modalSave').textContent = 'Сохранить изменения';
  fillRegionSelect(p.region);
  document.getElementById('f_region').value = p.region;
  fillZoneSelect(p.region);
  if(p.zone) document.getElementById('f_zone').value = p.zone;
  document.getElementById('f_name').value = p.name || '';
  document.getElementById('f_cat').value  = p.cat || 'Природа';
  document.getElementById('f_short').value= p.short || '';
  document.getElementById('f_long').value = p.long || '';
  document.getElementById('f_addr').value = p.addr || '';
  document.getElementById('f_img').value  = '';
  document.getElementById('f_lat').value  = (+p.lat).toFixed(4);
  document.getElementById('f_lng').value  = (+p.lng).toFixed(4);
  document.getElementById('f_files').value='';
  chosenFiles = [];
  renderPreviews();
  document.getElementById('formErr').textContent='';
  overlay.classList.add('open');
  document.body.style.overflow='hidden';
  setTimeout(()=>{ initPickMap(); placeEditMarker(+p.lat, +p.lng); }, 80);
};

function placeEditMarker(lat,lng){
  if(!pickMap || isNaN(lat) || isNaN(lng)) return;
  const ll = [lat,lng];
  if(pickMarker) pickMarker.setLatLng(ll);
  else pickMarker = L.marker(ll,{icon:pinIcon()}).addTo(pickMap);
  pickMap.setView(ll, 11);
}
function closeModal(){
  overlay.classList.remove('open');
  document.body.style.overflow='';
  if(pickMap){ try{pickMap.remove()}catch(e){} pickMap=null; pickMarker=null; }
}
function initPickMap(){
  if(pickMap){ try{pickMap.remove()}catch(e){} }
  const center = regionCenter(document.getElementById('f_region').value);
  pickMap = L.map('pickmap').setView(center, 7);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'© OpenStreetMap'}).addTo(pickMap);
  pickMap.on('click', e=>{
    const {lat,lng}=e.latlng;
    document.getElementById('f_lat').value = lat.toFixed(4);
    document.getElementById('f_lng').value = lng.toFixed(4);
    if(pickMarker) pickMarker.setLatLng(e.latlng);
    else pickMarker = L.marker(e.latlng,{icon:pinIcon()}).addTo(pickMap);
  });
  setTimeout(()=>pickMap.invalidateSize(),60);
}
function regionCenter(id){
  const ps = placesOf(id);
  if(ps.length){ return [ps.reduce((a,p)=>a+ +p.lat,0)/ps.length, ps.reduce((a,p)=>a+ +p.lng,0)/ps.length]; }
  const r = regionById(id);
  return (r && r.c) ? r.c : [62, 94];   // по умолчанию — центр России
}

/* ---------- Загрузка фото: выбор, drag-drop, превью ---------- */
const MAX_FILE_BYTES = 6*1024*1024;

function addFiles(fileList){
  for(const f of fileList){
    if(!f.type.startsWith('image/')) continue;
    if(f.size > MAX_FILE_BYTES){ flashErr(`«${f.name}» больше 6 МБ — пропущен.`); continue; }
    chosenFiles.push(f);
  }
  renderPreviews();
}
function renderPreviews(){
  const box = document.getElementById('previews');
  box.innerHTML = '';
  // Уже сохранённые картинки (при редактировании) — с кнопкой удаления.
  existingImages.forEach((url,idx)=>{
    const t = document.createElement('div');
    t.className = 'thumb';
    t.innerHTML = `<img src="${escapeHtml(url)}" alt=""><button type="button" title="Убрать" >✕</button><span class="thumb-tag">фото</span>`;
    t.querySelector('button').onclick = ()=>{ existingImages.splice(idx,1); renderPreviews(); };
    box.appendChild(t);
  });
  // Новые выбранные файлы.
  chosenFiles.forEach((f,idx)=>{
    const url = URL.createObjectURL(f);
    const t = document.createElement('div');
    t.className = 'thumb';
    t.innerHTML = `<img src="${url}" alt=""><button type="button" title="Убрать">✕</button><span class="thumb-tag new">новое</span>`;
    t.querySelector('img').onload = ()=>URL.revokeObjectURL(url);
    t.querySelector('button').onclick = ()=>{ chosenFiles.splice(idx,1); renderPreviews(); };
    box.appendChild(t);
  });
}
function flashErr(msg){
  const err = document.getElementById('formErr');
  err.textContent = msg;
  setTimeout(()=>{ if(err.textContent===msg) err.textContent=''; }, 4000);
}

/* ===================== СОХРАНЕНИЕ ===================== */
async function savePlace(){
  const err = document.getElementById('formErr');
  const name = document.getElementById('f_name').value.trim();
  const lat = document.getElementById('f_lat').value;
  const lng = document.getElementById('f_lng').value;
  if(!name){ err.textContent='Укажите название места.'; return; }
  if(lat===''||lng===''){ err.textContent='Поставьте метку на карте или введите координаты.'; return; }

  const fd = new FormData();
  fd.append('name',   name);
  fd.append('region', document.getElementById('f_region').value);
  fd.append('zone',   document.getElementById('f_zone').value);
  fd.append('cat',    document.getElementById('f_cat').value);
  fd.append('short',  document.getElementById('f_short').value.trim());
  fd.append('long',   document.getElementById('f_long').value.trim());
  fd.append('addr',   document.getElementById('f_addr').value.trim());
  fd.append('img',    document.getElementById('f_img').value.trim());
  fd.append('lat',    lat);
  fd.append('lng',    lng);
  chosenFiles.forEach(f=>fd.append('photos[]', f, f.name));
  // Режим редактирования: передаём id и список оставленных картинок.
  if(editingId){
    fd.append('id', editingId);
    fd.append('keepImages', JSON.stringify(existingImages));
  }

  const btn = document.getElementById('modalSave');
  const saveLabel = editingId ? 'Сохранить изменения' : 'Сохранить место';
  btn.disabled = true; btn.textContent='Сохраняю…'; err.textContent='';
  try{
    const res = await fetch(API, {method:'POST', body:fd, credentials:'same-origin'});
    const data = await res.json().catch(()=>({}));
    if(!res.ok) throw new Error(data.error || 'Не удалось сохранить место.');
    const goId = editingId || data.id;
    editingId = null;
    await loadPlaces();
    closeModal();
    location.hash = `#/place/${goId}`;
    router();
  }catch(e){
    err.textContent = e.message;
  }finally{
    btn.disabled = false; btn.textContent = saveLabel;
  }
}

/* ===================== СОБЫТИЯ ===================== */
function currentRegion(){
  const m = (location.hash||'').match(/#\/region\/([\w-]+)/) || (location.hash||'').match(/#\/place\/([\w-]+)/);
  if(m){ const p=findPlace(m[1]); if(p) return p.region; if(REGIONS.find(r=>r.id===m[1])) return m[1]; }
  return REGIONS[0].id;
}

document.getElementById('addBtnTop').onclick = ()=>openModal(currentRegion());
document.getElementById('addBtnFab').onclick = ()=>openModal(currentRegion());
document.getElementById('modalClose').onclick = closeModal;
document.getElementById('modalCancel').onclick = closeModal;
document.getElementById('modalSave').onclick = savePlace;
overlay.addEventListener('click', e=>{ if(e.target===overlay) closeModal(); });
document.addEventListener('keydown', e=>{ if(e.key==='Escape' && overlay.classList.contains('open')) closeModal(); });

document.getElementById('f_region').addEventListener('change', ()=>{ fillZoneSelect(document.getElementById('f_region').value); if(pickMap) initPickMap(); });
document.getElementById('f_files').addEventListener('change', e=>{ addFiles(e.target.files); e.target.value=''; });

const dz = document.getElementById('dropzone');
['dragenter','dragover'].forEach(ev=>dz.addEventListener(ev, e=>{ e.preventDefault(); dz.classList.add('drag'); }));
['dragleave','drop'].forEach(ev=>dz.addEventListener(ev, e=>{ e.preventDefault(); dz.classList.remove('drag'); }));
dz.addEventListener('drop', e=>{ if(e.dataTransfer && e.dataTransfer.files) addFiles(e.dataTransfer.files); });

/* ===================== УТИЛИТЫ ===================== */
function plural(n,one,few,many){
  const m10=n%10,m100=n%100;
  if(m10===1&&m100!==11) return one;
  if(m10>=2&&m10<=4&&(m100<10||m100>=20)) return few;
  return many;
}

/* ===================== СТАРТ ===================== */
function showLoading(){
  app.innerHTML = `<div class="loading"><div class="spinner"></div>Загружаем места…</div>`;
}
function showError(msg){
  app.innerHTML = `<div class="empty"><div class="emoji">😕</div>
    <p>${escapeHtml(msg)}</p>
    <p style="font-size:.86rem">Проверьте, что бэкенд (папка <b>api/</b>) загружен на сервер и работает PHP.</p>
    <button class="btn coral" onclick="restart()">Повторить</button></div>`;
}
window.restart = start;

window.addEventListener('hashchange', router);

async function start(){
  showLoading();
  try{
    await loadMe();
    await loadPlaces();
  }catch(e){
    showError('Не удалось загрузить данные с сервера.');
    return;
  }
  router();
}
start();
