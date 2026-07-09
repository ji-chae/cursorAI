const fs = require('fs');

const WEEKDAYS = ['일', '월', '화', '수', '목', '금', '토'];
const STADIUM_NAMES = {
  잠실: '잠실야구장',
  고척: '고척스카이돔',
  창원: '창원NC파크',
  수원: '수원KT위즈파크',
  문학: '인천SSG랜더스필드',
  대구: '대구삼성라이온즈파크',
  사직: '사직야구장',
  광주: '광주-기아 챔피언스 필드',
  대전: '대전한화생명볼파크',
};

function loadGames(file) {
  const data = JSON.parse(fs.readFileSync(file, 'utf8')).data.gameInfos;
  return Object.values(data).flat();
}

function parseGames(games) {
  const today = '20260709';
  return games
    .filter(g => g.gameInfo.gameDate >= today)
    .sort((a, b) => a.gameInfo.gameDate.localeCompare(b.gameInfo.gameDate))
    .slice(0, 10);
}

const games = [
  ...parseGames(loadGames('schedule_july.json')),
  ...parseGames(loadGames('schedule_august.json')),
]
  .filter((g, i, arr) => arr.findIndex(x => x.gameId === g.gameId) === i)
  .sort((a, b) => a.gameInfo.gameDate.localeCompare(b.gameInfo.gameDate))
  .slice(0, 10);

function formatItem(game) {
  const { gameInfo, gameResult } = game;
  const date = gameInfo.gameBeginDate || gameInfo.gameDate;
  const d = new Date(date.length === 8 ? `${date.slice(0,4)}-${date.slice(4,6)}-${date.slice(6,8)}T12:00:00` : date);
  const month = `${d.getMonth() + 1}월`;
  const day = String(d.getDate());
  const weekday = WEEKDAYS[d.getDay()];
  const time = gameInfo.gameBeginDate
    ? gameInfo.gameBeginDate.slice(11, 16)
    : '미정';
  const place = STADIUM_NAMES[gameInfo.stadiumName] || gameInfo.stadiumName;
  const home = gameResult.homeTeam.teamName;
  const away = gameResult.awayTeam.teamName;
  const status = gameResult.status.codeName;

  return `          <div class="schedule__item">
            <div class="schedule__date">
              <span class="schedule__month">${month}</span>
              <span class="schedule__day">${day}</span>
              <span class="schedule__weekday">${weekday}</span>
            </div>
            <div class="schedule__match">
              <span class="schedule__home">${home}</span>
              <span class="schedule__vs">VS</span>
              <span class="schedule__away">${away}</span>
            </div>
            <div class="schedule__info">
              <span class="schedule__time">${time}</span>
              <span class="schedule__place">${place}</span>
              <span class="schedule__status">${status}</span>
            </div>
          </div>`;
}

const scheduleHtml = games.map(formatItem).join('\n');

const indexPath = 'index.html';
let html = fs.readFileSync(indexPath, 'utf8');

const start = html.indexOf('    <section class="schedule section" id="schedule">');
const end = html.indexOf('    <section class="news section section--dark" id="news">');
if (start === -1 || end === -1) throw new Error('schedule section not found');

const newSection = `    <section class="schedule section" id="schedule">
      <div class="container">
        <div class="section__header">
          <span class="section__tag">Schedule</span>
          <h2 class="section__title">2026 시즌 경기 일정</h2>
          <p class="section__subtitle">두산베어스 공식 1군 경기 일정 기준 · 7월 9일 이후 다가오는 경기</p>
        </div>
        <div class="schedule__list">
${scheduleHtml}
        </div>
        <p class="schedule__source">
          <a href="https://www.doosanbears.com/game/first" target="_blank" rel="noopener noreferrer">공식 경기 일정 전체 보기</a>
        </p>
      </div>
    </section>

`;

html = html.slice(0, start) + newSection + html.slice(end);
fs.writeFileSync(indexPath, html, 'utf8');
console.log('Updated schedule with', games.length, 'games');
