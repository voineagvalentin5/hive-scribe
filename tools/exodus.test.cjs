const assert = require('node:assert/strict');
const study = require('../studies/exodus-ten-plagues.json');
const catalog = require('../studies/index.json').studies.filter(s=>s.id===study.id);
const books = require('../data/index.json').books;
assert.equal(catalog.length,1);
assert.equal(catalog[0].lessons,10);
assert.equal(study.lessons.length,10);
let count=0;
study.lessons.forEach((l,i)=>{
  assert.equal(l.id,String(i+1));
  assert.equal(l.questions.length,3);
  assert.ok(l.readingSections.some(s=>s.fold));
  assert.equal(l.readingSections.filter(s=>s.context).length,1);
  assert.deepEqual(l.readingSections.slice(-2).map(s=>s.heading),['This week','Pray together']);
  for(const {ref,note} of l.verses){
    const [,book,c,start,end=start]=/^(\w+)\.(\d+)\.(\d+)(?:-(\d+))?$/.exec(ref);
    assert.ok(note && +start>=1 && +end>=+start && +end<=books.find(b=>b.id===book).ch[c-1].n,ref);
    count++;
  }
});
assert.ok(require('node:fs').readFileSync(__dirname+'/../sw.js','utf8').includes('studies/'+catalog[0].file));
console.log('10 sessions and '+count+' valid passage ranges');
