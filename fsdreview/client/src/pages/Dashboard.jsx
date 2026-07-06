import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { TrendingUp, TrendingDown, DollarSign, BarChart3, CloudSun, ShoppingCart, ArrowRight, Sprout } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

const StatCard = ({ title, value, icon: Icon, color, sub }) => (
  <div className={`card border-l-4 ${color}`}>
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm text-gray-500 font-medium">{title}</p>
        <p className="text-2xl font-bold text-gray-800 mt-1">₹{Math.abs(value || 0).toLocaleString('en-IN')}</p>
        {sub && <p className="text-xs text-gray-400 mt-1">{sub}</p>}
      </div>
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${color.replace('border-', 'bg-').replace('-500', '-100')}`}>
        <Icon className={`w-6 h-6 ${color.replace('border-l-4 border-', 'text-')}`} />
      </div>
    </div>
  </div>
);

export default function Dashboard() {
  const { user } = useAuth();
  const [summary, setSummary] = useState(null);
  const [analytics, setAnalytics] = useState([]);
  const [weather, setWeather] = useState(null);
  const [market, setMarket] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAll = async () => {
      try {
        const [s, a, w, m] = await Promise.all([
          api.get('/transactions/summary'),
          api.get(`/transactions/analytics?year=${new Date().getFullYear()}`),
          api.get('/weather'),
          api.get('/market'),
        ]);
        setSummary(s.data);
        setAnalytics(a.data.map(d => ({ ...d, name: MONTHS[d.month - 1] })));
        setWeather(w.data);
        setMarket(m.data.prices.slice(0, 6));
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchAll();
  }, []);

  if (loading) return (
    <div className="flex items-center justify-center h-64">
      <div className="text-center">
        <Sprout className="w-12 h-12 text-green-500 animate-bounce mx-auto mb-3" />
        <p className="text-gray-500">Loading your farm data...</p>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Good {new Date().getHours() < 12 ? 'Morning' : new Date().getHours() < 17 ? 'Afternoon' : 'Evening'}, {user?.name?.split(' ')[0]}! 👋</h1>
          <p className="text-gray-500 text-sm mt-1">Here's your farm overview for today</p>
        </div>
        <Link to="/transactions" className="btn-primary hidden sm:flex">
          <TrendingUp className="w-4 h-4" /> Add Transaction
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Income" value={summary?.totalIncome} icon={TrendingUp} color="border-l-4 border-green-500" sub="All time" />
        <StatCard title="Total Expenses" value={summary?.totalExpense} icon={TrendingDown} color="border-l-4 border-red-500" sub="All time" />
        <StatCard title="Net Profit" value={summary?.totalProfit} icon={DollarSign}
          color={summary?.totalProfit >= 0 ? 'border-l-4 border-blue-500' : 'border-l-4 border-orange-500'} sub="All time" />
        <StatCard title="This Month" value={summary?.monthlyProfit} icon={BarChart3}
          color={summary?.monthlyProfit >= 0 ? 'border-l-4 border-emerald-500' : 'border-l-4 border-yellow-500'} sub="Monthly profit" />
      </div>

      {/* Chart + Weather */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 card">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-gray-800">Financial Overview {new Date().getFullYear()}</h2>
            <Link to="/analytics" className="text-green-600 text-sm font-medium hover:underline flex items-center gap-1">
              Full Report <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={analytics}>
              <defs>
                <linearGradient id="income" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#16a34a" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#16a34a" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="expense" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="name" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} tickFormatter={v => `₹${(v/1000).toFixed(0)}k`} />
              <Tooltip formatter={(v) => [`₹${v.toLocaleString('en-IN')}`, '']} />
              <Area type="monotone" dataKey="income" stroke="#16a34a" fill="url(#income)" strokeWidth={2} name="Income" />
              <Area type="monotone" dataKey="expense" stroke="#ef4444" fill="url(#expense)" strokeWidth={2} name="Expense" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Weather Card */}
        <div className="card bg-gradient-to-br from-blue-500 to-cyan-600 text-white">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-bold">Weather</h2>
            <Link to="/weather" className="text-blue-100 text-xs hover:text-white flex items-center gap-1">
              Details <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
          {weather ? (
            <div>
              <div className="flex items-center gap-3 mb-4">
                <CloudSun className="w-12 h-12 text-yellow-300" />
                <div>
                  <p className="text-4xl font-bold">{weather.temp}°C</p>
                  <p className="text-blue-100 capitalize text-sm">{weather.description}</p>
                </div>
              </div>
              <p className="text-blue-100 text-sm mb-3">📍 {weather.location}</p>
              <div className="grid grid-cols-2 gap-2 text-sm">
                <div className="bg-white/20 rounded-lg p-2">
                  <p className="text-blue-100 text-xs">Humidity</p>
                  <p className="font-bold">{weather.humidity}%</p>
                </div>
                <div className="bg-white/20 rounded-lg p-2">
                  <p className="text-blue-100 text-xs">Wind</p>
                  <p className="font-bold">{weather.windSpeed} m/s</p>
                </div>
              </div>
            </div>
          ) : <p className="text-blue-100">Loading weather...</p>}
        </div>
      </div>

      {/* Market Prices + Recent Transactions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-gray-800 flex items-center gap-2"><ShoppingCart className="w-5 h-5 text-orange-500" /> Market Prices</h2>
            <Link to="/market" className="text-green-600 text-sm font-medium hover:underline flex items-center gap-1">View All <ArrowRight className="w-3 h-3" /></Link>
          </div>
          <div className="space-y-2">
            {market.map(p => (
              <div key={p.crop} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                <span className="font-medium text-gray-700 text-sm">{p.crop}</span>
                <div className="flex items-center gap-3">
                  <span className="text-sm font-bold text-gray-800">₹{p.price}/{p.unit}</span>
                  <span className={`text-xs font-semibold ${p.trend === 'up' ? 'text-green-600' : p.trend === 'down' ? 'text-red-500' : 'text-gray-500'}`}>
                    {p.trend === 'up' ? '↑' : p.trend === 'down' ? '↓' : '→'} {Math.abs(p.change)}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-gray-800">Recent Transactions</h2>
            <Link to="/transactions" className="text-green-600 text-sm font-medium hover:underline flex items-center gap-1">View All <ArrowRight className="w-3 h-3" /></Link>
          </div>
          <div className="space-y-2">
            {[...(summary?.recentIncome || []), ...(summary?.recentExpenses || [])].slice(0, 6).map(t => (
              <div key={t._id} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                <div>
                  <p className="font-medium text-gray-700 text-sm">{t.title}</p>
                  <p className="text-xs text-gray-400">{t.category} • {new Date(t.date).toLocaleDateString('en-IN')}</p>
                </div>
                <span className={`font-bold text-sm ${t.type === 'income' ? 'text-green-600' : 'text-red-500'}`}>
                  {t.type === 'income' ? '+' : '-'}₹{t.amount.toLocaleString('en-IN')}
                </span>
              </div>
            ))}
            {!summary?.recentIncome?.length && !summary?.recentExpenses?.length && (
              <div className="text-center py-8 text-gray-400">
                <TrendingUp className="w-10 h-10 mx-auto mb-2 opacity-30" />
                <p className="text-sm">No transactions yet. Add your first one!</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
