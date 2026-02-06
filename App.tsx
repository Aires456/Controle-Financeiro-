
import React, { useState, useEffect, useCallback } from 'react';
import { Transaction, Category, TransactionType, ForecastResponse } from './types';
import { INITIAL_TRANSACTIONS, INITIAL_CATEGORIES, KIWIFY_LINK, PREMIUM_PRICE } from './constants';
import TransactionForm from './components/TransactionForm';
import PremiumDashboard from './components/PremiumDashboard';
import PremiumAIAgent from './components/PremiumAIAgent';
import Auth from './components/Auth';
import { getFinancialForecast } from './services/geminiService';

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userEmail, setUserEmail] = useState('');
  const [isPremium, setIsPremium] = useState(false);
  const [transactions, setTransactions] = useState<Transaction[]>(INITIAL_TRANSACTIONS);
  const [categories] = useState<Category[]>(INITIAL_CATEGORIES);
  const [showPopup, setShowPopup] = useState(false);
  const [forecast, setForecast] = useState<ForecastResponse | undefined>(undefined);
  const [viewAll, setViewAll] = useState(false);
  const [usageCount, setUsageCount] = useState(0);

  // Psychology Trigger: Reappearing popup every 6 seconds for non-premium
  useEffect(() => {
    if (!isAuthenticated || isPremium) return;

    const interval = setInterval(() => {
      setShowPopup(true);
      setTimeout(() => setShowPopup(false), 4000);
    }, 6000);

    return () => clearInterval(interval);
  }, [isPremium, isAuthenticated]);

  // Load Forecast data only for premium
  useEffect(() => {
    if (isAuthenticated && isPremium && !forecast) {
      getFinancialForecast(transactions).then(setForecast);
    }
  }, [isPremium, transactions, forecast, isAuthenticated]);

  const addTransaction = (newT: Omit<Transaction, 'id'>) => {
    if (!isPremium) {
      if (usageCount >= 4) {
        window.location.href = KIWIFY_LINK;
        return;
      }
      setUsageCount(prev => prev + 1);
    }

    const transaction: Transaction = {
      ...newT,
      id: Math.random().toString(36).substr(2, 9)
    };
    setTransactions(prev => [transaction, ...prev]);
  };

  const totalIncome = transactions
    .filter(t => t.type === TransactionType.INCOME)
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpense = transactions
    .filter(t => t.type === TransactionType.EXPENSE)
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = totalIncome - totalExpense;

  const displayedTransactions = viewAll ? transactions : transactions.slice(0, 5);

  const handleLogin = (email: string) => {
    setUserEmail(email);
    setIsAuthenticated(true);
  };

  if (!isAuthenticated) {
    return <Auth onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen pb-24 bg-slate-50">
      {/* Header com Contraste Elevado */}
      <header className="bg-slate-900 text-white pt-12 pb-28 px-6 relative overflow-hidden">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6 relative z-10">
          <div className="text-center md:text-left">
            <h1 className="text-5xl font-black italic tracking-tighter text-white">
              FINANCE <span className="text-indigo-400">PREMIUM</span>
            </h1>
            <p className="text-slate-300 font-bold text-xl mt-1">Bem-vindo, {userEmail.split('@')[0]}</p>
          </div>
          
          {isPremium ? (
            <div className="px-8 py-5 rounded-2xl text-lg font-black bg-emerald-500 text-white shadow-2xl border-b-4 border-emerald-700">
              ✨ CONTA PREMIUM ATIVA
            </div>
          ) : (
            <a 
              href={KIWIFY_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-5 rounded-2xl text-lg font-black bg-indigo-600 hover:bg-indigo-500 text-white shadow-2xl transform hover:scale-105 active:scale-95 animate-pulse text-center transition-all border-b-4 border-indigo-800"
            >
              🚀 DESBLOQUEAR ACESSO PREMIUM
            </a>
          )}
        </div>
        
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-indigo-600/10 rounded-full blur-3xl"></div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-6 -mt-16">
        {/* Resumo Financeiro */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {/* CARD DE SALDO */}
          <div className="bg-white p-8 rounded-[2.5rem] shadow-2xl border-2 border-indigo-600 relative overflow-hidden transition-all hover:scale-[1.02]">
            <div className="flex items-center gap-4 mb-4">
              <div className="p-3 bg-indigo-600 text-white rounded-2xl shadow-lg shadow-indigo-200">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"></path></svg>
              </div>
              <div>
                <h2 className="text-xl font-black text-slate-900 uppercase tracking-tight">SALDO TOTAL</h2>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest leading-none">Disponível agora</p>
              </div>
            </div>
            <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100 shadow-inner">
              <p className={`text-4xl font-black tracking-tighter ${balance >= 0 ? 'text-indigo-600' : 'text-rose-600'}`}>
                R$ {balance.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
              </p>
            </div>
          </div>

          {/* CARD DE RECEITAS */}
          <div className="bg-white p-8 rounded-[2.5rem] shadow-2xl border-2 border-emerald-500 relative overflow-hidden transition-all hover:scale-[1.02]">
            <div className="flex items-center gap-4 mb-4">
              <div className="p-3 bg-emerald-500 text-white rounded-2xl shadow-lg shadow-emerald-200">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"></path></svg>
              </div>
              <div>
                <h2 className="text-xl font-black text-slate-900 uppercase tracking-tight">TOTAL ENTRADAS</h2>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest leading-none">Suas receitas</p>
              </div>
            </div>
            <div className="bg-emerald-50/50 p-6 rounded-3xl border border-emerald-100 shadow-inner">
              <p className="text-3xl font-black text-emerald-600 tracking-tighter">
                R$ {totalIncome.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
              </p>
            </div>
          </div>

          {/* CARD DE DESPESAS */}
          <div className="bg-white p-8 rounded-[2.5rem] shadow-2xl border-2 border-rose-500 relative overflow-hidden transition-all hover:scale-[1.02]">
            <div className="flex items-center gap-4 mb-4">
              <div className="p-3 bg-rose-500 text-white rounded-2xl shadow-lg shadow-rose-200">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 17h8m0 0V9m0 8l-8-8-4 4-6-6"></path></svg>
              </div>
              <div>
                <h2 className="text-xl font-black text-slate-900 uppercase tracking-tight">TOTAL SAÍDAS</h2>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest leading-none">Suas despesas</p>
              </div>
            </div>
            <div className="bg-rose-50/50 p-6 rounded-3xl border border-rose-100 shadow-inner">
              <p className="text-3xl font-black text-rose-600 tracking-tighter">
                R$ {totalExpense.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-4 sticky top-6">
            <TransactionForm 
              categories={categories} 
              onAdd={addTransaction} 
              usageCount={isPremium ? 0 : usageCount}
              maxUsage={4}
              isPremium={isPremium}
            />
            
            {!isPremium && (
              <div className="mt-6 bg-gradient-to-br from-indigo-600 to-indigo-800 p-8 rounded-[2.5rem] text-white shadow-2xl border-4 border-indigo-500">
                <h4 className="font-black text-2xl mb-3 tracking-tighter">Domine suas finanças</h4>
                <p className="text-indigo-100 text-sm mb-6 font-medium">Desbloqueie agora a inteligência artificial que prevê seus gastos e gera relatórios automáticos.</p>
                <a href={KIWIFY_LINK} target="_blank" rel="noopener noreferrer" className="block text-center bg-white text-indigo-700 font-black py-4 rounded-2xl shadow-lg hover:bg-indigo-50 transition-all transform hover:scale-[1.05]">
                  Acessar Planilha Premium
                </a>
              </div>
            )}
          </div>

          <div className="lg:col-span-8 space-y-8">
            <section className="bg-white rounded-[2.5rem] shadow-2xl border border-slate-200 overflow-hidden">
              <div className="p-8 border-b border-slate-100 flex flex-col sm:flex-row justify-between items-center gap-4 bg-slate-50/50">
                <div className="flex items-center gap-3">
                  <div className="bg-slate-900 text-white p-3 rounded-2xl shadow-lg">
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"></path></svg>
                  </div>
                  <div>
                    <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tight">Histórico de Movimentações</h3>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Acompanhe cada centavo</p>
                  </div>
                </div>
                <button 
                  onClick={() => setViewAll(!viewAll)}
                  className="px-8 py-3 bg-white border-2 border-slate-200 rounded-full text-sm font-black text-slate-900 hover:border-indigo-600 hover:text-indigo-600 transition-all shadow-md active:scale-95"
                >
                  {viewAll ? 'Recolher Lista' : 'Ver Todas as Transações'}
                </button>
              </div>

              <div className={`overflow-x-auto transition-all duration-500 ${viewAll ? 'max-h-[1000px]' : 'max-h-[500px]'} overflow-y-auto custom-scrollbar`}>
                {transactions.length > 0 ? (
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-100/50 border-b border-slate-200">
                        <th className="px-8 py-5 text-xs font-black text-slate-400 uppercase tracking-widest">Data</th>
                        <th className="px-8 py-5 text-xs font-black text-slate-400 uppercase tracking-widest">Categoria</th>
                        <th className="px-8 py-5 text-xs font-black text-slate-400 uppercase tracking-widest">Descrição</th>
                        <th className="px-8 py-5 text-xs font-black text-slate-400 uppercase tracking-widest text-right">Valor</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {displayedTransactions.map((t, idx) => (
                        <tr key={t.id} className={`hover:bg-slate-50 transition-colors ${idx % 2 === 0 ? 'bg-white' : 'bg-slate-50/10'}`}>
                          <td className="px-8 py-6 text-sm font-black text-slate-700">
                            {new Date(t.date).toLocaleDateString('pt-BR')}
                          </td>
                          <td className="px-8 py-6">
                            <span className={`px-5 py-2 rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-sm ${t.type === TransactionType.INCOME ? 'bg-emerald-100 text-emerald-800 border border-emerald-200' : 'bg-rose-100 text-rose-800 border border-rose-200'}`}>
                              {t.category}
                            </span>
                          </td>
                          <td className="px-8 py-6 text-sm font-bold text-slate-500 max-w-[200px] truncate">
                            {t.description || '—'}
                          </td>
                          <td className={`px-8 py-6 text-xl font-black text-right tracking-tighter ${t.type === TransactionType.INCOME ? 'text-emerald-600' : 'text-slate-900'}`}>
                            {t.type === TransactionType.INCOME ? '+' : '-'} R$ {t.amount.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                ) : (
                  <div className="py-24 text-center">
                    <div className="bg-slate-50 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-4 border-4 border-slate-100">
                       <svg className="w-10 h-10 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"></path></svg>
                    </div>
                    <p className="text-slate-400 font-black uppercase tracking-widest text-sm">Nenhuma movimentação registrada</p>
                  </div>
                )}
              </div>
            </section>

            <PremiumDashboard 
              isPremium={isPremium} 
              transactions={transactions} 
              categories={categories} 
              forecast={forecast}
            />

            <PremiumAIAgent 
              isPremium={isPremium} 
              transactions={transactions} 
            />
          </div>
        </div>
      </main>

      <footer className="bg-slate-900 text-slate-400 py-20 px-6 border-t border-slate-800">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-16">
          <div>
            <h5 className="text-white font-black text-2xl mb-6 italic tracking-tighter">FINANCE <span className="text-indigo-400">PREMIUM</span></h5>
            <p className="text-sm leading-relaxed mb-8">O parceiro definitivo para sua liberdade financeira.</p>
          </div>
          <div id="suporte">
            <h6 className="text-white font-black uppercase tracking-widest text-sm mb-8">Suporte ao Cliente</h6>
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 bg-slate-800 rounded-xl">
                <svg className="w-6 h-6 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-widest mb-1 text-slate-500">E-mail de Suporte</p>
                <a href="mailto:hotmartafliado119@gmail.com" className="text-indigo-400 font-black hover:text-indigo-300 transition-colors">hotmartafliado119@gmail.com</a>
              </div>
            </div>
          </div>
          <div>
            <h6 className="text-white font-black uppercase tracking-widest text-sm mb-8">Privacidade & Dados</h6>
            <ul className="space-y-4 text-xs font-medium">
              <li className="flex gap-3">
                <span className="text-emerald-500">✔</span>
                <span>Dados de transação são processados localmente e criptografados.</span>
              </li>
            </ul>
          </div>
        </div>
      </footer>

      {showPopup && !isPremium && (
        <div className="fixed bottom-10 right-10 left-10 md:left-auto md:w-[500px] z-50 animate-bounce">
          <div className="bg-indigo-600 text-white p-10 rounded-[3rem] shadow-[0_35px_60px_-15px_rgba(0,0,0,0.6)] relative border-8 border-indigo-400">
            <button 
              onClick={() => setShowPopup(false)}
              className="absolute -top-6 -right-6 bg-slate-900 text-white w-14 h-14 rounded-full flex items-center justify-center shadow-2xl border-4 border-indigo-400 hover:scale-110 transition-transform active:scale-90"
            >
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M6 18L18 6M6 6l12 12"></path></svg>
            </button>
            <div className="flex gap-8 items-start">
              <div className="bg-white/20 p-5 rounded-[2rem] shrink-0 animate-pulse border border-white/30 shadow-xl">
                <svg className="w-12 h-12 text-yellow-300" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd"></path></svg>
              </div>
              <div>
                <p className="font-black text-2xl mb-2 uppercase tracking-tighter italic">OPORTUNIDADE ÚNICA!</p>
                <p className="text-lg text-indigo-100 font-bold leading-tight">Desbloqueie agora dashboards por apenas <span className="text-white font-black text-3xl block mt-2 underline decoration-yellow-400 decoration-8 underline-offset-4">{PREMIUM_PRICE}</span>.</p>
                <a href={KIWIFY_LINK} target="_blank" rel="noopener noreferrer" className="mt-8 block bg-white text-indigo-700 text-center py-5 rounded-3xl font-black text-xl shadow-2xl hover:shadow-indigo-900 transition-all transform hover:-translate-y-1">
                  DESBLOQUEAR TUDO AGORA 🚀
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
