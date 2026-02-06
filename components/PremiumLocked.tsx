
import React from 'react';
import { KIWIFY_LINK, PREMIUM_PRICE } from '../constants';

const PremiumLocked: React.FC = () => {
  return (
    <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-white/60 backdrop-blur-md rounded-2xl p-6 text-center border-2 border-dashed border-indigo-200">
      <div className="bg-indigo-600 p-4 rounded-full text-white mb-4 animate-bounce">
        <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path></svg>
      </div>
      <h2 className="text-2xl font-black text-slate-900 mb-2 italic">RECURSO PREMIUM</h2>
      <p className="text-slate-600 mb-6 max-w-xs">
        Desbloqueie dashboards avançados, alertas e previsões completas por apenas <span className="font-bold text-indigo-600">{PREMIUM_PRICE}</span>.
      </p>
      <a
        href={KIWIFY_LINK}
        target="_blank"
        rel="noopener noreferrer"
        className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3 rounded-full font-bold shadow-xl transition-all transform hover:scale-105"
      >
        Desbloquear Agora 🚀
      </a>
      <p className="mt-4 text-xs text-slate-400">Milhares de pessoas já melhoraram suas finanças com esta planilha.</p>
    </div>
  );
};

export default PremiumLocked;
