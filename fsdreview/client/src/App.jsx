import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import { SocketProvider } from './context/SocketContext';
import ProtectedRoute from './components/ProtectedRoute';
import Layout from './components/Layout';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Transactions from './pages/Transactions';
import Analytics from './pages/Analytics';
import Weather from './pages/Weather';
import Market from './pages/Market';
import Community from './pages/Community';
import Chatbot from './pages/Chatbot';
import Profile from './pages/Profile';

const PrivatePage = ({ children }) => (
  <ProtectedRoute>
    <Layout>{children}</Layout>
  </ProtectedRoute>
);

export default function App() {
  return (
    <AuthProvider>
      <SocketProvider>
        <BrowserRouter>
          <Toaster position="top-right" toastOptions={{ duration: 3000, style: { borderRadius: '12px', fontSize: '14px' } }} />
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/dashboard" element={<PrivatePage><Dashboard /></PrivatePage>} />
            <Route path="/transactions" element={<PrivatePage><Transactions /></PrivatePage>} />
            <Route path="/analytics" element={<PrivatePage><Analytics /></PrivatePage>} />
            <Route path="/weather" element={<PrivatePage><Weather /></PrivatePage>} />
            <Route path="/market" element={<PrivatePage><Market /></PrivatePage>} />
            <Route path="/community" element={<PrivatePage><Community /></PrivatePage>} />
            <Route path="/chatbot" element={<PrivatePage><Chatbot /></PrivatePage>} />
            <Route path="/profile" element={<PrivatePage><Profile /></PrivatePage>} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </SocketProvider>
    </AuthProvider>
  );
}
