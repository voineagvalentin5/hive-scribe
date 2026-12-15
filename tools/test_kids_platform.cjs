const assert=require('node:assert/strict');
const test=require('node:test');
const c=require('../kids-platform/curriculum.js');
const p=require('../kids-platform/progress.js');
const ids=['creation','noah'],empty={band:'',done:{},quiz:{}};
const wrap=x=>JSON.stringify({format:p.FORMAT,version:1,progress:x});
test('five short vowel units, forty unique three-letter words',()=>{assert.equal(c.units.length,5);assert.equal(c.words.length,40);assert.equal(new Set(c.words).size,40);for(const u of c.units){assert.equal(u.words.length,8);for(const w of u.words){assert.match(w,/^[a-z]{3}$/);assert.equal(w[1],u.id);}}});
test('migration preserves higher quiz and existing age band, unions achievements',()=>{const a={band:'big',done:{creation:{read:42}},quiz:{creation:5}};const b={band:'little',done:{creation:{read:1,quiz:1},noah:{song:1}},quiz:{creation:2,noah:4}};assert.deepEqual(p.merge(a,b,ids),{band:'big',done:{creation:{read:42,quiz:1},noah:{song:1}},quiz:{creation:5,noah:4}});});
test('empty destination adopts age band; repeated imports are idempotent',()=>{const b={band:'middle',done:{noah:{read:1}},quiz:{noah:0}};const first=p.merge(empty,b,ids);assert.deepEqual(first,b);assert.deepEqual(p.merge(first,b,ids),first);});
test('malformed, oversized and wrong-version inputs rejected',()=>{for(const s of ['{}','x'.repeat(32769),'{',wrap({band:'bad',done:{},quiz:{}}),wrap({band:'',done:{creation:{read:-1}},quiz:{}}),wrap({band:'',done:{},quiz:{creation:6}})])assert.throws(()=>p.decode(s,ids));});
test('unknown fields and prototype keys are not transferred',()=>{const x=JSON.parse('{"band":"","done":{"__proto__":{"read":1},"creation":{"read":1,"private":"x"}},"quiz":{},"name":"private"}');assert.deepEqual(p.decode(wrap(x),ids),{band:'',done:{creation:{read:1}},quiz:{}});assert.equal({}.read,undefined);});
test('storage import writes once only after validation',()=>{let value=null,writes=0;const storage={getItem:()=>value,setItem:(k,v)=>{assert.equal(k,p.KEY);writes++;value=v;}};assert.throws(()=>p.importLocal(storage,'{}',ids));assert.equal(writes,0);p.importLocal(storage,wrap({band:'little',done:{creation:{read:1}},quiz:{}}),ids);assert.equal(writes,1);assert.equal(JSON.parse(value).done.creation.read,1);value='invalid';assert.throws(()=>p.importLocal(storage,wrap(empty),ids));assert.equal(writes,1);});

const reading=require('../kids-platform/reading.js');
test('alphabet has all 26 unique letters and distinct choices',()=>{assert.equal(reading.alphabet.map(a=>a.letter).join(''),'abcdefghijklmnopqrstuvwxyz');for(let i=0;i<26;i++){const choices=reading.choices(i);assert.equal(new Set(choices).size,3);assert.ok(choices.includes(reading.alphabet[i].letter));}});
test('advanced tiles form 16 unique targets and preserve sound pairs',()=>{const words=reading.levels.flatMap(l=>l.words);assert.equal(words.length,16);assert.equal(new Set(words.map(w=>w.join(''))).size,16);for(const parts of words){const copy=parts.slice(),tiles=reading.scramble(parts);assert.deepEqual(tiles.slice().sort(),parts.slice().sort());assert.notEqual(tiles.join(''),parts.join(''));assert.deepEqual(parts,copy);}assert.deepEqual(reading.levels[0].words[0],['sh','i','p']);});

const d=require('../kids-platform/discovery.js');
test('30 math challenges have unique answer options and correct solutions',()=>{for(const m of d.mathModes)for(let i=0;i<m.size;i++){const q=d.math(m.id,i);assert.equal(new Set(q.choices).size,3);assert.ok(q.choices.includes(q.answer));assert.equal(q.answer,m.id==='count'?q.a:m.id==='add'?q.a+q.b:q.a===q.b?'=':q.a>q.b?'>':'<');}});
test('shadow geometry decreases with sun angle and gives unit shadow at 45 degrees',()=>{assert.ok(Math.abs(d.shadow(45)-1)<1e-12);for(let a=15;a<80;a++)assert.ok(d.shadow(a)>d.shadow(a+1));assert.throws(()=>d.shadow(0));});
test('buoyancy threshold and 26 tracing targets',()=>{assert.equal(d.floats(.5),'floats');assert.equal(d.floats(1),'neutral');assert.equal(d.floats(1.5),'sinks');assert.throws(()=>d.floats(-1));assert.equal(d.letters.join(''),'ABCDEFGHIJKLMNOPQRSTUVWXYZ');});
