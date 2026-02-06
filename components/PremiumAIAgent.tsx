
import React, { useState, useRef, useEffect } from 'react';
import { Transaction, ChatMessage } from '../types';
import { chatWithAI } from '../services/geminiService';
import PremiumLocked from './PremiumLocked';

interface PremiumAIAgentProps {
  isPremium: boolean;
  transactions: Transaction[];
}

const PremiumAIAgent: React.FC<PremiumAIAgentProps> = ({ isPremium, transactions }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: 'Olá, sou o seu Mentor de Riqueza IA. Como posso ajudar você a multiplicar seu patrimônio hoje?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading || !isPremium) return;

    const userMsg: ChatMessage = { role: 'user', text: input };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInput('');
    setIsLoading(true);

    const responseText = await chatWithAI(newMessages, transactions);
    setMessages(prev => [...prev, { role: 'model', text: responseText }]);
    setIsLoading(false);
  };

  return (
    <div className="relative mt-12 bg-slate-900 rounded-[3rem] shadow-2xl border-8 border-slate-800 overflow-hidden min-h-[500px] flex flex-col">
      {!isPremium && <PremiumLocked />}
      
      <div className={`flex-1 flex flex-col ${!isPremium ? 'blur-premium opacity-40' : ''}`}>
        {/* Header do Chat */}
        <div className="p-8 border-b border-white/10 flex items-center gap-4 bg-gradient-to-r from-indigo-900 to-slate-900">
          <div className="w-12 h-12 bg-indigo-500 rounded-2xl flex items-center justify-center shadow-lg animate-pulse">
            <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
          </div>
          <div>
            <h3 className="text-white font-black text-xl tracking-tight uppercase">Mentor de Riqueza IA</h3>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-emerald-500 rounded-full animate-ping"></span>
              <span className="text-[10px] font-black text-emerald-500 uppercase tracking-widest">Consultor Online</span>
            </div>
          </div>
        </div>

        {/* Mensagens */}
        <div ref={scrollRef} className="flex-1 p-8 space-y-6 overflow-y-auto max-h-[400px] custom-scrollbar">
          {messages.map((m, idx) => (
            <div key={idx} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[80%] p-5 rounded-3xl font-medium text-sm leading-relaxed ${
                m.role === 'user' 
                ? 'bg-indigo-600 text-white rounded-tr-none shadow-xl' 
                : 'bg-slate-800 text-slate-200 rounded-tl-none border border-white/5 shadow-inner'
              }`}>
                {m.text}
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex justify-start animate-pulse">
              <div className="bg-slate-800 p-5 rounded-3xl rounded-tl-none text-slate-400 text-xs font-black uppercase tracking-widest">
                Mentor está analisando seus dados...
              </div>
            </div>
          )}
        </div>

        {/* Input */}
        <form onSubmit={handleSend} className="p-6 bg-slate-800/50 border-t border-white/10 flex gap-4">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Pergunte sobre investimentos, dívidas ou economias..."
            className="flex-1 bg-slate-900 text-white p-5 rounded-2xl outline-none border-2 border-white/5 focus:border-indigo-500 transition-all font-medium text-sm"
            disabled={!isPremium || isLoading}
          />
          <button
            type="submit"
            disabled={!isPremium || isLoading}
            className="bg-indigo-600 hover:bg-indigo-500 text-white p-5 rounded-2xl transition-all transform active:scale-95 disabled:opacity-50 shadow-xl"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
          </button>
        </form>
      </div>
    </div>
  );
};

export default PremiumAIAgent;
