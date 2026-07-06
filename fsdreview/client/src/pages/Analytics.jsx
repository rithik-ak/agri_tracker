import { useEffect, useState } from 'react';
import api from '../services/api';
import {
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts';
import { BarChart3, TrendingUp, TrendingDown, DollarSign } from 'lucide-react';

const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const COLORS = ['#16a34a','#ef4444','#3b82f6','#f59e0b','#8b5cf6','#ec4899','#06b6d4','#84cc16'];

export default function Analytics() {
  const [analytics, setAnalytics] = useState([]);
  const [summary, setSummary] = useState(null);
  const [year, setYear] = useState(new Date().getFullYear());
  const [categoryData, setCategoryData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      setLoading(true);
      try {
        const [a, s, t] = await Promise.all([
          api.get(`/transactions/analytics?year=${year}`),
          api.get('/transactions/summary'),
          api.get('/transactions'),
        ]);
        setAnalytics(a.data.map(d => ({ ...d, name: MONTHS[d.month - 1] })));
        setSummary(s.data);

        const catMap = {};
        t.data.filter(tx => tx.type === 'expense').forEach(tx => {
          catMap[tx.category] = (catMap[tx.category] || 0) + tx.amount;
        });
        setCategoryData(Object.entries(catMap).map(([name, value]) => ({ name, value })));
      } catch (err) { console.error(err); }
      finally { setLoading(false); }
    };
    fetch();
  }, [year]);

  const years = Array.from({ length: 5 }, (_, i) => new Date().getFullYear() - i);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Profit/Loss Analytics</h1>
          <p className="text-gray-500 text-sm">Detailed financial analysis of your farm</p>
        </div>
        <select className="input w-auto" value={year} onChange={e => setYear(e.target.value)}>
          {years.map(y => <option key={y} value={y}>{y}</option>)}
        </select>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Income', value: summary?.totalIncome, icon: TrendingUp, color: 'text-green-600', bg: 'bg-green-50' },
          { label: 'Total Expenses', value: summary?.totalExpense, icon: TrendingDown, color: 'text-red-500', bg: 'bg-red-50' },
          { label: 'Net Profit', value: summary?.totalProfit, icon: DollarSign, color: summary?.totalProfit >= 0 ? 'text-blue-600' : 'text-orange-500', bg: 'bg-blue-50' },
          { label: 'This Month', value: summary?.monthlyProfit, icon: BarChart3, color: summary?.monthlyProfit >= 0 ? 'text-emerald-600' : 'text-yellow-600', bg: 'bg-emerald-50' },
        ].map(({ label, value, icon: Icon, color, bg }) => (
          <div key={label} className="card">
            <div className={`w-10 h-10 ${bg} rounded-xl flex items-center justify-center mb-3`}>
              <Icon className={`w-5 h-5 ${color}`} />
            </div>
            <p className="text-sm text-gray-500">{label}</p>
            <p className={`text-xl font-bold ${color}`}>₹{Math.abs(value || 0).toLocaleString('en-IN')}</p>
          </div>
        ))}
      </div>

      {/* Bar Chart */}
      <div className="card">
        <h2 className="font-bold text-gray-800 mb-4">Monthly Income vs Expenses ({year})</h2>
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={analytics} barGap={4}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="name" tick={{ fontSize: 12 }} />
            <YAxis tick={{ fontSize: 12 }} tickFormatter={v => `₹${(v/1000).toFixed(0)}k`} />
            <Tooltip formatter={v => [`₹${v.toLocaleString('en-IN')}`, '']} />
            <Legend />
            <Bar dataKey="income" fill="#16a34a" radius={[4,4,0,0]} name="Income" />
            <Bar dataKey="expense" fill="#ef4444" radius={[4,4,0,0]} name="Expense" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Line Chart + Pie */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card">
          <h2 className="font-bold text-gray-800 mb-4">Monthly Profit/Loss Trend</h2>
          <ResponsiveContainer width="100%" height={240}>
            <LineChart data={analytics}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="name" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} tickFormatter={v => `₹${(v/1000).toFixed(0)}k`} />
              <Tooltip formatter={v => [`₹${v.toLocaleString('en-IN')}`, 'Profit']} />
              <Line type="monotone" dataKey="profit" stroke="#3b82f6" strokeWidth={2.5} dot={{ fill: '#3b82f6', r: 4 }} name="Profit" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <h2 className="font-bold text-gray-800 mb-4">Expense Breakdown by Category</h2>
          {categoryData.length > 0 ? (
            <ResponsiveContainer width="100%" height={240}>
              <PieChart>
                <Pie data={categoryData} cx="50%" cy="50%" outerRadius={90} dataKey="value" label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`} labelLine={false}>
                  {categoryData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                </Pie>
                <Tooltip formatter={v => [`₹${v.toLocaleString('en-IN')}`, '']} />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex items-center justify-center h-48 text-gray-400">
              <p>No expense data available</p>
            </div>
          )}
        </div>
      </div>

      {/* Monthly Table */}
      <div className="card p-0 overflow-hidden">
        <div className="p-5 border-b border-gray-100">
          <h2 className="font-bold text-gray-800">Monthly Breakdown ({year})</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                {['Month', 'Income', 'Expenses', 'Profit/Loss', 'Status'].map(h => (
                  <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {analytics.map(row => (
                <tr key={row.name} className="hover:bg-gray-50">
                  <td className="px-4 py-3 font-medium text-gray-700">{row.name}</td>
                  <td className="px-4 py-3 text-green-600 font-semibold">₹{row.income.toLocaleString('en-IN')}</td>
                  <td className="px-4 py-3 text-red-500 font-semibold">₹{row.expense.toLocaleString('en-IN')}</td>
                  <td className={`px-4 py-3 font-bold ${row.profit >= 0 ? 'text-blue-600' : 'text-orange-500'}`}>
                    {row.profit >= 0 ? '+' : ''}₹{row.profit.toLocaleString('en-IN')}
                  </td>
                  <td className="px-4 py-3">
                    <span className={`text-xs font-semibold px-2 py-1 rounded-full ${row.profit >= 0 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                      {row.profit >= 0 ? 'Profit' : 'Loss'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
