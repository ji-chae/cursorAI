const fs = require('fs');
const s = fs.readFileSync('temp_chunk8128.js', 'utf8');
const idx = s.indexOf('async function U2') !== -1 ? s.indexOf('async function U2') : s.indexOf('U2:function');
console.log('idx', idx);
console.log(s.slice(idx > 0 ? idx - 50 : 0, idx > 0 ? idx + 1200 : 2000));
