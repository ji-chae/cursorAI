const fs = require('fs');
const files = ['temp_game.js', 'temp_chunk8128.js'];
for (const f of files) {
  if (!fs.existsSync(f)) continue;
  const s = fs.readFileSync(f, 'utf8');
  const apis = [...s.matchAll(/["'`]\/[^"'`]{3,60}["'`]/g)].map(m => m[0].slice(1,-1))
    .filter(u => /game|match|schedule|calendar/i.test(u));
  console.log('\n' + f + ':');
  console.log([...new Set(apis)].join('\n') || '(none)');
  
  const fn = [...s.matchAll(/async function (get[A-Za-z]+)/g)].map(m => m[1]);
  if (fn.length) console.log('funcs:', [...new Set(fn)].join(', '));
  
  const ctx = s.indexOf('useGame');
  if (ctx >= 0) console.log('useGame ctx:', s.slice(ctx, ctx + 500));
}
