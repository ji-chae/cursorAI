const fs = require('fs');
const files = ['temp_pitchers.js', 'temp_4235.js', 'temp_1396.js', 'temp_chunk8128.js'];
for (const f of files) {
  const s = fs.readFileSync(f, 'utf8');
  const urls = [...s.matchAll(/["'`](\/[^"'`]{3,80})["'`]/g)].map(m => m[1]);
  const apis = [...new Set(urls.filter(u => /api|member|player|pitch|batter|coach/i.test(u)))];
  console.log('\n' + f + ':');
  console.log(apis.join('\n') || '(none)');
  const korean = [...s.matchAll(/[\uac00-\ud7a3]{2,10}/g)].map(m => m[0]);
  const names = [...new Set(korean)].filter(n => /투수|포수|외야|내야|감독|코치/.test(n) || n.length <= 4);
  if (names.length) console.log('korean:', names.slice(0, 30).join(', '));
}
