const fs = require('fs');
const html = fs.readFileSync('temp_game.html', 'utf8');
const chunks = [...html.matchAll(/\/_next\/static\/chunks\/[^"']+\.js/g)].map(m => m[0]);
console.log(chunks.join('\n'));
