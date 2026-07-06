const axios = require('axios');

const getWeather = async (req, res) => {
  try {
    const location = req.query.location || req.user.location || 'Delhi';
    const apiKey = process.env.OPENWEATHER_API_KEY;

    if (!apiKey || apiKey === 'your_openweather_api_key_here') {
      return res.json(getMockWeather(location));
    }

    const [current, forecast] = await Promise.all([
      axios.get(`https://api.openweathermap.org/data/2.5/weather?q=${location}&appid=${apiKey}&units=metric`),
      axios.get(`https://api.openweathermap.org/data/2.5/forecast?q=${location}&appid=${apiKey}&units=metric&cnt=40`)
    ]);

    const daily = {};
    forecast.data.list.forEach(item => {
      const date = item.dt_txt.split(' ')[0];
      if (!daily[date]) daily[date] = { temps: [], humidity: [], desc: item.weather[0].description, icon: item.weather[0].icon };
      daily[date].temps.push(item.main.temp);
      daily[date].humidity.push(item.main.humidity);
    });

    const forecastDays = Object.entries(daily).slice(0, 5).map(([date, d]) => ({
      date,
      temp: Math.round(d.temps.reduce((a, b) => a + b) / d.temps.length),
      humidity: Math.round(d.humidity.reduce((a, b) => a + b) / d.humidity.length),
      description: d.desc,
      icon: d.icon
    }));

    res.json({
      location: current.data.name,
      country: current.data.sys.country,
      temp: Math.round(current.data.main.temp),
      feelsLike: Math.round(current.data.main.feels_like),
      humidity: current.data.main.humidity,
      windSpeed: current.data.wind.speed,
      description: current.data.weather[0].description,
      icon: current.data.weather[0].icon,
      visibility: current.data.visibility,
      forecast: forecastDays
    });
  } catch (err) {
    res.json(getMockWeather(req.query.location || 'Delhi'));
  }
};

const getMockWeather = (location) => ({
  location, country: 'IN', temp: 28, feelsLike: 31, humidity: 72,
  windSpeed: 3.5, description: 'partly cloudy', icon: '02d', visibility: 10000,
  farmingAlert: 'Good conditions for irrigation today. Moderate humidity expected.',
  forecast: [
    { date: new Date().toISOString().split('T')[0], temp: 28, humidity: 72, description: 'partly cloudy', icon: '02d' },
    { date: new Date(Date.now() + 86400000).toISOString().split('T')[0], temp: 30, humidity: 65, description: 'sunny', icon: '01d' },
    { date: new Date(Date.now() + 172800000).toISOString().split('T')[0], temp: 26, humidity: 80, description: 'light rain', icon: '10d' },
    { date: new Date(Date.now() + 259200000).toISOString().split('T')[0], temp: 25, humidity: 85, description: 'moderate rain', icon: '09d' },
    { date: new Date(Date.now() + 345600000).toISOString().split('T')[0], temp: 29, humidity: 70, description: 'clear sky', icon: '01d' },
  ]
});

module.exports = { getWeather };
