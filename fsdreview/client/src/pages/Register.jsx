import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Sprout, Eye, EyeOff, Loader } from 'lucide-react';
import toast from 'react-hot-toast';

const farmTypes = ['Crop Farming', 'Dairy Farming', 'Poultry Farming', 'Horticulture', 'Organic Farming', 'Mixed Farming', 'Other'];

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '', location: '', farmType: '', experience: '' });
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const set = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password.length < 6) return toast.error('Password must be at least 6 characters');
    setLoading(true);
    try {
      await register(form);
      toast.success('Account created! Welcome to Agri Tracker 🌱');
      navigate('/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 flex items-center justify-center p-4">
      <div className="w-full max-w-lg">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-green-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
            <Sprout className="w-9 h-9 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-green-800">Join Agri Tracker</h1>
          <p className="text-gray-500 mt-1">Create your free farmer account today</p>
        </div>

        <div className="card shadow-xl">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="label">Full Name *</label>
                <input className="input" placeholder="Rajesh Kumar" required value={form.name} onChange={set('name')} />
              </div>
              <div>
                <label className="label">Email Address *</label>
                <input type="email" className="input" placeholder="farmer@example.com" required value={form.email} onChange={set('email')} />
              </div>
            </div>
            <div>
              <label className="label">Password *</label>
              <div className="relative">
                <input type={showPass ? 'text' : 'password'} className="input pr-10" placeholder="Min. 6 characters" required
                  value={form.password} onChange={set('password')} />
                <button type="button" onClick={() => setShowPass(!showPass)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                  {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="label">Location / Village</label>
                <input className="input" placeholder="e.g. Amritsar, Punjab" value={form.location} onChange={set('location')} />
              </div>
              <div>
                <label className="label">Farm Type</label>
                <select className="input" value={form.farmType} onChange={set('farmType')}>
                  <option value="">Select type</option>
                  {farmTypes.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
            </div>
            <div>
              <label className="label">Farming Experience</label>
              <select className="input" value={form.experience} onChange={set('experience')}>
                <option value="">Select experience</option>
                <option value="0-2 years">0-2 years</option>
                <option value="3-5 years">3-5 years</option>
                <option value="6-10 years">6-10 years</option>
                <option value="10+ years">10+ years</option>
              </select>
            </div>
            <button type="submit" disabled={loading} className="btn-primary w-full justify-center py-3 mt-2">
              {loading ? <><Loader className="w-4 h-4 animate-spin" /> Creating Account...</> : 'Create Free Account'}
            </button>
          </form>
          <p className="text-center text-sm text-gray-500 mt-5">
            Already have an account?{' '}
            <Link to="/login" className="text-green-600 font-semibold hover:underline">Sign in</Link>
          </p>
        </div>
        <p className="text-center text-xs text-gray-400 mt-4">
          <Link to="/" className="hover:text-green-600">← Back to Home</Link>
        </p>
      </div>
    </div>
  );
}
