const fs = require('fs');
const s = fs.readFileSync('temp_chunk8128.js', 'utf8');

// Find fetch/axios patterns
const patterns = [
  /fetch\(([^)]+)\)/g,
  /axios\.[a-z]+\(([^)]+)\)/g,
  /baseURL[^,]+,\s*["']([^"']+)["']/g,
  /["']([^"']*\/api[^"']*)["']/g,
  /memberType|playerType|backNumber|backNo|playerName|playerNm|korName|engName|position|posName/gi,
];

for (const p of patterns) {
  const matches = [...s.matchAll(p)].map(m => m[1] || m[0]);
  if (matches.length) {
    console.log('\nPattern', p, ':\n', [...new Set(matches)].slice(0, 30).join('\n'));
  }
}

// dump context around "member/lists"
const idx = s.indexOf('member/lists');
if (idx >= 0) {
  console.log('\nContext around member/lists:\n', s.slice(Math.max(0, idx - 200), idx + 400));
}
