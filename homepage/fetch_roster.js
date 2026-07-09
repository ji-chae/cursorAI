const urls = [
  ['GET', 'https://www.doosanbears.com/doosan/member/lists?divCode=SQDTL&memberDiv=PCER'],
  ['POST', 'https://www.doosanbears.com/doosan/member/lists', { divCode: 'SQDTL', memberDiv: 'PCER' }],
  ['POST', 'https://www.doosanbears.com/api/doosan/member/lists', { divCode: 'SQDTL', memberDiv: 'PCER' }],
];

async function main() {
  for (const [method, url, body] of urls) {
    try {
      const opts = {
        method,
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json',
          'User-Agent': 'Mozilla/5.0',
          'Referer': 'https://www.doosanbears.com/member/pitchers',
        },
      };
      if (body) opts.body = JSON.stringify(body);
      const res = await fetch(url, opts);
      const text = await res.text();
      console.log('\n===', method, url, res.status, '===');
      console.log(text.slice(0, 500));
    } catch (e) {
      console.log('ERR', method, url, e.message);
    }
  }
}
main();
