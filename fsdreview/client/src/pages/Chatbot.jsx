import { useEffect, useState, useRef } from 'react';
import api from '../services/api';
import { Send, Bot, User, Loader, Trash2, Sprout } from 'lucide-react';

const suggestions = [
  'How to treat tomato blight disease?',
  'Best fertilizer for wheat crop?',
  'How to control aphids organically?',
  'What is drip irrigation?',
  'How to improve soil health?',
  'Best time to harvest rice?',
];

export default function Chatbot() {
  const [messages, setMessages] = useState([
    { role: 'bot', text: '🌱 Hello! I\'m your AI Farming Assistant. Ask me anything about crops, diseases, fertilizers, irrigation, or pest control. How can I help you today?' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = async (question) => {
    const q = question || input.trim();
    if (!q) return;
    setMessages(prev => [...prev, { role: 'user', text: q }]);
    setInput('');
    setLoading(true);
    try {
      const { data } = await api.post('/chatbot/chat', { question: q });
      setMessages(prev => [...prev, { role: 'bot', text: data.answer }]);
    } catch {
      setMessages(prev => [...prev, { role: 'bot', text: 'Sorry, I encountered an error. Please try again.' }]);
    } finally {
      setLoading(false);
    }
  };

  const clearChat = () => setMessages([
    { role: 'bot', text: '🌱 Chat cleared! Ask me anything about farming.' }
  ]);

  return (
    <div className="h-[calc(100vh-8rem)] flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
            <Bot className="w-7 h-7 text-green-600" /> AI Farming Assistant
          </h1>
          <p className="text-gray-500 text-sm">Ask questions about crops, diseases, fertilizers & more</p>
        </div>
        <button onClick={clearChat} className="btn-secondary text-sm">
          <Trash2 className="w-4 h-4" /> Clear Chat
        </button>
      </div>

      <div className="flex-1 flex gap-4 overflow-hidden">
        {/* Chat */}
        <div className="flex-1 card p-0 flex flex-col overflow-hidden">
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
            {messages.map((msg, i) => (
              <div key={i} className={`flex items-start gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${msg.role === 'bot' ? 'bg-green-600' : 'bg-blue-600'}`}>
                  {msg.role === 'bot' ? <Sprout className="w-4 h-4 text-white" /> : <User className="w-4 h-4 text-white" />}
                </div>
                <div className={`max-w-2xl px-4 py-3 rounded-2xl text-sm shadow-sm leading-relaxed ${msg.role === 'bot' ? 'bg-white text-gray-800 rounded-tl-sm border border-gray-100' : 'bg-blue-600 text-white rounded-tr-sm'}`}>
                  {msg.text}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-green-600 flex items-center justify-center">
                  <Sprout className="w-4 h-4 text-white" />
                </div>
                <div className="bg-white border border-gray-100 rounded-2xl rounded-tl-sm px-4 py-3 shadow-sm">
                  <div className="flex gap-1">
                    <span className="w-2 h-2 bg-green-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-2 h-2 bg-green-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-2 h-2 bg-green-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          <form onSubmit={(e) => { e.preventDefault(); sendMessage(); }} className="p-4 border-t border-gray-100 bg-white flex gap-3">
            <input className="input flex-1" placeholder="Ask about crop diseases, fertilizers, irrigation..."
              value={input} onChange={e => setInput(e.target.value)} disabled={loading} />
            <button type="submit" disabled={!input.trim() || loading} className="btn-primary px-4">
              {loading ? <Loader className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
            </button>
          </form>
        </div>

        {/* Suggestions */}
        <div className="w-64 flex-shrink-0 hidden lg:flex flex-col gap-3">
          <div className="card">
            <h3 className="font-bold text-gray-800 mb-3 text-sm">💡 Quick Questions</h3>
            <div className="space-y-2">
              {suggestions.map(s => (
                <button key={s} onClick={() => sendMessage(s)} disabled={loading}
                  className="w-full text-left text-xs bg-green-50 hover:bg-green-100 text-green-700 px-3 py-2.5 rounded-xl transition-colors border border-green-100 font-medium">
                  {s}
                </button>
              ))}
            </div>
          </div>
          <div className="card bg-gradient-to-br from-green-600 to-emerald-700 text-white">
            <h3 className="font-bold mb-2 text-sm">🌾 Topics I Can Help With</h3>
            <ul className="text-xs space-y-1.5 text-green-100">
              {['Crop diseases & treatment', 'Fertilizer recommendations', 'Irrigation methods', 'Pest control', 'Organic farming', 'Soil health', 'Harvesting tips', 'Weather impact'].map(t => (
                <li key={t} className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-green-300 rounded-full" />{t}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
