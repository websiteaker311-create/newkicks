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

async function searchSneaks(query) {
  // Try another free api if possible, or just mock we don't have one
  const url = `https://api.thesneakerdatabase.com/v1/sneakers?limit=1&name=${encodeURIComponent(query)}`;
  const res = await fetchJson(url);
  console.log(query, res);
}

searchSneaks("Travis Scott");
