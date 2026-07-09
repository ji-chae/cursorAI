const fs = require('fs');
const s = fs.readFileSync('temp_game.js', 'utf8');

const idx = s.indexOf('/game');
let pos = 0, count = 0;
while ((pos = s.indexOf('/game', pos)) !== -1 && count < 15) {
  console.log(s.slice(Math.max(0, pos - 80), pos + 120));
  console.log('---');
  pos += 5;
  count++;
}

const keys = ['getGame', 'schedule', 'gameDate', 'homeTeam', 'awayTeam', 'stadium', 'gameTime', 'useGame'];
for (const k of keys) {
  const i = s.indexOf(k);
  if (i >= 0) console.log('\n' + k + ':', s.slice(Math.max(0, i - 100), i + 200));
}
