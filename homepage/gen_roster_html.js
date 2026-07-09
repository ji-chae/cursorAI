const fs = require('fs');

const pitchers = JSON.parse(fs.readFileSync('roster_pitchers.json', 'utf8')).data.members;
const batters = JSON.parse(fs.readFileSync('roster_batters.json', 'utf8')).data.members;

const groups = [
  { title: '투수', players: pitchers.map(p => ({ ...p, pos: p.position.codeName })) },
  { title: '포수', players: batters.filter(p => p.position.codeId === 'CCER').map(p => ({ ...p, pos: p.position.codeName })) },
  { title: '내야수', players: batters.filter(p => p.position.codeId === 'IFLD').map(p => ({ ...p, pos: p.position.codeName })) },
  { title: '외야수', players: batters.filter(p => p.position.codeId === 'OFLD').map(p => ({ ...p, pos: p.position.codeName })) },
];

function card(p) {
  return `          <article class="player-card">
            <div class="player-card__number">${p.backNumber}</div>
            <div class="player-card__info">
              <h3>${p.korName}</h3>
              <p class="player-card__pos">${p.pos}</p>
              <p class="player-card__desc">${p.engName}</p>
            </div>
          </article>`;
}

let html = '';
for (const g of groups) {
  html += `        <div class="players__group">
          <h3 class="players__group-title">${g.title} <span>${g.players.length}명</span></h3>
          <div class="players__grid">
${g.players.map(card).join('\n')}
          </div>
        </div>\n`;
}

fs.writeFileSync('roster_html.txt', html, 'utf8');
