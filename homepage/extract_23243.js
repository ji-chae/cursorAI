const fs = require('fs');
const s = fs.readFileSync('temp_6515.js', 'utf8');
const idx = s.indexOf('23243:function');
console.log('idx', idx);
console.log(s.slice(idx, idx + 2500));
