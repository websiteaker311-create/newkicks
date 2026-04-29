const https = require('https');

function checkUrl(url) {
  return new Promise((resolve) => {
    https.get(url, (res) => {
      resolve(res.statusCode);
    }).on('error', () => resolve(0));
  });
}

async function run() {
  const urls = [
    "https://images.stockx.com/360/Air-Jordan-1-Retro-High-Travis-Scott/Images/Air-Jordan-1-Retro-High-Travis-Scott/Lv2/img01.jpg?auto=compress&q=90&dpr=2&updated_at=1606317204&fit=fill&fm=webp",
    "https://images.stockx.com/360/Air-Jordan-1-Retro-Low-Travis-Scott/Images/Air-Jordan-1-Retro-Low-Travis-Scott/Lv2/img01.jpg",
    "https://images.stockx.com/360/Nike-Dunk-Low-Retro-White-Black/Images/Nike-Dunk-Low-Retro-White-Black/Lv2/img01.jpg",
    "https://images.stockx.com/360/Air-Jordan-4-Retro-White-Oreo/Images/Air-Jordan-4-Retro-White-Oreo/Lv2/img01.jpg",
    "https://images.stockx.com/360/Air-Jordan-4-Retro-Military-Black/Images/Air-Jordan-4-Retro-Military-Black/Lv2/img01.jpg"
  ];
  for (const url of urls) {
    const status = await checkUrl(url);
    console.log(status, url);
  }
}

run();
