const fs = require('fs');
const s = fs.readFileSync('temp_game.js', 'utf8');

// Find module 15846
const m = s.match(/15846:function\(e,a,t\)\{([\s\S]*?)\},\d+:/);
if (m) console.log('15846:', m[1].slice(0, 1500));

const m2 = s.match(/66515:function\(e,a,t\)\{([\s\S]*?)\},\d+:/);
if (m2) console.log('\n66515:', m2[1].slice(0, 1500));

const m3 = s.match(/35736:function\(e,a,t\)\{([\s\S]*?)\},\d+:/);
if (m3) console.log('\n35736:', m3[1].slice(0, 1500));

// search getGame patterns
for (const pat of ['getGame', 'game/list', 'gameList', 'firstGame', '/game', 'queryKey']) {
  let i = 0, c = 0;
  while ((i = s.indexOf(pat, i)) !== -1 && c < 3) {
    console.log('\n---', pat, '---');
    console.log(s.slice(Math.max(0, i - 120), i + 200));
    i += pat.length; c++;
  }
}
