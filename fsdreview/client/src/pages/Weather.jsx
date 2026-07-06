import { useEffect, useState } from 'react';
import api from '../services/api';
import { CloudSun, Droplets, Wind, Eye, Thermometer, Search, AlertTriangle, Loader } from 'lucide-react';

const weatherIcons = {
  '01d': '☀️', '01n': '🌙', '02d': '⛅', '02n': '🌤️',
  '03d': '☁️', '03n': '☁️', '04d': '☁️', '04n': '☁️',
  '09d': '🌧️', '09n': '🌧️', '10d': '🌦️', '10n': '🌧️',
  '11d': '⛈️', '11n': '⛈️', '13d': '❄️', '13n': '❄️', '50d': '🌫️',
};

const farmingTips = {
  'clear sky': '☀️ Perfect day for harvesting and field work!',
  'sunny': '☀️ Great for drying crops and outdoor activities.',
  'partly cloudy': '⛅ Good conditions for spraying pesticides.',
  'light rain': '🌧️ Avoid spraying. Good for soil moisture.',
  'moderate rain': '🌧️ Stay indoors. Check drainage systems.',
  'heavy rain': '⛈️ Protect crops! Check for waterlogging.',
  'thunderstorm': '⛈️ Danger! Secure equipment and livestock.',
  'clear': '☀️ Ideal for irrigation and field operations.',
};

export default function Weather() {
  const [weather, setWeather] = useState(null);
  const [location, setLocation] = useState('');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  const fetchWeather = async (loc = '') => {
    setLoading(true);
    try {
      const { data } = await api.get(`/weather${loc ? `?location=${loc}` : ''}`);
      setWeather(data);
    } catch { }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchWeather(); }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim()) fetchWeather(search.trim());
  };

  const getTip = (desc) => {
    const key = Object.keys(farmingTips).find(k => desc?.toLowerCase().includes(k));
    return key ? farmingTips[key] : '🌱 Monitor your crops and check soil moisture regularly.';
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">Weather & Climate</h1>
        <p className="text-gray-500 text-sm">Real-time weather data for smart farming decisions</p>
      </div>

      {/* Search */}
      <form onSubmit={handleSearch} className="flex gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input className="input pl-9" placeholder="Search city or village..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <button type="submit" className="btn-primary">Search</button>
      </form>

      {loading ? (
        <div className="flex items-center justify-center h-64">
          <Loader className="w-10 h-10 text-blue-500 animate-spin" />
        </div>
      ) : weather ? (
        <>
          {/* Main Weather Card */}
          <div className="bg-gradient-to-br from-blue-500 via-blue-600 to-cyan-700 rounded-2xl p-6 text-white shadow-xl">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-blue-100 text-sm font-medium">📍 {weather.location}, {weather.country}</p>
                <div className="flex items-end gap-3 mt-2">
                  <span className="text-7xl font-bold">{weather.temp}°</span>
                  <div className="mb-2">
                    <p className="text-2xl capitalize">{weather.description}</p>
                    <p className="text-blue-200 text-sm">Feels like {weather.feelsLike}°C</p>
                  </div>
                </div>
              </div>
              <span className="text-7xl">{weatherIcons[weather.icon] || '🌤️'}</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6">
              {[
                { icon: Droplets, label: 'Humidity', value: `${weather.humidity}%` },
                { icon: Wind, label: 'Wind Speed', value: `${weather.windSpeed} m/s` },
                { icon: Eye, label: 'Visibility', value: `${(weather.visibility / 1000).toFixed(1)} km` },
                { icon: Thermometer, label: 'Feels Like', value: `${weather.feelsLike}°C` },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="bg-white/20 backdrop-blur-sm rounded-xl p-3">
                  <div className="flex items-center gap-2 mb-1">
                    <Icon className="w-4 h-4 text-blue-200" />
                    <span className="text-blue-200 text-xs">{label}</span>
                  </div>
                  <p className="font-bold text-lg">{value}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Farming Alert */}
          <div className="card bg-amber-50 border border-amber-200">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-amber-800">Farming Advisory</p>
                <p className="text-amber-700 text-sm mt-1">{getTip(weather.description)}</p>
              </div>
            </div>
          </div>

          {/* 5-Day Forecast */}
          <div className="card">
            <h2 className="font-bold text-gray-800 mb-4">5-Day Forecast</h2>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
              {weather.forecast?.map((day, i) => (
                <div key={i} className="bg-gradient-to-b from-blue-50 to-cyan-50 rounded-xl p-4 text-center border border-blue-100">
                  <p className="text-xs font-semibold text-gray-500 mb-2">
                    {i === 0 ? 'Today' : new Date(day.date).toLocaleDateString('en-IN', { weekday: 'short' })}
                  </p>
                  <span className="text-3xl">{weatherIcons[day.icon] || '🌤️'}</span>
                  <p className="text-xl font-bold text-gray-800 mt-2">{day.temp}°C</p>
                  <p className="text-xs text-gray-500 capitalize mt-1">{day.description}</p>
                  <div className="flex items-center justify-center gap-1 mt-2">
                    <Droplets className="w-3 h-3 text-blue-400" />
                    <span className="text-xs text-blue-600">{day.humidity}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Farming Tips */}
          <div className="card">
            <h2 className="font-bold text-gray-800 mb-4">🌾 Seasonal Farming Tips</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { tip: 'Water crops early morning (6-8 AM) to reduce evaporation by 30%', icon: '💧' },
                { tip: 'Check soil moisture before irrigation to avoid overwatering', icon: '🌱' },
                { tip: 'Apply fertilizers when rain is expected within 24-48 hours', icon: '🌿' },
                { tip: 'Avoid pesticide spraying when wind speed exceeds 15 km/h', icon: '🚫' },
              ].map(({ tip, icon }) => (
                <div key={tip} className="flex items-start gap-3 bg-green-50 rounded-xl p-3">
                  <span className="text-xl">{icon}</span>
                  <p className="text-sm text-gray-700">{tip}</p>
                </div>
              ))}
            </div>
          </div>
        </>
      ) : null}
    </div>
  );
}
