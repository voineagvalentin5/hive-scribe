(function(root){'use strict';
const KEY='hiveScribe.kids.v1',FORMAT='codex-hive-scribelets-progress',BANDS=['','little','middle','big'],ACTS=['read','quiz','song','family'];
const own=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
const obj=o=>o!==null&&typeof o==='object'&&!Array.isArray(o);
function clean(o,ids){
 if(!obj(o)||!BANDS.includes(o.band)||!obj(o.done)||!obj(o.quiz))throw Error('Invalid progress structure.');
 const out={band:o.band,done:{},quiz:{}};
 for(const id of ids){
  if(own(o.done,id)){const d=o.done[id];if(!obj(d))throw Error('Invalid story completion.');for(const a of ACTS){if(own(d,a)){const n=d[a];if(!Number.isSafeInteger(n)||n<1)throw Error('Invalid completion marker.');(out.done[id]||(out.done[id]={}))[a]=n;}}}
  if(own(o.quiz,id)){const q=o.quiz[id];if(!Number.isInteger(q)||q<0||q>5)throw Error('Invalid quiz score.');out.quiz[id]=q;}
 }
 return out;
}
function decode(raw,ids){if(typeof raw!=='string'||raw.length>32768)throw Error('Progress text is too large.');const o=JSON.parse(raw);if(!obj(o)||o.format!==FORMAT||o.version!==1)throw Error('Not a Scribelets progress export.');return clean(o.progress,ids);}
function merge(current,incoming,ids){const a=clean(current,ids),b=clean(incoming,ids);const result={band:a.band||b.band,done:{},quiz:{}};for(const id of ids){for(const act of ACTS){const n=Math.max(a.done[id]?.[act]||0,b.done[id]?.[act]||0);if(n)(result.done[id]||(result.done[id]={}))[act]=n;}if(own(a.quiz,id)||own(b.quiz,id))result.quiz[id]=Math.max(a.quiz[id]||0,b.quiz[id]||0);}return result;}
function importLocal(storage,raw,ids){const incoming=decode(raw,ids);const current=JSON.parse(storage.getItem(KEY)||'{"band":"","done":{},"quiz":{}}');const result=merge(current,incoming,ids);storage.setItem(KEY,JSON.stringify(result));return result;}
const api={KEY,FORMAT,clean,decode,merge,importLocal};if(typeof module==='object'&&module.exports)module.exports=api;else root.HiveKidsProgress=api;
})(typeof window==='object'?window:globalThis);