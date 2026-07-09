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

let rosterHtml = '';
for (const g of groups) {
  rosterHtml += `        <div class="players__group">
          <h3 class="players__group-title">${g.title} <span>${g.players.length}명</span></h3>
          <div class="players__grid">
${g.players.map(card).join('\n')}
          </div>
        </div>\n`;
}

const indexPath = 'index.html';
let html = fs.readFileSync(indexPath, 'utf8');

const start = html.indexOf('    <section class="players section section--dark" id="players">');
const end = html.indexOf('    <section class="schedule section" id="schedule">');
if (start === -1 || end === -1) throw new Error('players section not found');

const newSection = `    <section class="players section section--dark" id="players">
      <div class="container">
        <div class="section__header">
          <span class="section__tag">Roster</span>
          <h2 class="section__title">2026 시즌 선수단</h2>
          <p class="section__subtitle">두산베어스 공식 홈페이지 등록 선수 기준 · 투수 ${pitchers.length}명 · 타자 ${batters.length}명</p>
        </div>
${rosterHtml}      </div>
    </section>

`;

html = html.slice(0, start) + newSection + html.slice(end);
fs.writeFileSync(indexPath, html, 'utf8');
console.log('Updated index.html');
