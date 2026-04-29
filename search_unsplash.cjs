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

async function searchUnsplash(query) {
  const url = `https://unsplash.com/s/photos/${encodeURIComponent(query)}`;
  const html = await fetchHtml(url);
  // Unsplash images are in <img src="https://images.unsplash.com/photo-...">
  const matches = [...html.matchAll(/https:\/\/images\.unsplash\.com\/photo-[a-zA-Z0-9\-]+/g)];
  const urls = [...new Set(matches.map(m => m[0]))];
  console.log(query, urls.slice(0, 3));
}

async function run() {
  await searchUnsplash("Travis Scott sneaker");
  await searchUnsplash("Jordan 1 High Mocha");
  await searchUnsplash("Nike Dunk Panda");
  await searchUnsplash("Jordan 4 Oreo");
  await searchUnsplash("Jordan 4 military");
  await searchUnsplash("Off-White Chicago");
  await searchUnsplash("Air Force 1 blue");
}

run();
