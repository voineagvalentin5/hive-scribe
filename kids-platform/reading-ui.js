(function(){'use strict';
const R=window.HiveKidsReading,C=window.HiveKidsCurriculum,root=document.getElementById('reading'),body=document.getElementById('readingExercise'),feedback=document.getElementById('readingStatus');
const key='hiveKids.reading.v1',validWords=R.levels.flatMap(l=>l.words.map(w=>w.join('')));
let saved={letters:[],words:[]};try{const x=JSON.parse(localStorage.getItem(key)||'{}');saved={letters:Array.isArray(x.letters)?[...new Set(x.letters.filter(s=>R.alphabet.some(a=>a.letter===s)))]:[],words:Array.isArray(x.words)?[...new Set(x.words.filter(s=>validWords.includes(s)))]:[]};}catch(e){}
let mode='alphabet',index=0,chosen=[],complete=false;
function save(){try{localStorage.setItem(key,JSON.stringify(saved));}catch(e){}dashboard();}
function el(tag,text,cls){const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n;}
function btn(text,fn,cls){const b=el('button',text,cls);b.type='button';b.addEventListener('click',fn);return b;}
function speak(text){const s=window.speechSynthesis,v=s?.getVoices().find(x=>x.localService===true&&/^en/i.test(x.lang));if(!v||!window.SpeechSynthesisUtterance){feedback.textContent='Ask a grown-up to say the example aloud.';return;}s.cancel();const u=new SpeechSynthesisUtterance(text);u.voice=v;u.lang=v.lang;u.rate=.8;s.speak(u);}
function next(count){index=(index+1)%count;chosen=[];complete=false;feedback.textContent='';render();}
function award(kind,value){if(!saved[kind].includes(value)){saved[kind].push(value);save();}}
function render(){
 body.replaceChildren();document.querySelectorAll('[data-reading-mode]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.readingMode===mode)));
 if(mode==='alphabet'){
 const a=R.alphabet[index];body.append(el('p',(index+1)+' of 26 letters','phonics-progress'),el('h2','Find the lowercase letter'),el('div',a.letter.toUpperCase(),'letter-hero'),el('p',a.sound+' · '+a.example,'unit-sound'),btn('Hear example word',()=>speak(a.example)));const pic=window.HiveKidsPicture?.(a.example);if(pic)body.append(pic);
 const row=el('div',undefined,'letters');for(const c of R.choices(index)){const b=btn(c,()=>{if(c!==a.letter){feedback.textContent='Try again. Match the uppercase letter.';return;}complete=true;award('letters',a.letter);feedback.textContent='Great! '+a.letter.toUpperCase()+' matches '+a.letter+'.';render();});b.disabled=complete;row.append(b);}body.append(row);
 body.append(el('p','Grown-ups: model the sound rather than the letter name. X uses an ending sound; Q is shown with U.','hint'));
 if(complete)body.append(btn('Next letter',()=>next(26),'primary'));
 }else{
 const l=R.levels.find(x=>x.id===mode),parts=l.words[index],word=parts.join(''),tiles=R.scramble(parts);
 body.append(el('p',(index+1)+' of '+l.words.length,'phonics-progress'),el('h2','Build: '+word),el('p',l.hint),btn('Hear the whole word',()=>speak(word)),el('div',chosen.map(i=>tiles[i]).join('')||'· · ·','word'));
 const pic=window.HiveKidsPicture?.(word);if(pic)body.append(pic);const row=el('div',undefined,'letters');tiles.forEach((part,i)=>{const b=btn(part,()=>{chosen.push(i);feedback.textContent='';render();});b.disabled=complete||chosen.includes(i);row.append(b);});body.append(row);
 const actions=el('div',undefined,'actions');const clear=btn('Clear',()=>{chosen=[];feedback.textContent='';render();});clear.disabled=complete;actions.append(clear);
 const check=btn('Check word',()=>{if(chosen.map(i=>tiles[i]).join('')!==word){feedback.textContent='Try again. Blend from left to right.';return;}complete=true;award('words',word);feedback.textContent='Great job! You built '+word+'.';render();},'primary');check.disabled=complete||chosen.length!==tiles.length;actions.append(check);if(complete)actions.append(btn('Next word',()=>next(l.words.length),'primary'));body.append(actions);
 }}
for(const [id,label] of [['alphabet','Alphabet'],...R.levels.map(l=>[l.id,l.name])]){const b=btn(label,()=>{mode=id;index=0;chosen=[];complete=false;feedback.textContent='';render();});b.dataset.readingMode=id;document.getElementById('readingModes').append(b);}
function dashboard(){let n=0;try{const v=JSON.parse(localStorage.getItem('hiveKids.phonics.v1')||'[]');if(Array.isArray(v))n=new Set(v.filter(w=>C.words.includes(w))).size;}catch(e){}let stars=0;try{const p=window.HSKids.progress();stars=window.HSKids.stories.reduce((sum,s)=>sum+['read','quiz','song','family'].filter(a=>!!p.done[s.id]?.[a]).length,0);}catch(e){}for(const [id,value,max] of [['dashLetters',saved.letters.length,26],['dashWords',n,C.words.length],['dashAdvanced',saved.words.length,validWords.length],['dashBible',stars,window.HSKids.stories.length*4]]){const box=document.getElementById(id);box.querySelector('strong').textContent=value+' / '+max;const bar=box.querySelector('progress');bar.max=max;bar.value=value;}}
function sync(){const active=location.hash==='#reading';root.hidden=!active;if(active)render();dashboard();}
document.getElementById('resetReading').addEventListener('click',()=>{if(confirm('Reset alphabet and advanced reading progress on this device?')){saved={letters:[],words:[]};mode='alphabet';index=0;chosen=[];complete=false;save();render();}});
window.addEventListener('hiveKidsProgressChanged',dashboard);window.addEventListener('hashchange',e=>{if(new URL(e.oldURL).hash==='#reading'&&window.speechSynthesis)window.speechSynthesis.cancel();sync();});sync();
})();