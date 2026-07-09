const fs = require('fs');
const s = fs.readFileSync('temp_chunk8128.js', 'utf8');
let idx = 0;
while ((idx = s.indexOf('/doosan/', idx)) !== -1) {
  console.log(s.slice(Math.max(0, idx - 150), idx + 250));
  console.log('---');
  idx += 8;
}
