const fs = require('fs');
const s = fs.readFileSync('temp_game.js', 'utf8');
const idx = s.indexOf('23243:function');
console.log('23243 idx', idx);
if (idx >= 0) console.log(s.slice(idx, idx + 2000));

const idx2 = s.indexOf('FIRST_LEAGUE');
console.log('\nFIRST_LEAGUE contexts:');
let pos = 0, c = 0;
while ((pos = s.indexOf('FIRST_LEAGUE', pos)) !== -1 && c < 5) {
  console.log(s.slice(Math.max(0, pos - 150), pos + 250));
  pos += 12; c++;
}
