const fs = require('fs');
const s = fs.readFileSync('temp_game.js', 'utf8');
// list all module IDs in this chunk
const mods = [...s.matchAll(/,(\d{4,5}):function/g)].map(m => m[1]);
console.log('modules:', mods.join(', '));

for (const id of mods) {
  const re = new RegExp(id + ':function\\(e,a,t\\)\\{(.{0,800})');
  const m = s.match(re);
  if (m && /game|Game|FIRST|U2|fetch|query/i.test(m[1])) {
    console.log('\n===', id, '===');
    console.log(m[1]);
  }
}
