import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  LayoutDashboard, TrendingUp, CloudSun, ShoppingCart,
  MessageCircle, Bot, User, LogOut, Sprout, Menu, X, BarChart3
} from 'lucide-react';

const navItems = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/transactions', icon: TrendingUp, label: 'Transactions' },
  { to: '/analytics', icon: BarChart3, label: 'Analytics' },
  { to: '/weather', icon: CloudSun, label: 'Weather' },
  { to: '/market', icon: ShoppingCart, label: 'Market Prices' },
  { to: '/community', icon: MessageCircle, label: 'Community' },
  { to: '/chatbot', icon: Bot, label: 'AI Chatbot' },
  { to: '/profile', icon: User, label: 'Profile' },
];

const Sidebar = ({ isOpen, setIsOpen }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => { logout(); navigate('/'); };

  return (
    <>
      {isOpen && <div className="fixed inset-0 bg-black/40 z-20 lg:hidden" onClick={() => setIsOpen(false)} />}
      <aside className={`fixed top-0 left-0 h-full w-64 bg-white border-r border-green-100 z-30 flex flex-col transition-transform duration-300 shadow-xl
        ${isOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0`}>
        <div className="p-5 border-b border-green-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-green-600 rounded-xl flex items-center justify-center">
              <Sprout className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="font-bold text-green-800 text-lg leading-tight">Agri Tracker</h1>
              <p className="text-xs text-gray-500">Smart Farm Management</p>
            </div>
          </div>
        </div>

        <div className="p-4 border-b border-green-50">
          <div className="flex items-center gap-3 bg-green-50 rounded-xl p-3">
            <div className="w-9 h-9 bg-green-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
              {user?.name?.charAt(0).toUpperCase()}
            </div>
            <div className="overflow-hidden">
              <p className="font-semibold text-sm text-gray-800 truncate">{user?.name}</p>
              <p className="text-xs text-gray-500 truncate">{user?.farmType || 'Farmer'}</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {navItems.map(({ to, icon: Icon, label }) => (
            <NavLink key={to} to={to} onClick={() => setIsOpen(false)}
              className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
              <Icon className="w-5 h-5 flex-shrink-0" />
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="p-4 border-t border-green-100">
          <button onClick={handleLogout} className="sidebar-link w-full text-red-500 hover:bg-red-50 hover:text-red-600">
            <LogOut className="w-5 h-5" /> Logout
          </button>
        </div>
      </aside>
    </>
  );
};

const Navbar = ({ setIsOpen }) => {
  const { user } = useAuth();
  return (
    <header className="bg-white border-b border-green-100 px-4 py-3 flex items-center justify-between sticky top-0 z-10 shadow-sm">
      <button onClick={() => setIsOpen(p => !p)} className="lg:hidden p-2 rounded-xl hover:bg-green-50 text-green-700">
        <Menu className="w-5 h-5" />
      </button>
      <div className="flex items-center gap-2 lg:ml-0 ml-2">
        <Sprout className="w-5 h-5 text-green-600 lg:hidden" />
        <span className="font-bold text-green-800 lg:hidden">Agri Tracker</span>
      </div>
      <div className="flex items-center gap-3">
        <span className="text-sm text-gray-600 hidden sm:block">Welcome, <strong>{user?.name}</strong></span>
        <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
          {user?.name?.charAt(0).toUpperCase()}
        </div>
      </div>
    </header>
  );
};

const Layout = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar isOpen={isOpen} setIsOpen={setIsOpen} />
      <div className="flex-1 flex flex-col lg:ml-64 overflow-hidden">
        <Navbar setIsOpen={setIsOpen} />
        <main className="flex-1 overflow-y-auto p-4 md:p-6">{children}</main>
      </div>
    </div>
  );
};

export default Layout;
