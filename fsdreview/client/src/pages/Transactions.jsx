import { useEffect, useState } from 'react';
import api from '../services/api';
import { Plus, Pencil, Trash2, X, Filter, Loader } from 'lucide-react';
import toast from 'react-hot-toast';

const CATEGORIES = ['seeds', 'fertilizer', 'labor', 'irrigation', 'equipment', 'crop_sale', 'subsidy', 'other'];
const CATEGORY_LABELS = { seeds: 'Seeds', fertilizer: 'Fertilizer', labor: 'Labor', irrigation: 'Irrigation', equipment: 'Equipment', crop_sale: 'Crop Sale', subsidy: 'Subsidy', other: 'Other' };

const emptyForm = { title: '', amount: '', type: 'expense', category: 'seeds', date: new Date().toISOString().split('T')[0], notes: '' };

export default function Transactions() {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [editing, setEditing] = useState(null);
  const [filter, setFilter] = useState({ type: '', category: '' });
  const [saving, setSaving] = useState(false);

  const fetchTransactions = async () => {
    try {
      const params = {};
      if (filter.type) params.type = filter.type;
      if (filter.category) params.category = filter.category;
      const { data } = await api.get('/transactions', { params });
      setTransactions(data);
    } catch { toast.error('Failed to load transactions'); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchTransactions(); }, [filter]);

  const openAdd = () => { setForm(emptyForm); setEditing(null); setShowModal(true); };
  const openEdit = (t) => { setForm({ ...t, date: t.date.split('T')[0] }); setEditing(t._id); setShowModal(true); };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (editing) {
        const { data } = await api.put(`/transactions/${editing}`, form);
        setTransactions(prev => prev.map(t => t._id === editing ? data : t));
        toast.success('Transaction updated!');
      } else {
        const { data } = await api.post('/transactions', form);
        setTransactions(prev => [data, ...prev]);
        toast.success('Transaction added!');
      }
      setShowModal(false);
    } catch { toast.error('Failed to save transaction'); }
    finally { setSaving(false); }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this transaction?')) return;
    try {
      await api.delete(`/transactions/${id}`);
      setTransactions(prev => prev.filter(t => t._id !== id));
      toast.success('Deleted!');
    } catch { toast.error('Failed to delete'); }
  };

  const totalIncome = transactions.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  const totalExpense = transactions.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Transactions</h1>
          <p className="text-gray-500 text-sm">Track your farm income and expenses</p>
        </div>
        <button onClick={openAdd} className="btn-primary"><Plus className="w-4 h-4" /> Add Transaction</button>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-3 gap-4">
        <div className="card text-center border-t-4 border-green-500">
          <p className="text-sm text-gray-500">Income</p>
          <p className="text-xl font-bold text-green-600">₹{totalIncome.toLocaleString('en-IN')}</p>
        </div>
        <div className="card text-center border-t-4 border-red-500">
          <p className="text-sm text-gray-500">Expenses</p>
          <p className="text-xl font-bold text-red-500">₹{totalExpense.toLocaleString('en-IN')}</p>
        </div>
        <div className={`card text-center border-t-4 ${totalIncome - totalExpense >= 0 ? 'border-blue-500' : 'border-orange-500'}`}>
          <p className="text-sm text-gray-500">Profit/Loss</p>
          <p className={`text-xl font-bold ${totalIncome - totalExpense >= 0 ? 'text-blue-600' : 'text-orange-500'}`}>
            ₹{(totalIncome - totalExpense).toLocaleString('en-IN')}
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="card">
        <div className="flex flex-wrap gap-3 items-center">
          <Filter className="w-4 h-4 text-gray-400" />
          <select className="input w-auto" value={filter.type} onChange={e => setFilter({ ...filter, type: e.target.value })}>
            <option value="">All Types</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
          <select className="input w-auto" value={filter.category} onChange={e => setFilter({ ...filter, category: e.target.value })}>
            <option value="">All Categories</option>
            {CATEGORIES.map(c => <option key={c} value={c}>{CATEGORY_LABELS[c]}</option>)}
          </select>
          {(filter.type || filter.category) && (
            <button onClick={() => setFilter({ type: '', category: '' })} className="text-sm text-red-500 hover:underline flex items-center gap-1">
              <X className="w-3 h-3" /> Clear
            </button>
          )}
        </div>
      </div>

      {/* Table */}
      <div className="card p-0 overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center py-16"><Loader className="w-8 h-8 text-green-500 animate-spin" /></div>
        ) : transactions.length === 0 ? (
          <div className="text-center py-16 text-gray-400">
            <Plus className="w-12 h-12 mx-auto mb-3 opacity-30" />
            <p>No transactions found. Add your first one!</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  {['Title', 'Category', 'Type', 'Amount', 'Date', 'Actions'].map(h => (
                    <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {transactions.map(t => (
                  <tr key={t._id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-3">
                      <p className="font-medium text-gray-800 text-sm">{t.title}</p>
                      {t.notes && <p className="text-xs text-gray-400 truncate max-w-xs">{t.notes}</p>}
                    </td>
                    <td className="px-4 py-3"><span className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded-full">{CATEGORY_LABELS[t.category]}</span></td>
                    <td className="px-4 py-3"><span className={t.type === 'income' ? 'badge-income' : 'badge-expense'}>{t.type}</span></td>
                    <td className="px-4 py-3 font-bold text-sm">
                      <span className={t.type === 'income' ? 'text-green-600' : 'text-red-500'}>
                        {t.type === 'income' ? '+' : '-'}₹{t.amount.toLocaleString('en-IN')}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-500">{new Date(t.date).toLocaleDateString('en-IN')}</td>
                    <td className="px-4 py-3">
                      <div className="flex gap-2">
                        <button onClick={() => openEdit(t)} className="p-1.5 text-blue-500 hover:bg-blue-50 rounded-lg transition-colors"><Pencil className="w-4 h-4" /></button>
                        <button onClick={() => handleDelete(t._id)} className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg transition-colors"><Trash2 className="w-4 h-4" /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl">
            <div className="flex items-center justify-between p-5 border-b border-gray-100">
              <h2 className="font-bold text-gray-800">{editing ? 'Edit' : 'Add'} Transaction</h2>
              <button onClick={() => setShowModal(false)} className="p-2 hover:bg-gray-100 rounded-xl"><X className="w-5 h-5" /></button>
            </div>
            <form onSubmit={handleSubmit} className="p-5 space-y-4">
              <div>
                <label className="label">Title *</label>
                <input className="input" placeholder="e.g. Wheat seeds purchase" required
                  value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="label">Amount (₹) *</label>
                  <input type="number" className="input" placeholder="0" required min="0"
                    value={form.amount} onChange={e => setForm({ ...form, amount: e.target.value })} />
                </div>
                <div>
                  <label className="label">Type *</label>
                  <select className="input" value={form.type} onChange={e => setForm({ ...form, type: e.target.value })}>
                    <option value="expense">Expense</option>
                    <option value="income">Income</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="label">Category *</label>
                  <select className="input" value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}>
                    {CATEGORIES.map(c => <option key={c} value={c}>{CATEGORY_LABELS[c]}</option>)}
                  </select>
                </div>
                <div>
                  <label className="label">Date *</label>
                  <input type="date" className="input" required value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} />
                </div>
              </div>
              <div>
                <label className="label">Notes</label>
                <textarea className="input resize-none" rows={2} placeholder="Optional notes..."
                  value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} />
              </div>
              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setShowModal(false)} className="btn-secondary flex-1 justify-center">Cancel</button>
                <button type="submit" disabled={saving} className="btn-primary flex-1 justify-center">
                  {saving ? <Loader className="w-4 h-4 animate-spin" /> : editing ? 'Update' : 'Add Transaction'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
