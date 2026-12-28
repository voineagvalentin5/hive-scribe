const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const read = file => fs.readFileSync(path.join(__dirname, '..', file), 'utf8');
const sw = read('sw.js');
const index = JSON.parse(read('studies/index.json')).studies;
for (const id of ['red-sea','jordan-crossing','jericho']) {
  assert.equal(index.filter(s=>s.id===id).length,1);
  for (const lang of ['', 'es/', 'fr/']) {
    const article = JSON.parse(read('studies/'+id+'.json'));
    const file = 'studies/'+lang+id+'.json';
    assert.ok(sw.includes('"'+file+'"'));
    if(lang) for(const [key,value] of Object.entries(JSON.parse(read(file)).t)) {
      const parts=key.split('.'), last=parts.pop();
      const dest=parts.reduce((x,k)=>x[k],article);
      assert.equal(typeof dest[last],'string');
      dest[last]=value;
    }
    assert.equal(article.sections.length,3);
    for(const section of article.sections){
      const block=section.blocks[1];
      assert.equal(block.links[0][0],block.text);
      assert.match(block.links[0][1],/^(Exod|Josh)\.\d+\.\d+$/);
    }
  }
}
console.log('Three study routes, nine language versions and 27 passage labels passed');
