import { Link } from 'react-router-dom';
import { Sprout, TrendingUp, CloudSun, ShoppingCart, MessageCircle, Bot, Shield, BarChart3, ArrowRight, CheckCircle } from 'lucide-react';

const features = [
  { icon: TrendingUp, title: 'Expense & Income Tracker', desc: 'Track all farming costs and crop sale income with detailed categories', color: 'bg-green-100 text-green-600' },
  { icon: BarChart3, title: 'Profit/Loss Analytics', desc: 'Visual charts showing monthly and yearly financial performance', color: 'bg-blue-100 text-blue-600' },
  { icon: CloudSun, title: 'Weather Forecasts', desc: 'Real-time weather data with farming-specific climate alerts', color: 'bg-yellow-100 text-yellow-600' },
  { icon: ShoppingCart, title: 'Market Prices', desc: 'Daily crop prices for rice, wheat, vegetables and more', color: 'bg-orange-100 text-orange-600' },
  { icon: Bot, title: 'AI Farming Chatbot', desc: 'Get instant answers about crop diseases, fertilizers, and pest control', color: 'bg-purple-100 text-purple-600' },
  { icon: MessageCircle, title: 'Farmer Community', desc: 'Connect and chat with farmers across India in real-time', color: 'bg-pink-100 text-pink-600' },
];

const stats = [
  { value: '10,000+', label: 'Farmers Registered' },
  { value: '₹50Cr+', label: 'Transactions Tracked' },
  { value: '500+', label: 'Crops Monitored' },
  { value: '28', label: 'States Covered' },
];

export default function Landing() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navbar */}
      <nav className="bg-white border-b border-green-100 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-green-600 rounded-xl flex items-center justify-center">
              <Sprout className="w-6 h-6 text-white" />
            </div>
            <span className="font-bold text-xl text-green-800">Agri Tracker</span>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/login" className="text-green-700 font-semibold hover:text-green-800 px-4 py-2 rounded-xl hover:bg-green-50 transition-all">Login</Link>
            <Link to="/register" className="btn-primary">Get Started <ArrowRight className="w-4 h-4" /></Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="bg-gradient-to-br from-green-600 via-green-700 to-emerald-800 text-white py-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-72 h-72 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-yellow-300 rounded-full blur-3xl" />
        </div>
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-4 py-2 text-sm font-medium mb-6">
            <Sprout className="w-4 h-4" /> Smart Agriculture Management Platform
          </div>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            Grow Smarter with <br />
            <span className="text-yellow-300">Agri Tracker</span>
          </h1>
          <p className="text-lg md:text-xl text-green-100 mb-8 max-w-2xl mx-auto">
            Track expenses, monitor weather, check market prices, and connect with farmers — all in one powerful platform designed for Indian farmers.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/register" className="bg-white text-green-700 font-bold py-3 px-8 rounded-xl hover:bg-green-50 transition-all flex items-center justify-center gap-2 shadow-lg">
              Start Free Today <ArrowRight className="w-5 h-5" />
            </Link>
            <Link to="/login" className="border-2 border-white/50 text-white font-bold py-3 px-8 rounded-xl hover:bg-white/10 transition-all flex items-center justify-center gap-2">
              Login to Account
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-green-800 text-white py-10 px-4">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {stats.map(({ value, label }) => (
            <div key={label}>
              <div className="text-3xl font-bold text-yellow-300">{value}</div>
              <div className="text-green-200 text-sm mt-1">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Everything a Farmer Needs</h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto">A complete digital toolkit to manage your farm efficiently and profitably</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map(({ icon: Icon, title, desc, color }) => (
              <div key={title} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md hover:-translate-y-1 transition-all duration-300">
                <div className={`w-12 h-12 ${color} rounded-xl flex items-center justify-center mb-4`}>
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-gray-800 text-lg mb-2">{title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4 bg-gradient-to-r from-green-600 to-emerald-700 text-white text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold mb-4">Ready to Transform Your Farm?</h2>
          <p className="text-green-100 mb-8">Join thousands of farmers already using Agri Tracker to boost their profits</p>
          <Link to="/register" className="bg-white text-green-700 font-bold py-3 px-10 rounded-xl hover:bg-green-50 transition-all inline-flex items-center gap-2 shadow-lg">
            Create Free Account <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-green-900 text-green-200 py-8 px-4 text-center">
        <div className="flex items-center justify-center gap-2 mb-2">
          <Sprout className="w-5 h-5 text-green-400" />
          <span className="font-bold text-white">Agri Tracker</span>
        </div>
        <p className="text-sm">© 2024 Agri Tracker. Empowering Indian Farmers with Technology.</p>
      </footer>
    </div>
  );
}
