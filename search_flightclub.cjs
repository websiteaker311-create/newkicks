const https = require('https');

function fetchHtml(url) {
  return new Promise((resolve, reject) => {
    https.get(url, { headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)' } }, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => resolve(data));
    }).on('error', reject);
  });
}

async function searchFlightclub(query) {
  const url = `https://www.flightclub.com/catalogsearch/result?q=${encodeURIComponent(query)}`;
  const html = await fetchHtml(url);
  const matches = [...html.matchAll(/https:\/\/image\.flightclub\.com\/[^"']+/g)];
  const urls = [...new Set(matches.map(m => m[0]))];
  console.log(query, urls.slice(0, 3));
}

async function run() {
  await searchFlightclub("Travis Scott Air Jordan 1 High Mocha");
  await searchFlightclub("Nike Dunk Low Panda");
}

run();
