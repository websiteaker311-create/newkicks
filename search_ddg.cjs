const https = require('https');

function fetchHtml(url) {
  return new Promise((resolve, reject) => {
    https.get(url, { headers: { 'User-Agent': 'Mozilla/5.0' } }, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => resolve(data));
    }).on('error', reject);
  });
}

async function searchDuckDuckGo(query) {
  const url = `https://html.duckduckgo.com/html/?q=${encodeURIComponent(query + " site:image.goat.com")}`;
  const html = await fetchHtml(url);
  const matches = [...html.matchAll(/https:\/\/image\.goat\.com\/[^"']+/g)];
  if(matches.length > 0) {
    console.log(query, matches[0][0]);
  } else {
    // Try stockx
    const url2 = `https://html.duckduckgo.com/html/?q=${encodeURIComponent(query + " site:images.stockx.com/images/")}`;
    const html2 = await fetchHtml(url2);
    const matches2 = [...html2.matchAll(/https:\/\/images\.stockx\.com\/images\/[^"']+/g)];
    if(matches2.length > 0) {
         console.log(query, matches2[0][0]);
    } else {
         console.log(query, 'Not found');
    }
  }
}

async function run() {
  await searchDuckDuckGo("Travis Scott Air Jordan 1 High Mocha");
  await searchDuckDuckGo("Air Jordan 4 Military Black");
  await searchDuckDuckGo("Nike Dunk Low Panda");
}

run();
