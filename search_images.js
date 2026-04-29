const https = require('https');

function fetchJson(url) {
  return new Promise((resolve, reject) => {
    https.get(url, { headers: { 'User-Agent': 'Mozilla/5.0' } }, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try { resolve(JSON.parse(data)); } catch (e) { resolve(null); }
      });
    }).on('error', reject);
  });
}

async function searchWiki(query) {
  const url = `https://en.wikipedia.org/w/api.php?action=query&prop=pageimages&format=json&piprop=original&titles=${encodeURIComponent(query)}`;
  const res = await fetchJson(url);
  if (res && res.query && res.query.pages) {
    const pages = Object.values(res.query.pages);
    if (pages.length > 0 && pages[0].original) {
      console.log(query, pages[0].original.source);
    } else {
        console.log(query, 'Not found');
    }
  }
}

async function run() {
  await searchWiki("Air Jordan");
  await searchWiki("Nike Dunk");
}

run();
