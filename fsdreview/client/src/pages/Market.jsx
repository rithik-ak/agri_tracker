import { useEffect, useState } from 'react';
import api from '../services/api';
import { Search, TrendingUp, TrendingDown, Minus, RefreshCw, ShoppingCart } from 'lucide-react';

export default function Market() {
  const [prices, setPrices] = useState([]);
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [lastUpdated, setLastUpdated] = useState('');
  const [loading, setLoading] = useState(true);

  const fetchPrices = async () => {
    setLoading(true);
    try {
      const params = {};
      if (search) params.search = search;
      if (category) params.category = category;
      const { data } = await api.get('/market', { params });
      setPrices(data.prices);
      setCategories(data.categories);
      setLastUpdated(data.lastUpdated);
    } catch { }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchPrices(); }, [search, category]);

  const TrendIcon = ({ trend }) => {
    if (trend === 'up') return <TrendingUp className="w-4 h-4 text-green-500" />;
    if (trend === 'down') return <TrendingDown className="w-4 h-4 text-red-500" />;
    return <Minus className="w-4 h-4 text-gray-400" />;
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Agricultural Market Prices</h1>
          <p className="text-gray-500 text-sm">Daily crop prices across India</p>
        </div>
        <button onClick={fetchPrices} className="btn-secondary">
          <RefreshCw className="w-4 h-4" /> Refresh
        </button>
      </div>

      {lastUpdated && (
        <div className="bg-green-50 border border-green-200 rounded-xl px-4 py-2 text-sm text-green-700 flex items-center gap-2">
          <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
          Last updated: {lastUpdated}
        </div>
      )}

      {/* Filters */}
      <div className="flex flex-wrap gap-3">
        <div className="relative flex-1 min-w-48">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input className="input pl-9" placeholder="Search crop..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <div className="flex gap-2 flex-wrap">
          <button onClick={() => setCategory('')} className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${!category ? 'bg-green-600 text-white' : 'bg-white border border-gray-200 text-gray-600 hover:bg-green-50'}`}>
            All
          </button>
          {categories.map(c => (
            <button key={c} onClick={() => setCategory(c === category ? '' : c)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${category === c ? 'bg-green-600 text-white' : 'bg-white border border-gray-200 text-gray-600 hover:bg-green-50'}`}>
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* Price Cards */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {Array(8).fill(0).map((_, i) => (
            <div key={i} className="card animate-pulse">
              <div className="h-4 bg-gray-200 rounded w-3/4 mb-3" />
              <div className="h-8 bg-gray-200 rounded w-1/2 mb-2" />
              <div className="h-3 bg-gray-200 rounded w-full" />
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {prices.map(p => (
            <div key={p.crop} className="card hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="font-bold text-gray-800 text-lg">{p.crop}</h3>
                  <span className="text-xs bg-orange-100 text-orange-600 px-2 py-0.5 rounded-full font-medium">{p.category}</span>
                </div>
                <TrendIcon trend={p.trend} />
              </div>
              <div className="flex items-end justify-between">
                <div>
                  <p className="text-2xl font-bold text-gray-900">₹{p.price}</p>
                  <p className="text-xs text-gray-400">per {p.unit}</p>
                </div>
                <div className="text-right">
                  <p className={`text-sm font-bold ${p.trend === 'up' ? 'text-green-600' : p.trend === 'down' ? 'text-red-500' : 'text-gray-500'}`}>
                    {p.trend === 'up' ? '+' : p.trend === 'down' ? '-' : ''}{Math.abs(p.change)}%
                  </p>
                  <p className="text-xs text-gray-400">{p.state}</p>
                </div>
              </div>
              <div className={`mt-3 h-1 rounded-full ${p.trend === 'up' ? 'bg-green-200' : p.trend === 'down' ? 'bg-red-200' : 'bg-gray-200'}`}>
                <div className={`h-full rounded-full ${p.trend === 'up' ? 'bg-green-500' : p.trend === 'down' ? 'bg-red-500' : 'bg-gray-400'}`}
                  style={{ width: `${Math.min(Math.abs(p.change) * 10, 100)}%` }} />
              </div>
            </div>
          ))}
        </div>
      )}

      {!loading && prices.length === 0 && (
        <div className="text-center py-16 text-gray-400">
          <ShoppingCart className="w-12 h-12 mx-auto mb-3 opacity-30" />
          <p>No crops found matching your search</p>
        </div>
      )}
    </div>
  );
}
