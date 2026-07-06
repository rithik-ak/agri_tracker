import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import { User, MapPin, Tractor, Clock, Mail, Save, Loader, CheckCircle } from 'lucide-react';
import toast from 'react-hot-toast';

const farmTypes = ['Crop Farming', 'Dairy Farming', 'Poultry Farming', 'Horticulture', 'Organic Farming', 'Mixed Farming', 'Other'];

export default function Profile() {
  const { user, updateUser } = useAuth();
  const [form, setForm] = useState({
    name: user?.name || '',
    location: user?.location || '',
    farmType: user?.farmType || '',
    experience: user?.experience || '',
  });
  const [saving, setSaving] = useState(false);

  const set = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const { data } = await api.put('/auth/profile', form);
      updateUser(data);
      toast.success('Profile updated successfully!');
    } catch {
      toast.error('Failed to update profile');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">My Profile</h1>
        <p className="text-gray-500 text-sm">Manage your farmer profile information</p>
      </div>

      {/* Profile Header */}
      <div className="card bg-gradient-to-r from-green-600 to-emerald-700 text-white">
        <div className="flex items-center gap-5">
          <div className="w-20 h-20 bg-white/20 rounded-2xl flex items-center justify-center text-4xl font-bold shadow-lg">
            {user?.name?.charAt(0).toUpperCase()}
          </div>
          <div>
            <h2 className="text-2xl font-bold">{user?.name}</h2>
            <p className="text-green-100 flex items-center gap-1.5 mt-1">
              <Mail className="w-4 h-4" /> {user?.email}
            </p>
            <div className="flex flex-wrap gap-3 mt-2">
              {user?.location && (
                <span className="bg-white/20 text-white text-xs px-3 py-1 rounded-full flex items-center gap-1">
                  <MapPin className="w-3 h-3" /> {user.location}
                </span>
              )}
              {user?.farmType && (
                <span className="bg-white/20 text-white text-xs px-3 py-1 rounded-full flex items-center gap-1">
                  <Tractor className="w-3 h-3" /> {user.farmType}
                </span>
              )}
              {user?.experience && (
                <span className="bg-white/20 text-white text-xs px-3 py-1 rounded-full flex items-center gap-1">
                  <Clock className="w-3 h-3" /> {user.experience}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Edit Form */}
      <div className="card">
        <h3 className="font-bold text-gray-800 mb-5 flex items-center gap-2">
          <User className="w-5 h-5 text-green-600" /> Edit Profile Information
        </h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="label">Full Name *</label>
            <input className="input" required value={form.name} onChange={set('name')} placeholder="Your full name" />
          </div>
          <div>
            <label className="label">Email Address</label>
            <input className="input bg-gray-100 cursor-not-allowed" value={user?.email} disabled />
            <p className="text-xs text-gray-400 mt-1">Email cannot be changed</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="label">Location / Village</label>
              <input className="input" value={form.location} onChange={set('location')} placeholder="e.g. Amritsar, Punjab" />
            </div>
            <div>
              <label className="label">Farm Type</label>
              <select className="input" value={form.farmType} onChange={set('farmType')}>
                <option value="">Select farm type</option>
                {farmTypes.map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
          </div>
          <div>
            <label className="label">Farming Experience</label>
            <select className="input" value={form.experience} onChange={set('experience')}>
              <option value="">Select experience</option>
              <option value="0-2 years">0-2 years (Beginner)</option>
              <option value="3-5 years">3-5 years (Intermediate)</option>
              <option value="6-10 years">6-10 years (Experienced)</option>
              <option value="10+ years">10+ years (Expert)</option>
            </select>
          </div>
          <button type="submit" disabled={saving} className="btn-primary w-full justify-center py-3">
            {saving ? <><Loader className="w-4 h-4 animate-spin" /> Saving...</> : <><Save className="w-4 h-4" /> Save Changes</>}
          </button>
        </form>
      </div>

      {/* Account Info */}
      <div className="card">
        <h3 className="font-bold text-gray-800 mb-4">Account Information</h3>
        <div className="space-y-3">
          {[
            { label: 'Member Since', value: new Date(user?.createdAt || Date.now()).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' }) },
            { label: 'Account Status', value: '✅ Active & Verified' },
            { label: 'Platform', value: '🌱 Agri Tracker v1.0' },
          ].map(({ label, value }) => (
            <div key={label} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
              <span className="text-sm text-gray-500">{label}</span>
              <span className="text-sm font-medium text-gray-700">{value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
