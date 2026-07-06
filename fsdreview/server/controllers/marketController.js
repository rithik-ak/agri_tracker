const marketPrices = [
  { crop: 'Rice', category: 'Grains', unit: 'quintal', price: 2183, change: 1.2, trend: 'up', state: 'Punjab' },
  { crop: 'Wheat', category: 'Grains', unit: 'quintal', price: 2275, change: -0.5, trend: 'down', state: 'Haryana' },
  { crop: 'Tomato', category: 'Vegetables', unit: 'kg', price: 28, change: 5.3, trend: 'up', state: 'Maharashtra' },
  { crop: 'Onion', category: 'Vegetables', unit: 'kg', price: 22, change: -2.1, trend: 'down', state: 'Nashik' },
  { crop: 'Potato', category: 'Vegetables', unit: 'kg', price: 18, change: 0.8, trend: 'up', state: 'UP' },
  { crop: 'Maize', category: 'Grains', unit: 'quintal', price: 1870, change: 2.1, trend: 'up', state: 'Bihar' },
  { crop: 'Soybean', category: 'Oilseeds', unit: 'quintal', price: 4200, change: -1.3, trend: 'down', state: 'MP' },
  { crop: 'Cotton', category: 'Cash Crops', unit: 'quintal', price: 6800, change: 3.2, trend: 'up', state: 'Gujarat' },
  { crop: 'Sugarcane', category: 'Cash Crops', unit: 'quintal', price: 315, change: 0.0, trend: 'stable', state: 'UP' },
  { crop: 'Mustard', category: 'Oilseeds', unit: 'quintal', price: 5200, change: 1.8, trend: 'up', state: 'Rajasthan' },
  { crop: 'Chilli', category: 'Spices', unit: 'kg', price: 95, change: -3.5, trend: 'down', state: 'AP' },
  { crop: 'Turmeric', category: 'Spices', unit: 'kg', price: 130, change: 4.2, trend: 'up', state: 'Telangana' },
  { crop: 'Garlic', category: 'Vegetables', unit: 'kg', price: 45, change: 2.5, trend: 'up', state: 'MP' },
  { crop: 'Ginger', category: 'Spices', unit: 'kg', price: 60, change: -1.0, trend: 'down', state: 'Kerala' },
  { crop: 'Banana', category: 'Fruits', unit: 'dozen', price: 35, change: 1.5, trend: 'up', state: 'TN' },
  { crop: 'Mango', category: 'Fruits', unit: 'kg', price: 55, change: 6.0, trend: 'up', state: 'AP' },
];

const getMarketPrices = (req, res) => {
  const { search, category } = req.query;
  let data = [...marketPrices];

  if (search) data = data.filter(p => p.crop.toLowerCase().includes(search.toLowerCase()));
  if (category) data = data.filter(p => p.category === category);

  const updated = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });
  res.json({ prices: data, lastUpdated: updated, categories: [...new Set(marketPrices.map(p => p.category))] });
};

module.exports = { getMarketPrices };
