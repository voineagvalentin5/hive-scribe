// Hive Scribe: Scribelets (kids mode; v1, 2026-11-21): read-aloud picture stories, quizzes, memory-verse chants,
// family devotions and a printable Sunday school lesson kit. Content lives in kids/stories.js.
// Routes: #kids, #kids/<story>, #kids/<story>/(read|quiz|song|family|lesson)
// Progress stays on this device (localStorage "hiveScribe.kids.v1"): no accounts, no tracking.
// Loaded after js/plus.js and before the main script.
(function(){
'use strict';
const K = window.HSKids = window.HSKids || {};
const E = s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const STORE = 'hiveScribe.kids.v1';
// UI chrome strings live in js/i18n.js under "kids.*". Story content is English in kids/stories.js; French and Spanish
// overlays (kids/stories-fr.js, kids/stories-es.js) load on demand and fill K.L10N[lang]; any missing field falls back to English.
const LANG = ()=>{ const I=window.HS_I18N; const l=I&&I.getLang?I.getLang():'en'; return l==='fr'||l==='es'?l:'en'; };
const L10N_V = '20261214-r33';
const L10N_STATE = {};
function l10n(){ const l=LANG(); return l==='en' ? null : ((K.L10N||{})[l]||null); }
function ensureL10N(){ const l=LANG(); if(l==='en' || l10n() || L10N_STATE[l]) return;
  L10N_STATE[l]='loading'; const sc=document.createElement('script'); sc.src='kids/stories-'+l+'.js?v='+L10N_V; sc.async=true;
  sc.onload=()=>{ L10N_STATE[l]='ok'; LOC={}; if(isOpen() && LANG()===l) render(); };
  sc.onerror=()=>{ L10N_STATE[l]='failed'; if(isOpen() && LANG()===l) render(); };
  document.head.appendChild(sc); }
const T = (key, vars)=>{ const ov=l10n(); if(ov && ov.ui && Object.prototype.hasOwnProperty.call(ov.ui,key)) return ov.ui[key];
  if(key==='contentNote' && LANG()!=='en' && L10N_STATE[LANG()]!=='failed') return '';
  const I=window.HS_I18N; return I ? I.t('kids.'+key, vars) : key; };
// Localized story: English object with the overlay's strings laid over it (same shape; pages as {little,middle,big}, song lines as strings).
function merge(en, tr){
  if(tr==null) return en;
  if(Array.isArray(en)) return en.map((x,i)=>merge(x, Array.isArray(tr)?tr[i]:undefined));
  if(en && typeof en==='object'){ const o={}; for(const k in en) o[k]=merge(en[k], tr[k]); if(typeof tr==='object') for(const k in tr) if(!(k in en)) o[k]=tr[k]; return o; }
  if(typeof en==='string') return (typeof tr==='string' && tr.trim()) ? tr : en;
  return en;
}
let LOC = {};
function loc(s){ const ov=l10n(); if(!s || !ov || !ov.stories || !ov.stories[s.id]) return s;
  const key=LANG()+':'+s.id; if(LOC[key]) return LOC[key];
  const tr=Object.assign({}, ov.stories[s.id]);
  if(tr.pages) tr.pages=tr.pages.map(p=>p&&({t:p}));
  if(tr.song && tr.song.lines) tr.song=Object.assign({}, tr.song, {lines:tr.song.lines.map(t=>({t}))});
  return (LOC[key]=merge(s, tr)); }
const bibleLabel = ()=>{ const ov=l10n(); return (ov && ov.bible) || 'KJV'; };
const ttsLang = ()=>({fr:'fr-FR', es:'es-ES'}[LANG()]||'en-US');
// Story references are written with English book names; show them in the interface language (e.g. "Genesis 1" -> "Genèse 1").
const R = ref=>{ const I=window.HS_I18N; if(!I || I.getLang()==='en' || !ref) return ref;
  const en=I.BOOKS.en, ids=Object.keys(en).sort((a,b)=>en[b].length-en[a].length);
  let out=String(ref).replace(/\bPsalm(?= \d)/g,'Psalms'); for(const id of ids){ const n=en[id]; if(out.indexOf(n)<0) continue; out=out.split(new RegExp('\\b'+n.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'(?= \\d)','g')).join(I.bookName(id)); }
  return out; };
const bandName = b=>T('band.'+b.id), bandAges = b=>T('ages.'+b.id), bandShort = b=>T('agesShort.'+b.id);
const ACTS = [
  {id:'read',   label:'Story',        emoji:'📖', sub:'Read to me'},
  {id:'quiz',   label:'Quiz',         emoji:'⭐', sub:'Games & questions'},
  {id:'song',   label:'Verse Song',   emoji:'🎵', sub:'Memory verse chant'},
  {id:'family', label:'Family Time',  emoji:'🏠', sub:'Talk & pray together'},
  {id:'lesson', label:'Lesson Kit',   emoji:'🏫', sub:'Sunday school, printable'}
];
const STAR_ACTS = ['read','quiz','song','family'];

// ===================== progress =====================
function load(){ try{ const o=JSON.parse(localStorage.getItem(STORE)||'{}'); return {band:o.band||'', done:o.done||{}, quiz:o.quiz||{}}; }catch(e){ return {band:'',done:{},quiz:{}}; } }
let P = load();
function save(){ try{ localStorage.setItem(STORE, JSON.stringify(P)); }catch(e){} }
function band(){ return P.band || 'little'; }
function lvMax(){ return {little:1, middle:2, big:3}[band()]; }
function isDone(sid,a){ return !!(P.done[sid]&&P.done[sid][a]); }
function starCount(sid){ return STAR_ACTS.filter(a=>isDone(sid,a)).length; }
function award(sid,a){ if(isDone(sid,a)) return false; (P.done[sid]=P.done[sid]||{})[a]=Date.now(); save(); return true; }
K.progress = ()=>JSON.parse(JSON.stringify(P));

// ===================== scene art (inline SVG, no external images) =====================
let gid=0;
const SKY = {
  'sky-day':['#8fd3ff','#e8f7ff'], 'sky-dusk':['#6b5ca5','#f6b26b'], 'sky-night':['#0d1b3d','#2c3e7a'],
  'sky-dark':['#05060a','#1a1d2b'], 'sky-storm':['#4a5560','#8d99a3'], 'sky-dawn':['#ffd29d','#ffeef3']
};
const ART = {
  sun:()=>`<circle cx="270" cy="38" r="22" fill="#ffd23f"/><circle cx="270" cy="38" r="30" fill="#ffd23f" opacity=".25"/>`,
  moon:()=>`<circle cx="52" cy="36" r="15" fill="#fff6d5"/><circle cx="59" cy="31" r="13" fill="var(--k-moonbite,#6b5ca5)"/>`,
  stars:()=>[[30,20],[90,40],[140,18],[200,34],[240,14],[300,28],[170,55],[60,62]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.8" fill="#fff"/>`).join(''),
  star:()=>`<g transform="translate(160 34)"><path d="M0-16 4-5 16-5 6 2 10 14 0 7-10 14-6 2-16-5-4-5z" fill="#ffe680"/><circle r="26" fill="#ffe680" opacity=".22"/><path d="M0 16 0 110" stroke="#ffe680" stroke-width="2" opacity=".35"/></g>`,
  clouds:()=>cloud(70,40,1)+cloud(230,55,.8),
  rain:()=>{ let s=''; for(let i=0;i<46;i++){ const x=(i*37)%320, y=(i*53)%170; s+=`<path d="M${x} ${y}l-5 12" stroke="#cfe6ff" stroke-width="2" stroke-linecap="round" opacity=".8"/>`; } return cloud(60,26,1.3,'#5d6770')+cloud(200,22,1.5,'#5d6770')+s; },
  lightning:()=>`<path d="M232 30l-16 38h14l-12 36 30-46h-15l12-28z" fill="#fff3a0"/>`,
  rainbow:()=>['#e8453c','#f59b2c','#f7d13a','#58b65b','#3b8fd9','#7a52c7'].map((c,i)=>`<path d="M${30+i*8} 160 A${130-i*8} ${120-i*8} 0 0 1 ${290-i*8} 160" fill="none" stroke="${c}" stroke-width="8" opacity=".85"/>`).join(''),
  light:()=>`<g opacity=".55">${[...Array(9)].map((_,i)=>`<path d="M160 -10 L${-20+i*45} 200 L${i*45} 200z" fill="#fff7c2" opacity="${i%2?.5:.9}"/>`).join('')}</g>`,
  sea:()=>`<path d="M0 150 Q40 142 80 150 T160 150 T240 150 T320 150 V200 H0z" fill="#3d9be0"/><path d="M0 165 Q40 158 80 165 T160 165 T240 165 T320 165 V200 H0z" fill="#2a7fc4"/>`,
  'sea-dark':()=>`<path d="M0 140 Q40 132 80 140 T160 140 T240 140 T320 140 V200 H0z" fill="#132033"/>`,
  'sea-deep':()=>`<rect width="320" height="200" fill="url(#deep)"/>`+[...Array(7)].map((_,i)=>`<path d="M${20+i*45} 200 q8 -30 0 -60 q-8 -20 0 -40" stroke="#2e8b6e" stroke-width="5" fill="none" opacity=".7"/>`).join(''),
  waves:()=>`<path d="M0 140 L25 112 L50 140 L80 104 L110 140 L140 110 L170 140 L205 100 L240 140 L270 112 L300 140 L320 120 V200 H0z" fill="#2b5d86"/><path d="M0 162 L30 138 L60 162 L95 134 L130 162 L165 140 L200 162 L235 136 L270 162 L300 142 L320 160 V200 H0z" fill="#1e4566"/><g fill="#e6f2ff" opacity=".8"><circle cx="80" cy="106" r="4"/><circle cx="205" cy="102" r="4"/><circle cx="25" cy="114" r="3"/></g>`,
  stream:()=>`<path d="M150 200 Q190 180 230 186 T320 176 V200z" fill="#5fb2ea"/>`,
  shore:()=>`<path d="M150 200 Q170 150 230 140 T320 132 V200z" fill="#e8d29a"/><path d="M190 200 Q220 165 270 158 T320 154 V200z" fill="#7cc46b"/>`,
  land:()=>`<path d="M0 150 Q80 120 160 145 T320 140 V200 H0z" fill="#7cc46b"/><path d="M0 172 Q100 150 200 168 T320 165 V200 H0z" fill="#5aa94f"/>`,
  desert:()=>`<path d="M0 150 Q80 125 160 148 T320 142 V200 H0z" fill="#d9b77a"/><path d="M0 175 Q100 158 200 172 T320 168 V200 H0z" fill="#c9a263"/>`,
  valley:()=>`<path d="M0 110 Q60 100 120 160 L0 200z" fill="#8bbf6a"/><path d="M320 110 Q260 100 200 160 L320 200z" fill="#8bbf6a"/><path d="M0 180 Q160 150 320 180 V200 H0z" fill="#6aa653"/>`,
  trees:()=>tree(40,150)+tree(285,146)+tree(250,156,.8),
  flowers:()=>[[60,180,'#ff6b8a'],[100,186,'#ffd23f'],[210,182,'#b07cff'],[240,190,'#ff8f3f']].map(([x,y,c])=>`<path d="M${x} ${y} v10" stroke="#3f8a3a" stroke-width="2"/><circle cx="${x}" cy="${y}" r="5" fill="${c}"/><circle cx="${x}" cy="${y}" r="2" fill="#fff4b8"/>`).join(''),
  city:()=>`<g fill="#c8a477" stroke="#8e6d45" stroke-width="1.5"><rect x="190" y="104" width="120" height="46"/><rect x="200" y="86" width="20" height="64"/><rect x="250" y="80" width="22" height="70"/><rect x="290" y="92" width="18" height="58"/></g><path d="M240 150v-18a8 8 0 0 1 16 0v18z" fill="#6b4f2e"/>`,
  town:()=>[[240,120],[270,126],[300,118]].map(([x,y])=>`<rect x="${x-12}" y="${y}" width="24" height="22" fill="#e3c99a" stroke="#a88a5a"/><rect x="${x-3}" y="${y+10}" width="6" height="12" fill="#7a5a33"/>`).join(''),
  house:()=>`<rect x="40" y="110" width="60" height="44" fill="#ead2a6" stroke="#a88a5a" stroke-width="2"/><path d="M34 112 L70 86 L106 112z" fill="#c9895a"/><rect x="62" y="128" width="16" height="26" fill="#7a5a33"/>`,
  stable:()=>`<path d="M60 190 V110 L160 70 L260 110 V190" fill="#8a6440" stroke="#5e4128" stroke-width="3"/><path d="M80 190 V118 L160 86 L240 118 V190z" fill="#3b2a1a"/>`,
  manger:()=>`<path d="M128 162 h64 l-8 18 h-48z" fill="#b07d46" stroke="#6e4b26" stroke-width="2"/><path d="M130 160 q30 -10 60 0" stroke="#e8cf72" stroke-width="5" fill="none"/><path d="M136 180 l-6 12 M184 180 l6 12" stroke="#6e4b26" stroke-width="3"/>`,
  ark:()=>arkSVG(160,150,1),
  'ark-build':()=>`<g transform="translate(160 150)"><path d="M-110 -6 Q0 22 110 -6" stroke="#8a5a2b" stroke-width="6" fill="none"/>${[...Array(9)].map((_,i)=>`<path d="M${-100+i*25} ${-4+Math.abs(i-4)*-1} v-36" stroke="#a46f3a" stroke-width="5"/>`).join('')}<path d="M-110 -40 H110" stroke="#a46f3a" stroke-width="4"/></g>`,
  'ark-float':()=>`<g transform="rotate(-4 160 118)">${arkSVG(160,124,.95)}</g>`,
  'ark-land':()=>`<path d="M60 200 L160 120 L270 200z" fill="#8a7a64"/>`+arkSVG(160,128,.7),
  ship:()=>`<g transform="rotate(8 160 120)"><path d="M90 118 h140 l-20 26 h-100z" fill="#7b4a26" stroke="#4e2e16" stroke-width="2"/><path d="M160 118 V40" stroke="#4e2e16" stroke-width="4"/><path d="M162 44 L216 108 H162z" fill="#efe6d2"/><path d="M158 50 L112 108 H158z" fill="#e2d6bc"/></g>`,
  'boat-calm':()=>`<path d="M100 140 h120 l-16 22 h-88z" fill="#9a6232" stroke="#5e3a1b" stroke-width="2"/><path d="M160 140 V70" stroke="#5e3a1b" stroke-width="3"/><path d="M162 74 L206 132 H162z" fill="#f2ead8"/>`,
  'boat-storm':()=>`<g transform="rotate(-14 160 128)"><path d="M100 128 h120 l-16 22 h-88z" fill="#9a6232" stroke="#5e3a1b" stroke-width="2"/><path d="M160 128 V62" stroke="#5e3a1b" stroke-width="3"/><path d="M162 66 L200 120 H162z" fill="#d8d0bf"/></g>`
};
const LAYER = t=> t.startsWith('sky-')?0 : /^(sun|moon|stars|star|clouds|rainbow|light)$/.test(t)?1 : /^(sea|sea-dark|sea-deep|shore|land|desert|valley|city|town)$/.test(t)?2 : /^(waves)$/.test(t)?4 : /^(rain|lightning)$/.test(t)?6 : 3;
function cloud(x,y,s,c){ c=c||'#fff'; return `<g transform="translate(${x} ${y}) scale(${s})" fill="${c}" opacity=".95"><circle r="12"/><circle cx="14" cy="-6" r="14"/><circle cx="30" cy="0" r="11"/><rect x="0" y="0" width="30" height="11"/></g>`; }
function tree(x,y,s){ s=s||1; return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-4" y="0" width="8" height="26" fill="#8a5a2b"/><circle cy="-8" r="20" fill="#3f9b4a"/><circle cx="-10" cy="2" r="12" fill="#4fae55"/><circle cx="11" cy="0" r="13" fill="#4fae55"/></g>`; }
function arkSVG(x,y,s){ return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-115 -10 h230 l-26 34 h-178z" fill="#8a5a2b" stroke="#5a3818" stroke-width="3"/><rect x="-70" y="-44" width="140" height="34" fill="#a8743f" stroke="#5a3818" stroke-width="3"/><path d="M-80 -44 L0 -66 L80 -44z" fill="#6e4520"/><rect x="-12" y="-36" width="24" height="26" fill="#4e3015"/>${[-50,-30,30,50].map(w=>`<rect x="${w-5}" y="-36" width="10" height="9" fill="#ffe7a3"/>`).join('')}</g>`; }
function glow(x,y,r,id){ return `<circle cx="${x}" cy="${y}" r="${r*2.2}" fill="url(#g${id})"/><circle cx="${x}" cy="${y}" r="${r*.55}" fill="#fffbe6" opacity=".95"/>`; }
function angel(x,y,s,id){ const k=s/40; return `<g transform="translate(${x} ${y}) scale(${k})"><circle r="44" fill="url(#g${id})"/><path d="M-6 -6 Q-40 -30 -34 10 Q-20 0 -6 6z M6 -6 Q40 -30 34 10 Q20 0 6 6z" fill="#fff" opacity=".9"/><path d="M0 -14 L16 28 H-16z" fill="#fffdf2"/><circle cy="-20" r="7" fill="#fffbe6"/><ellipse cy="-31" rx="9" ry="3" fill="none" stroke="#ffd96b" stroke-width="2"/></g>`; }
function scene(spec, label){
  const id=++gid; const toks=String(spec||'').trim().split(/\s+/).filter(Boolean);
  const sky=toks.find(t=>SKY[t])||'sky-day'; const [a,b]=SKY[sky];
  const parts=[];
  toks.forEach((t,i)=>{
    let m;
    if(SKY[t]) return;
    if((m=/^glow@(-?\d+),(-?\d+),(\d+)$/.exec(t))) parts.push([5,i,glow(+m[1],+m[2],+m[3],id)]);
    else if((m=/^angel@(-?\d+),(-?\d+),(\d+)$/.exec(t))) parts.push([5,i,angel(+m[1],+m[2],+m[3],id)]);
    else if((m=/^(.+)@(-?\d+),(-?\d+),(\d+)(?:,(-?\d+))?$/.exec(t))) parts.push([5.5,i,`<text x="${m[2]}" y="${m[3]}" font-size="${m[4]}" text-anchor="middle" dominant-baseline="central"${m[5]?` transform="rotate(${m[5]} ${m[2]} ${m[3]})"`:''}>${E(m[1])}</text>`]);
    else if(ART[t]) parts.push([LAYER(t),i,ART[t]()]);
  });
  parts.sort((p,q)=>p[0]-q[0]||p[1]-q[1]);
  const moonbite = sky==='sky-night'||sky==='sky-dark'?'#1a2a5a':'#7f6aa8';
  return `<svg class="k-scene" viewBox="0 0 320 200" role="img" aria-label="${E(label||'Story picture')}" style="--k-moonbite:${moonbite}" preserveAspectRatio="xMidYMid slice">`+
    `<defs><linearGradient id="sky${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`+
    `<radialGradient id="g${id}"><stop offset="0" stop-color="#fff6c8" stop-opacity=".95"/><stop offset=".5" stop-color="#ffe27a" stop-opacity=".45"/><stop offset="1" stop-color="#ffe27a" stop-opacity="0"/></radialGradient></defs>`+
    `<rect width="320" height="200" fill="url(#sky${id})"/>`+
    parts.map(p=>p[2]).join('').replace(/url\(#deep\)/g,`url(#sky${id})`)+`</svg>`;
}
// Illustrations: one painted image per story page AND per age group (kids/art/<story>-<c|1..5>-<little|middle|big>.webp),
// so each age group sees its own picture style (little = bright & simple, middle = storybook, big = realistic).
// A page may override with img:"path" (same for all ages) or img:{little:"..",middle:"..",big:".."}.
// If an image is missing or fails to load, the inline SVG scene is drawn instead.
const ART_V = '20261209-r16';
const imgTag = (src, label, spec, eager)=>`<img class="k-scene k-img" src="${E(src)}" alt="${E(label||'')}" width="880" height="550" decoding="async"${eager?' fetchpriority="high"':' loading="lazy"'} data-art="${E(spec||'')}">`;
function artSrc(s, i, b){ // i: page index, or 'c' for the cover
  const p = i==='c' ? s : s.pages[i]; const o = p && p.img;
  if(o) return typeof o==='string' ? o : (o[b]||o.middle||'');
  return `kids/art/${s.id}-${i==='c'?'c':(i+1)}-${b}.webp?v=${ART_V}`;
}
function pageArt(p, label, s, i){ return s ? imgTag(artSrc(s,i,band()), label, p.art, i===0) : (p.img ? imgTag(typeof p.img==='string'?p.img:(p.img[band()]||p.img.middle), label, p.art) : scene(p.art, label)); }
function coverArt(s, label, eager){ return imgTag(artSrc(s,'c',band()), label, s.cover||s.pages[0].art, eager); }
function preloadArt(s, i){ if(!s.pages[i]) return; try{ const im=new Image(); im.src=artSrc(s,i,band()); }catch(e){} }
K.scene = scene;

// ===================== read-aloud (Web Speech API) =====================
const TTS = {
  ok: ()=> 'speechSynthesis' in window && typeof SpeechSynthesisUtterance!=='undefined',
  token: 0,
  // Voice in the interface language: French for Français, Spanish for Español, English otherwise (free browser voices).
  voice(){ const l=LANG(), all=speechSynthesis.getVoices()||[]; const lc=v=>String(v.lang||'').toLowerCase().replace('_','-');
    if(l!=='en'){ const pref=l==='fr'?['fr-fr','fr-ca','fr']:['es-es','es-mx','es-us','es']; const vs=all.filter(v=>lc(v).startsWith(l));
      for(const p of pref){ const v=vs.find(x=>lc(x).startsWith(p)&&/natural|google|neural|enhanced|premium/i.test(x.name)) || vs.find(x=>lc(x).startsWith(p)); if(v) return v; } return null; }
    const vs=all.filter(v=>/^en/i.test(v.lang)); return vs.find(v=>/en[-_]US/i.test(v.lang)&&/natural|google|samantha|aria|jenny/i.test(v.name)) || vs.find(v=>/en[-_](US|GB)/i.test(v.lang)) || vs[0] || null; },
  stop(){ TTS.token++; if(TTS.ok()) try{ speechSynthesis.cancel(); }catch(e){} },
  // speak a list of strings in order; cb.start(i), cb.word(i,charIndex,len), cb.end(i), cb.done()
  run(list, from, cb){
    if(!TTS.ok()) return false;
    TTS.stop(); const my=++TTS.token; let i=from||0;
    const rate = {little:.85, middle:.92, big:1}[band()];
    const next = ()=>{
      if(my!==TTS.token) return;
      if(i>=list.length){ cb.done&&cb.done(); return; }
      const u=new SpeechSynthesisUtterance(list[i].replace(/LORD/g,'Lord').replace(/CRISTO/g,'Cristo').replace(/[“”«»]/g,'"')); const v=TTS.voice(); if(v){ u.voice=v; u.lang=v.lang; } else u.lang=ttsLang();
      u.rate=rate; u.pitch=band()==='little'?1.1:1;
      const idx=i;
      u.onstart=()=>{ if(my===TTS.token) cb.start&&cb.start(idx); };
      u.onboundary=e=>{ if(my===TTS.token && e.name!=='sentence') cb.word&&cb.word(idx,e.charIndex,e.charLength); };
      u.onend=()=>{ if(my!==TTS.token) return; cb.end&&cb.end(idx); i++; next(); };
      u.onerror=()=>{ if(my!==TTS.token) return; i++; next(); };
      speechSynthesis.speak(u);
    };
    if(!(speechSynthesis.getVoices()||[]).length){ let go=false; const f=()=>{ if(go) return; go=true; next(); }; speechSynthesis.addEventListener('voiceschanged',f,{once:true}); setTimeout(f,600); } else next();
    return true;
  },
  say(text){ return TTS.run([text],0,{}); }
};
K.tts = TTS;
const splitSentences = t => String(t).split(/(?<=[.!?…](?: ?[”"’)»])?)\s+(?=[“"‘(«¡¿\p{Lu}0-9])/u).filter(Boolean);
function sentenceHTML(sents){
  return sents.map((s,si)=>{ let pos=0; const words=s.split(/(\s+)/).map(w=>{ const start=pos; pos+=w.length; return /^\s+$/.test(w)||!w?E(w):`<span class="k-w" data-c="${start}">${E(w)}</span>`; }).join('');
    return `<span class="k-s" data-s="${si}">${words}</span>`; }).join(' ');
}

// ===================== beat / audio for songs (WebAudio, offline) =====================
let AC=null;
function tick(strong){ try{ AC=AC||new (window.AudioContext||window.webkitAudioContext)(); if(AC.state==='suspended') AC.resume();
  const t=AC.currentTime; const o=AC.createOscillator(), g=AC.createGain(); o.type='triangle'; o.frequency.value=strong?660:440;
  g.gain.setValueAtTime(strong?.22:.1,t); g.gain.exponentialRampToValueAtTime(.001,t+.12); o.connect(g).connect(AC.destination); o.start(t); o.stop(t+.13); }catch(e){} }

// ===================== shell =====================
let root=null, cur={}, songTimer=null, readState=null;
function el(){
  if(root) return root;
  root=document.createElement('div'); root.id='kids'; root.className='kids'; root.hidden=true;
  root.setAttribute('role','dialog'); root.setAttribute('aria-modal','true'); root.setAttribute('aria-label',T('dialog'));
  root.innerHTML=`<div class="k-bar noprint"><button class="k-back" id="kBack" aria-label="${E(T('back'))}"><svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg></button><div class="k-title"><img class="k-title-ic" src="kids/scribelets-icon-64.png" srcset="kids/scribelets-icon-64.png 1x, kids/scribelets-icon-128.png 2x, kids/scribelets-icon-256.png 4x" width="28" height="28" alt="" decoding="async"><span id="kTitle">${E(T('title'))}</span></div><button class="k-band" id="kBandBtn" aria-label="${E(T('changeAge'))}"></button><button class="k-exit" id="kExit" aria-label="${E(T('exitAria'))}" aria-describedby="kExitHint"><span class="k-ring" aria-hidden="true"></span><span class="k-exit-x" aria-hidden="true">✕</span> <span class="k-exit-t">${E(T('exit'))}</span></button><div class="k-exit-hint" id="kExitHint" role="status" aria-live="polite">${E(T('exitHint'))}</div></div><div class="k-body" id="kBody"></div><div class="k-toast" id="kToast" role="status" aria-live="polite"></div>`;
  document.body.appendChild(root);
  root.addEventListener('click', onClick);
  // If an illustration is missing/offline-uncached, fall back to the built-in SVG scene (never a broken picture).
  root.addEventListener('error', e=>{ const t=e.target; if(t && t.tagName==='IMG' && t.classList.contains('k-img')){ const d=document.createElement('div'); d.innerHTML=scene(t.dataset.art, t.alt); t.replaceWith(d.firstChild); } }, true);
  bindHold();
  return root;
}
// ---------- hold-to-exit (grown-ups): press and hold ~1.5 s; a tap only shows the hint ----------
const HOLD_MS=1500; let hold=null, holdUsed=0;
function exitBtn(){ return root&&root.querySelector('#kExit'); }
function showHint(on){ const h=root&&root.querySelector('.k-exit-hint'); if(!h) return; clearTimeout(showHint.t); h.classList.toggle('on',on!==false); if(on!==false) showHint.t=setTimeout(()=>h.classList.remove('on'),2600); }
function holdStart(how){
  if(hold) return; const b=exitBtn(); if(!b) return; holdUsed=Date.now();
  const t0=performance.now(); b.classList.add('holding'); showHint(true);
  hold={how, raf:0};
  const stepH=now=>{ if(!hold) return; const p=Math.min(1,(now-t0)/HOLD_MS); b.style.setProperty('--p',p.toFixed(3));
    if(p>=1){ holdEnd(true); return; } hold.raf=requestAnimationFrame(stepH); };
  hold.raf=requestAnimationFrame(stepH);
}
function holdEnd(done){
  const b=exitBtn(); if(hold){ cancelAnimationFrame(hold.raf); hold=null; } holdUsed=Date.now();
  if(b){ b.classList.remove('holding'); b.style.setProperty('--p','0'); }
  if(done){ showHint(false); exit(); }
}
function exitClick(e){
  // clicks that came from a pointer or key hold are handled by the hold logic
  if(Date.now()-holdUsed<800) return;
  // fallback (e.g. screen readers that send a plain click): ask instead of holding
  if(confirm(T('exitConfirm'))) exit();
}
function bindHold(){
  const b=exitBtn(); if(!b||b.dataset.hold) return; b.dataset.hold='1';
  b.addEventListener('pointerdown',e=>{ if(e.button>0) return; e.preventDefault(); try{ b.setPointerCapture(e.pointerId); }catch(_){} holdStart('pointer'); });
  ['pointerup','pointercancel','lostpointercapture'].forEach(ev=>b.addEventListener(ev,()=>{ if(hold&&hold.how==='pointer') holdEnd(false); }));
  b.addEventListener('pointerleave',()=>{ if(hold&&hold.how==='pointer') holdEnd(false); });
  b.addEventListener('contextmenu',e=>e.preventDefault());
  b.addEventListener('keydown',e=>{ if(e.key===' '||e.key==='Enter'){ e.preventDefault(); if(!e.repeat) holdStart('key'); } });
  b.addEventListener('keyup',e=>{ if(e.key===' '||e.key==='Enter'){ e.preventDefault(); if(hold&&hold.how==='key') holdEnd(false); } });
  b.addEventListener('blur',()=>{ if(hold) holdEnd(false); });
}
function isOpen(){ return !!(root && !root.hidden); }
K.isOpen = isOpen;
function route(){ const m=/^#(?:kids|scribelets)(?:\/([a-z0-9-]+))?(?:\/([a-z]+))?/i.exec(location.hash||''); return m?{sid:m[1]||null, act:m[2]||null}:null; }
function go(h){ if(location.hash!==h) location.hash=h; else render(); }
K.open = ()=>go('#kids');
function exit(){
  if(hold) holdEnd(false);
  stopAll(); if(root) root.hidden=true; document.body.classList.remove('kids-open');
  try{ history.pushState(null,'',location.pathname+location.search); }catch(e){ location.hash=''; }
  if(window.HSP && HSP.sync) try{ HSP.sync('replace'); }catch(e){}
  const b=document.getElementById('kidsBtn'); if(b) b.focus();
}
K.exit = exit;
function stopAll(){ TTS.stop(); if(songTimer){ clearTimeout(songTimer); songTimer=null; } readState=null; }
function toast(msg){ const t=root.querySelector('#kToast'); t.textContent=msg; t.classList.add('on'); clearTimeout(toast.t); toast.t=setTimeout(()=>t.classList.remove('on'),2200); }
function starToast(sid,a){ if(award(sid,a)){ const n=starCount(sid); toast(n===STAR_ACTS.length?T(reward().toast):T('toastStar')); } }
function storyById(id){ return loc(K.stories.find(s=>s.id===id)); }
function stars(sid){ const n=starCount(sid); return `<span class="k-stars" aria-label="${E(T('starsAria',{n,total:STAR_ACTS.length}))}">${STAR_ACTS.map((a,i)=>`<span class="${i<n?'on':''}">★</span>`).join('')}</span>`; }

function render(){
  const r=route(); if(!r){ if(isOpen()) exit(); return; }
  el(); stopAll(); root.querySelector('#kToast').classList.remove('on'); ensureL10N();
  if(root.hidden){ root.hidden=false; document.body.classList.add('kids-open'); }
  if(!P.band && (r.sid||r.act)) { /* default silently */ }
  root.dataset.band=band();
  const bd=K.bands.find(b=>b.id===band());
  root.querySelector('#kBandBtn').innerHTML=`${bd.emoji} <span><span class="k-band-a">${E(bandAges(bd))}</span><span class="k-band-s">${E(bandShort(bd))}</span></span>`; root.querySelector('#kBandBtn').setAttribute('aria-label',T('bandAria',{ages:bandAges(bd)}));
  const s=r.sid&&storyById(r.sid);
  root.querySelector('#kBack').hidden=!r.sid;
  cur={sid:s?s.id:null, act:r.act};
  const body=root.querySelector('#kBody');
  let html;
  if(!s) html=viewHome(), setTitle(T('title'));
  else if(!r.act) html=viewHub(s), setTitle(s.title);
  else if(r.act==='read') html=viewRead(s), setTitle(T('bar.read'));
  else if(r.act==='quiz') html=viewQuiz(s), setTitle(T('bar.quiz'));
  else if(r.act==='song') html=viewSong(s), setTitle(T('bar.song'));
  else if(r.act==='family') html=viewFamily(s), setTitle(T('bar.family'));
  else if(r.act==='lesson') html=viewLesson(s), setTitle(T('bar.lesson'));
  else html=viewHub(s);
  body.innerHTML=html; body.dataset.view=s?(r.act||'hub'):'home';
  root.scrollTop=0; body.scrollTop=0;
  if(s && r.act==='read') readInit(s);
  if(s && r.act==='quiz') quizInit(s);
  const h=body.querySelector('h1,h2'); if(h){ h.setAttribute('tabindex','-1'); try{ h.focus({preventScroll:true}); }catch(e){} }
}
function setTitle(t){ root.querySelector('#kTitle').textContent=t; const r=route(); root.classList.toggle('k-sub', !!(r&&r.sid)); }

// ---------- rewards by age group (r17): Little Lambs = stickers, Explorers = gems, Scribes = medals ----------
// Progress is stored as stars per activity (hiveScribe.kids.v1: done[story][activity]); a reward is simply
// "all 4 stars in a story", so a reward earned in one age group still counts in the others. No storage change.
const REWARD = {
  little:{kind:'sticker', my:'myStickers', earned:'stickerEarned', notYet:'stickerNotYet', have1:'haveSticker', haveN:'haveStickers', earn:'earnSticker', toast:'toastSticker', grown2:'grown2', reset:'reset', resetConfirm:'resetConfirm'},
  middle:{kind:'gem',     my:'myGems',     earned:'gemEarned',     notYet:'gemNotYet',     have1:'haveGem',     haveN:'haveGems',     earn:'earnGem',     toast:'toastGem',     grown2:'grown2.gem', reset:'reset.gem', resetConfirm:'resetConfirm.gem'},
  big:   {kind:'medal',   my:'myMedals',   earned:'medalEarned',   notYet:'medalNotYet',   have1:'haveMedal',   haveN:'haveMedals',   earn:'earnMedal',   toast:'toastMedal',   grown2:'grown2.medal', reset:'reset.medal', resetConfirm:'resetConfirm.medal'}
};
const reward = ()=>REWARD[band()]||REWARD.little;
const RW_V = '20261209-r18';
function rewardIcon(s, i, got){
  const r=reward();
  if(r.kind==='gem' || r.kind==='medal'){
    const [w,h] = r.kind==='gem' ? [200,200] : [240,480];
    return `<img class="k-rw k-rwimg k-${r.kind}" src="kids/rewards/${r.kind}-${s.id}${got?'':'-grey'}.webp?v=${RW_V}" alt="" aria-hidden="true" width="${w}" height="${h}" decoding="async">`;
  }
  return `<span class="k-rw k-stk" aria-hidden="true">${s.emoji}</span>`;
}

// ---------- home ----------
function viewHome(){
  const stories=K.stories.map(loc);
  const total=K.stories.reduce((n,s)=>n+starCount(s.id),0);
  const stickers=K.stories.filter(s=>starCount(s.id)===STAR_ACTS.length);
  return `<section class="k-home">
    <p class="k-brand"><img class="k-brand-ic" src="kids/scribelets-icon-64.png" srcset="kids/scribelets-icon-64.png 1x, kids/scribelets-icon-128.png 2x, kids/scribelets-icon-256.png 4x" width="32" height="32" alt="${E(T('logoAlt'))}" decoding="async"><span>Hive Scribe: <b>Scribelets</b></span></p>${T('contentNote')?`<p class="k-tip k-lang-note">${E(T('contentNote'))}</p>`:''}
    <h1 class="k-hello">${E(T('hello'))} 👋<br><span>${E(T('helloSub'))}</span></h1>
    ${P.band?'':`<p class="k-tip">${E(T('pickAgeTip'))}</p>`}
    <div class="k-bands" role="radiogroup" aria-label="${E(T('ageGroup'))}">${K.bands.map(b=>`<button role="radio" aria-checked="${b.id===band()}" data-band="${b.id}"><span class="e">${b.emoji}</span><b>${E(bandName(b))}</b><small>${E(bandAges(b))}</small></button>`).join('')}</div>
    <h2 class="k-h2">${E(T('pickStory'))}</h2>
    <div class="k-grid">${stories.map(s=>`<a class="k-card" href="#kids/${s.id}" style="--c:${s.color}">${coverArt(s, '')}<span class="k-card-t"><b>${s.emoji} ${E(s.title)}</b><small>${E(R(s.ref.split(';')[0]))}</small>${stars(s.id)}</span></a>`).join('')}</div>
    <h2 class="k-h2 k-rw-h" id="kRewards">${E(T(reward().my))} <small>${total} ★</small></h2>
    <div class="k-stickers k-rewards" data-reward="${reward().kind}">${stories.map((s,i)=>{ const got=starCount(s.id)===STAR_ACTS.length; return `<span class="k-sticker k-reward${got?' got':''}" data-story="${s.id}" title="${E(s.title)}" aria-label="${E(T(got?reward().earned:reward().notYet,{title:s.title}))}">${rewardIcon(s,i,got)}</span>`; }).join('')}</div>
    <p class="k-small">${stickers.length?E(T(stickers.length>1?reward().haveN:reward().have1,{n:stickers.length}))+' ':''}${E(T(reward().earn))}</p>
    <details class="k-grown"><summary>${E(T('grownups'))}</summary>
      <p>${T('grown1')}</p>
      <p>${E(T(reward().grown2))}</p>
      <button class="k-btn ghost" data-reset>${E(T(reward().reset))}</button>
      <button class="k-btn ghost" data-export-progress>${E(({en:'Copy progress for a parent',es:'Copiar progreso para padres',fr:'Copier les progrès pour un parent'})[LANG()])}</button><textarea hidden readonly rows="5" data-progress-text aria-label="Scribelets progress export" style="width:100%;margin-top:10px"></textarea>
    </details>
  </section>`;
}
// ---------- story hub ----------
function viewHub(s){
  return `<section class="k-hub" style="--c:${s.color}">
    <div class="k-hero">${coverArt(s, s.title, true)}</div>
    <h1 class="k-h1">${s.emoji} ${E(s.title)}</h1>
    <p class="k-ref">${E(R(s.ref))}</p>
    <p class="k-big">${E(s.bigIdea[band()])}</p>
    <div class="k-acts">${ACTS.map(a=>`<a class="k-act" href="#kids/${s.id}/${a.id}"><span class="e">${a.emoji}</span><b>${E(T('act.'+a.id))}</b><small>${E(T('actSub.'+a.id))}</small>${STAR_ACTS.includes(a.id)?`<i class="${isDone(s.id,a.id)?'on':''}" aria-label="${E(T(isDone(s.id,a.id)?'starEarned':'noStar'))}">★</i>`:''}</a>`).join('')}</div>
  </section>`;
}
// ---------- read-aloud story ----------
function viewRead(s){
  return `<section class="k-read" style="--c:${s.color}">
    <div class="k-pagewrap" id="kPage"></div>
    <div class="k-ctrl noprint">
      <button class="k-round" data-pg="-1" aria-label="${E(T('prevPage'))}">◀</button>
      <button class="k-play" id="kPlay" aria-label="${E(T('readToMe'))}">${TTS.ok()?'🔊 '+E(T('readToMe')):'🔇 '+E(T('noVoice'))}</button>
      <button class="k-round" data-pg="1" aria-label="${E(T('nextPage'))}">▶</button>
    </div>
    <div class="k-dots" id="kDots"></div>
  </section>`;
}
function readInit(s){ readState={s, pg:0, playing:false, sent:0}; drawPage(); }
function drawPage(){
  const st=readState, s=st.s, n=s.pages.length, body=root.querySelector('#kPage');
  if(st.pg>=n){ // finish page: memory verse + star
    body.innerHTML=`<div class="k-finish"><h2 class="k-h1">${E(T('theEnd'))} 🎉</h2><p class="k-big">${E(s.bigIdea[band()])}</p>${verseCard(s)}
      <div class="k-row"><button class="k-btn" data-finish>⭐ ${E(T('finished'))}</button></div>
      <div class="k-row"><a class="k-btn ghost" href="#kids/${s.id}/quiz">${E(T('nextQuiz'))} ⭐</a><button class="k-btn ghost" data-open-bible="${s.open}">${E(T('readInBible'))}</button></div></div>`;
  } else {
    const p=s.pages[st.pg]; const sents=splitSentences(p.t[band()]);
    st.sents=sents;
    body.innerHTML=`<div class="k-art">${pageArt(p, T('pageAlt',{title:s.title,n:st.pg+1}), s, st.pg)}</div>
      <p class="k-label">${E(T('retelling',{ref:R(s.ref),n:st.pg+1,total:n}))}</p>
      <p class="k-text" id="kText">${sentenceHTML(sents)}</p>`;
    preloadArt(s, st.pg+1);
  }
  root.querySelector('#kDots').innerHTML=[...Array(n+1)].map((_,i)=>`<span class="${i===st.pg?'on':''}${i===n?' end':''}"></span>`).join('');
  root.querySelectorAll('[data-pg]').forEach(b=>{ b.disabled = (+b.dataset.pg<0 && st.pg===0) || (+b.dataset.pg>0 && st.pg>=n); });
  playBtn();
}
function playBtn(){ const b=root.querySelector('#kPlay'); if(!b||!TTS.ok()) return; const st=readState; const atEnd=st.pg>=st.s.pages.length;
  b.disabled=atEnd; b.textContent=st.playing?'⏸ '+T('pause'):(st.sent>0?'▶ '+T('keepReading'):'🔊 '+T('readToMe')); b.setAttribute('aria-pressed',st.playing); }
function hilite(si, c){
  const t=root.querySelector('#kText'); if(!t) return;
  t.querySelectorAll('.k-s.on,.k-w.on').forEach(x=>x.classList.remove('on'));
  const sEl=t.querySelector(`.k-s[data-s="${si}"]`); if(!sEl) return; sEl.classList.add('on');
  if(c!=null){ let best=null; sEl.querySelectorAll('.k-w').forEach(w=>{ if(+w.dataset.c<=c) best=w; }); if(best) best.classList.add('on'); }
}
function readPlay(){
  const st=readState; if(!st) return;
  if(st.playing){ st.playing=false; TTS.stop(); playBtn(); return; }   // pause = stop and remember the sentence
  st.playing=true; playBtn();
  const run=()=>{ TTS.run(st.sents, st.sent, {
    start:i=>{ st.sent=i; hilite(i); },
    word:(i,c)=>hilite(i,c),
    done:()=>{ if(!st.playing) return; st.sent=0;
      if(st.pg < st.s.pages.length-1){ st.pg++; drawPage(); setTimeout(()=>{ if(st.playing&&readState===st) run(); },500); }
      else { st.playing=false; st.pg++; drawPage(); } }
  }); };
  run();
}
// ---------- quiz ----------
function viewQuiz(s){ return `<section class="k-quiz" style="--c:${s.color}"><div id="kQuiz"></div></section>`; }
let Q=null;
function shuffle(a){ a=a.slice(); for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; }
function quizInit(s){ const qs=s.quiz.filter(q=>q.lv<=lvMax()).slice(0,5);
  Q={s, qs:qs.map(q=>({q:q.q, why:q.why, opts:shuffle(q.a.map((t,i)=>({t, ok:i===q.ok})))})), i:0, right:0, answered:false}; drawQ(); }
function drawQ(){
  const box=root.querySelector('#kQuiz'); const s=Q.s;
  if(Q.i>=Q.qs.length){
    const best=Math.max(P.quiz[s.id]||0, Q.right); P.quiz[s.id]=best; save(); starToast(s.id,'quiz');
    box.innerHTML=`<div class="k-qend"><div class="k-trophy">${Q.right===Q.qs.length?'🏆':'🌟'}</div><h2 class="k-h1">${E(T('youGot',{n:Q.right,total:Q.qs.length}))}</h2>
      <p class="k-big">${E(T(Q.right===Q.qs.length?'quizPerfect':'quizTry'))}</p>
      <div class="k-row"><button class="k-btn" data-requiz>${E(T('playAgain'))}</button><a class="k-btn ghost" href="#kids/${s.id}/song">${E(T('nextSong'))} 🎵</a></div></div>`;
    return;
  }
  const q=Q.qs[Q.i];
  box.innerHTML=`<p class="k-label">${E(T('question',{n:Q.i+1,total:Q.qs.length}))} · ${stars0(Q.right)}</p>
    <h2 class="k-q">${E(q.q)} ${TTS.ok()?`<button class="k-say" data-say-q aria-label="${E(T('sayQuestion'))}">🔊</button>`:''}</h2>
    <div class="k-opts">${q.opts.map((o,i)=>`<button class="k-opt" data-opt="${i}">${E(o.t)}</button>`).join('')}</div>
    <div class="k-fb" id="kFb" aria-live="polite"></div>`;
  Q.answered=false;
  if(band()==='little' && TTS.ok()) TTS.say(q.q);
}
function stars0(n){ return '⭐'.repeat(n)||'☆'; }
function answer(i){
  if(Q.answered) return; Q.answered=true; const q=Q.qs[Q.i], o=q.opts[i];
  root.querySelectorAll('.k-opt').forEach((b,j)=>{ b.disabled=true; if(q.opts[j].ok) b.classList.add('ok'); else if(j===i) b.classList.add('no'); });
  if(o.ok) Q.right++;
  const fb=root.querySelector('#kFb');
  fb.innerHTML=`<p class="${o.ok?'yes':'not'}">${o.ok?E(T('yes'))+' 🎉':E(T('goodTry',{a:q.opts.find(x=>x.ok).t}))}</p><p class="k-why">${E(q.why)}</p><button class="k-btn" data-nextq>${E(T(Q.i+1<Q.qs.length?'nextQ':'seeStars'))} ▶</button>`;
  if(TTS.ok() && band()==='little'){ const ui=(l10n()||{}).ui||{}; TTS.say(o.ok?(ui.ttsYes||'Yes! Great job!'):(ui.ttsTry||'Good try!')); }
}
// ---------- memory verse song ----------
function verseCard(s){ const v=s.verse; const short=band()==='little'&&v.short;
  return `<figure class="k-verse"><blockquote>${E(short?v.short:v.text)}</blockquote><figcaption>${E(R(v.ref))}${short||v.part?' '+E(T('part')):''} · ${E(bibleLabel())}</figcaption></figure>`; }
function viewSong(s){
  const sg=s.song;
  return `<section class="k-song" style="--c:${s.color}">
    <h1 class="k-h1">🎵 ${E(sg.title)}</h1>
    ${verseCard(s)}
    <div class="k-beat" id="kBeat" aria-hidden="true">${[0,1,2,3].map(i=>`<span data-b="${i}"></span>`).join('')}</div>
    <div class="k-row noprint"><button class="k-btn" id="kSong" data-song>▶ ${E(T('startChant'))}</button>
      <label class="k-chk"><input type="checkbox" id="kSongVoice" ${TTS.ok()?'':'disabled'}> ${E(T('singVoice'))}</label>
      <label class="k-chk">${E(T('speed'))} <select id="kTempo"><option value="0.8">${E(T('slow'))}</option><option value="1" selected>${E(T('normal'))}</option><option value="1.2">${E(T('fast'))}</option></select></label></div>
    <ol class="k-lyrics" id="kLyrics">${sg.lines.map((l,i)=>`<li data-l="${i}" class="${l.verse?'v':''}">${E(l.t)}</li>`).join('')}</ol>
    <p class="k-small">${T('songNote')}</p>
  </section>`;
}
function songToggle(s){
  const btn=root.querySelector('#kSong');
  if(songTimer){ clearTimeout(songTimer); songTimer=null; TTS.stop(); btn.textContent='▶ '+T('startChant'); root.querySelectorAll('#kLyrics li').forEach(li=>li.classList.remove('on')); return; }
  const sg=s.song, voice=root.querySelector('#kSongVoice').checked, tempo=+root.querySelector('#kTempo').value||1;
  const ms=60000/(sg.beat*tempo); let line=0, beat=0;
  btn.textContent='⏹ '+T('stop');
  const step=()=>{
    const lis=root.querySelectorAll('#kLyrics li'); if(!lis.length){ songTimer=null; return; }
    if(line>=sg.lines.length){ songTimer=null; btn.textContent='▶ '+T('startChant'); lis.forEach(li=>li.classList.remove('on')); starToast(s.id,'song'); return; }
    if(beat===0){ lis.forEach((li,i)=>li.classList.toggle('on',i===line)); { const r=lis[line].getBoundingClientRect(); if(r.bottom>innerHeight-90||r.top<80) lis[line].scrollIntoView({block:'center',behavior:'smooth'}); } if(voice) TTS.say(sg.lines[line].t.replace(/\([^)]*\)/g,'')); }
    root.querySelectorAll('#kBeat span').forEach((d,i)=>d.classList.toggle('on',i===beat));
    tick(beat===0);
    beat++; if(beat>=(sg.lines[line].b||4)){ beat=0; line++; }
    songTimer=setTimeout(step, ms);
  };
  step();
}
// ---------- family devotion ----------
function viewFamily(s){
  const f=s.family;
  return `<section class="k-family" style="--c:${s.color}">
    <h1 class="k-h1">🏠 ${E(T('act.family'))}</h1>
    <p class="k-ref">${E(s.title)} · ${E(R(s.ref))}</p>
    <div class="k-panel"><h3>1. ${E(T('fam.read'))}</h3><p>${T('fam.readBody',{ref:E(R(s.ref))})}</p>
      <div class="k-row"><a class="k-btn ghost" href="#kids/${s.id}/read">📖 ${E(T('openStory'))}</a><button class="k-btn ghost" data-open-bible="${s.open}">${E(T('openRef',{ref:R(s.ref.split(/[;,]/)[0])}))}</button></div></div>
    <div class="k-panel"><h3>2. ${E(T('bigIdea'))}</h3><p class="k-big">${E(s.bigIdea[band()])}</p></div>
    <div class="k-panel"><h3>3. ${E(T('fam.talk'))}</h3><ol class="k-list">${f.talk.map(t=>`<li>${E(t)}</li>`).join('')}</ol></div>
    <div class="k-panel"><h3>4. ${E(T('fam.do'))}</h3><p>${E(f.doIt)}</p></div>
    <div class="k-panel"><h3>5. ${E(T('memoryVerse'))}</h3>${verseCard(s)}</div>
    <div class="k-panel"><h3>6. ${E(T('fam.pray'))}</h3><p class="k-prayer">${E(f.prayer)}</p>${TTS.ok()?`<button class="k-btn ghost" data-say-prayer>🔊 ${E(T('readPrayer'))}</button>`:''}</div>
    <div class="k-row"><button class="k-btn" data-family-done>✅ ${E(T('famDone'))}</button></div>
  </section>`;
}
// ---------- Sunday school lesson kit (printable) ----------
function viewLesson(s){
  const L=s.lesson, b=K.bands.find(x=>x.id===band());
  return `<section class="k-lesson" style="--c:${s.color}">
    <div class="k-row noprint"><button class="k-btn" data-print>🖨️ ${E(T('print'))}</button><span class="k-small">${T('printNote',{ages:E(bandAges(b))})}</span></div>
    <article class="k-sheet">
      <div class="k-sheet-h"><img class="k-sheet-ic" src="kids/scribelets-icon-128.png" srcset="kids/scribelets-icon-64.png 1x, kids/scribelets-icon-128.png 2x, kids/scribelets-icon-256.png 4x" width="44" height="44" alt="${E(T('logoAlt'))}" decoding="async"><div><div class="k-kicker">Hive Scribe: Scribelets · ${E(T('kitKicker'))}</div><h1 class="k-h1">${s.emoji} ${E(s.title)}</h1><p class="k-ref">${E(R(s.ref))} · ${E(bandAges(b))}</p></div></div>
      <div class="k-sec"><h3>${E(T('kit.aim'))}</h3><p>${E(L.aim)}</p></div>
      <div class="k-sec"><h3>${E(T('memoryVerse'))}</h3>${verseCard(s)}</div>
      <div class="k-sec"><h3>${E(T('kit.opening'))}</h3><p>${E(L.opening)}</p></div>
      <div class="k-sec"><h3>${E(T('kit.bibleReading'))}</h3><p>${E(L.read)}</p></div>
      <div class="k-sec"><h3>${E(T('kit.story',{ages:bandAges(b)}))}</h3><ol class="k-list">${s.pages.map(p=>`<li>${E(p.t[band()])}</li>`).join('')}</ol></div>
      <div class="k-sec"><h3>${E(T('kit.activity',{title:L.activity.title}))}</h3><p><b>${E(T('kit.need'))}</b> ${L.activity.materials.map(E).join(' · ')}</p><ol class="k-list">${L.activity.steps.map(x=>`<li>${E(x)}</li>`).join('')}</ol></div>
      <div class="k-sec"><h3>${E(T('kit.discussion'))}</h3><ol class="k-list">${L.discuss.map(x=>`<li>${E(x)}</li>`).join('')}</ol></div>
      <div class="k-sec"><h3>${E(T('bigIdea'))}</h3><p>${E(s.bigIdea[band()])}</p></div>
      <div class="k-sec"><h3>${E(T('kit.closing'))}</h3><p>${E(L.close)}</p><p><b>${E(T('kit.prayer'))}</b> ${E(s.family.prayer)}</p></div>
      <div class="k-sec"><h3>${E(T('kit.takeHome'))}</h3><ol class="k-list">${s.family.talk.map(x=>`<li>${E(x)}</li>`).join('')}</ol></div>
      <div class="k-sheet-f">${E(T('kitFooter'))}</div>
    </article>
  </section>`;
}

// ===================== events =====================
function onClick(e){
  const t=e.target.closest('button,a'); if(!t||!root.contains(t)) return;
  const s=cur.sid&&storyById(cur.sid);
  if(t.id==='kExit'){ exitClick(e); return; }
  if(t.id==='kBack'){ go(cur.act?`#kids/${cur.sid}`:'#kids'); return; }
  if(t.id==='kBandBtn'){ go('#kids'); setTimeout(()=>{ const b=root.querySelector('.k-bands [aria-checked=true]'); if(b) b.focus(); },50); return; }
  if(t.dataset.band){ P.band=t.dataset.band; save(); render(); const b=root.querySelector(`.k-bands [data-band="${P.band}"]`); if(b) b.focus(); return; }
  if(t.hasAttribute('data-export-progress')){ const done={},quiz={}; for(const story of K.stories){const id=story.id;for(const act of STAR_ACTS){if(isDone(id,act))(done[id]||(done[id]={}))[act]=1;}if(Number.isInteger(P.quiz[id])&&P.quiz[id]>=0&&P.quiz[id]<=5)quiz[id]=P.quiz[id];}const box=root.querySelector('[data-progress-text]');box.value=JSON.stringify({format:'codex-hive-scribelets-progress',version:1,progress:{band:P.band,done,quiz}});box.hidden=false;box.focus();box.select();return; }
  if(t.hasAttribute('data-reset')){ if(confirm(T(reward().resetConfirm))){ P={band:P.band,done:{},quiz:{}}; save(); render(); } return; }
  if(t.dataset.pg && readState){ const st=readState; const was=st.playing; st.playing=false; TTS.stop(); st.sent=0; st.pg=Math.max(0,Math.min(st.s.pages.length, st.pg+(+t.dataset.pg))); drawPage(); if(was && st.pg<st.s.pages.length) readPlay(); return; }
  if(t.id==='kPlay'){ readPlay(); return; }
  if(t.hasAttribute('data-finish') && s){ starToast(s.id,'read'); t.disabled=true; t.textContent='⭐ '+T('starSaved'); return; }
  if(t.dataset.openBible){ const ref=t.dataset.openBible; exit(); setTimeout(()=>{ location.hash='#'+ref; },30); return; }
  if(t.dataset.opt!=null && Q){ answer(+t.dataset.opt); return; }
  if(t.hasAttribute('data-nextq') && Q){ Q.i++; drawQ(); return; }
  if(t.hasAttribute('data-requiz') && s){ quizInit(s); return; }
  if(t.hasAttribute('data-say-q') && Q){ TTS.say(Q.qs[Q.i].q); return; }
  if(t.hasAttribute('data-song') && s){ songToggle(s); return; }
  if(t.hasAttribute('data-say-prayer') && s){ TTS.say(s.family.prayer); return; }
  if(t.hasAttribute('data-family-done') && s){ starToast(s.id,'family'); t.disabled=true; t.textContent='✅ '+T('starSaved'); return; }
  if(t.hasAttribute('data-print')){ window.print(); return; }
}
addEventListener('hashchange', ()=>{ if(route()||isOpen()) render(); });
addEventListener('keydown', e=>{ if(e.key==='Escape' && isOpen() && !e.defaultPrevented){ const r=route(); if(r&&r.sid) go(r.act?`#kids/${r.sid}`:'#kids'); } });

// Keep the main app's deep-link sync from overwriting #kids while Kids Mode is open.
if(window.HSP && typeof HSP.sync==='function'){ const orig=HSP.sync; HSP.sync=function(){ if(isOpen() || route()) return; return orig.apply(this, arguments); }; }

// Interface language changes (English/Español/Français): rebuild the kids view with the new strings.
function onLang(){ LOC={}; if(!root) return; const open=isOpen(); stopAll(); root.remove(); root=null; if(open && route()) render(); }
K.onLang = onLang;
function boot(){
  // js/i18n.js calls window.hsAfterI18n after a language change; the main script defines it before this runs.
  const prev=window.hsAfterI18n; window.hsAfterI18n=function(){ if(typeof prev==='function') prev.apply(this,arguments); try{ onLang(); }catch(e){} };
  const b=document.getElementById('kidsBtn'); if(b) b.addEventListener('click', ()=>K.open());
  if(route()) render();
}
if(document.readyState==='loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
