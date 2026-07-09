const fs = require('fs');
const s = fs.readFileSync('temp_chunk8128.js', 'utf8');

const keys = ['divCode', 'memberDiv', 'pitcher', 'batter', 'PITCH', 'BATT', 'getMemberLists', 'memberDiv'];
for (const k of keys) {
  let idx = 0, count = 0;
  while ((idx = s.indexOf(k, idx)) !== -1 && count < 5) {
    console.log(`\n--- ${k} @ ${idx} ---`);
    console.log(s.slice(Math.max(0, idx - 100), idx + 200));
    idx += k.length;
    count++;
  }
}
