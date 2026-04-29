const SneaksAPI = require('sneaks-api');
const sneaks = new SneaksAPI();

async function getShoeUrl(keyword) {
  return new Promise((resolve) => {
    sneaks.getProducts(keyword, 1, function(err, products) {
      if (err || !products || products.length === 0) {
        resolve(null);
      } else {
        const shoe = products[0];
        resolve({
          name: shoe.shoeName,
          image: shoe.thumbnail || shoe.imageLinks?.[0]
        });
      }
    });
  });
}

async function run() {
  const queries = [
    "Travis Scott Mocha High",
    "Travis Scott Reverse Mocha",
    "Nike Dunk Low Panda",
    "Jordan 4 White Oreo",
    "Jordan 4 Military Black",
    "Jordan 1 Chicago Off-White",
    "Jordan 4 Military Blue",
    "Air Force 1 Low University Blue",
    "Jordan 4 Oreo"
  ];
  const results = {};
  for (const q of queries) {
    const res = await getShoeUrl(q);
    results[q] = res;
    console.log(q, res);
  }
}

run();
