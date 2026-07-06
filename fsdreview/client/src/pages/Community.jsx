import { useEffect, useState, useRef } from 'react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useSocket } from '../context/SocketContext';
import { Send, Search, MessageCircle, Loader, User } from 'lucide-react';

export default function Community() {
  const { user } = useAuth();
  const { socket, onlineUsers } = useSocket();
  const [farmers, setFarmers] = useState([]);
  const [selected, setSelected] = useState(null);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);
  const [sending, setSending] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    api.get('/community/users').then(({ data }) => setFarmers(data));
  }, []);

  useEffect(() => {
    if (!selected) return;
    setLoading(true);
    api.get(`/community/messages/${selected._id}`)
      .then(({ data }) => setMessages(data))
      .finally(() => setLoading(false));
  }, [selected]);

  useEffect(() => {
    if (!socket) return;
    socket.on('receive_message', (msg) => {
      if (selected && (msg.senderId === selected._id || msg.receiverId === selected._id)) {
        setMessages(prev => [...prev, msg]);
      }
    });
    return () => socket.off('receive_message');
  }, [socket, selected]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!input.trim() || !selected) return;
    setSending(true);
    try {
      const { data } = await api.post('/community/messages', { receiverId: selected._id, message: input.trim() });
      setMessages(prev => [...prev, data]);
      socket?.emit('send_message', { ...data, senderId: user._id, receiverId: selected._id });
      setInput('');
    } catch { }
    finally { setSending(false); }
  };

  const filtered = farmers.filter(f => f.name.toLowerCase().includes(search.toLowerCase()) || f.location?.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="h-[calc(100vh-8rem)] flex gap-4">
      {/* Farmers List */}
      <div className="w-72 flex-shrink-0 card p-0 flex flex-col overflow-hidden">
        <div className="p-4 border-b border-gray-100">
          <h2 className="font-bold text-gray-800 mb-3">Farmer Community</h2>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input className="input pl-9 text-sm" placeholder="Search farmers..." value={search} onChange={e => setSearch(e.target.value)} />
          </div>
        </div>
        <div className="flex-1 overflow-y-auto">
          {filtered.map(f => (
            <button key={f._id} onClick={() => setSelected(f)}
              className={`w-full flex items-center gap-3 p-4 hover:bg-green-50 transition-colors border-b border-gray-50 text-left ${selected?._id === f._id ? 'bg-green-50 border-l-4 border-l-green-500' : ''}`}>
              <div className="relative">
                <div className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                  {f.name.charAt(0).toUpperCase()}
                </div>
                {onlineUsers.includes(f._id) && (
                  <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-400 border-2 border-white rounded-full" />
                )}
              </div>
              <div className="overflow-hidden">
                <p className="font-semibold text-gray-800 text-sm truncate">{f.name}</p>
                <p className="text-xs text-gray-400 truncate">{f.farmType || f.location || 'Farmer'}</p>
              </div>
            </button>
          ))}
          {filtered.length === 0 && (
            <div className="text-center py-8 text-gray-400 text-sm">No farmers found</div>
          )}
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 card p-0 flex flex-col overflow-hidden">
        {selected ? (
          <>
            {/* Chat Header */}
            <div className="p-4 border-b border-gray-100 flex items-center gap-3 bg-white">
              <div className="relative">
                <div className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center text-white font-bold">
                  {selected.name.charAt(0).toUpperCase()}
                </div>
                {onlineUsers.includes(selected._id) && (
                  <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-400 border-2 border-white rounded-full" />
                )}
              </div>
              <div>
                <p className="font-bold text-gray-800">{selected.name}</p>
                <p className="text-xs text-gray-400">
                  {onlineUsers.includes(selected._id) ? '🟢 Online' : '⚫ Offline'} • {selected.farmType || 'Farmer'}
                </p>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50">
              {loading ? (
                <div className="flex items-center justify-center h-full">
                  <Loader className="w-8 h-8 text-green-500 animate-spin" />
                </div>
              ) : messages.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-gray-400">
                  <MessageCircle className="w-12 h-12 mb-3 opacity-30" />
                  <p>Start a conversation with {selected.name}</p>
                </div>
              ) : (
                messages.map((msg, i) => {
                  const isMine = msg.senderId === user._id || msg.senderId?._id === user._id;
                  return (
                    <div key={i} className={`flex ${isMine ? 'justify-end' : 'justify-start'}`}>
                      <div className={`max-w-xs lg:max-w-md px-4 py-2.5 rounded-2xl text-sm shadow-sm ${isMine ? 'bg-green-600 text-white rounded-br-sm' : 'bg-white text-gray-800 rounded-bl-sm border border-gray-100'}`}>
                        <p>{msg.message}</p>
                        <p className={`text-xs mt-1 ${isMine ? 'text-green-200' : 'text-gray-400'}`}>
                          {new Date(msg.createdAt).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}
                        </p>
                      </div>
                    </div>
                  );
                })
              )}
              <div ref={bottomRef} />
            </div>

            {/* Input */}
            <form onSubmit={sendMessage} className="p-4 border-t border-gray-100 bg-white flex gap-3">
              <input className="input flex-1" placeholder={`Message ${selected.name}...`}
                value={input} onChange={e => setInput(e.target.value)} />
              <button type="submit" disabled={!input.trim() || sending} className="btn-primary px-4">
                {sending ? <Loader className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
              </button>
            </form>
          </>
        ) : (
          <div className="flex flex-col items-center justify-center h-full text-gray-400">
            <MessageCircle className="w-16 h-16 mb-4 opacity-20" />
            <h3 className="text-lg font-semibold text-gray-500">Select a Farmer to Chat</h3>
            <p className="text-sm mt-1">Connect with farmers from across India</p>
          </div>
        )}
      </div>
    </div>
  );
}
