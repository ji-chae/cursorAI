const fs = require('fs');
for (const f of fs.readdirSync('.')) {
  if (!f.startsWith('temp_') || !f.endsWith('.js')) continue;
  const s = fs.readFileSync(f, 'utf8');
  if (s.includes('23243') || s.includes('FIRST_LEAGUE') || s.includes('/game/')) {
    console.log(f, {
      has23243: s.includes('23243'),
      hasFIRST: s.includes('FIRST_LEAGUE'),
      hasGamePath: s.includes('/game/'),
    });
    const i = s.indexOf('FIRST_LEAGUE');
    if (i >= 0) console.log(s.slice(Math.max(0, i - 200), i + 400));
  }
}
