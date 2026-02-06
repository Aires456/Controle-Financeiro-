
import React, { useState } from 'react';
import { TransactionType, Category, Transaction } from '../types';

interface TransactionFormProps {
  categories: Category[];
  onAdd: (transaction: Omit<Transaction, 'id'>) => void;
  usageCount: number;
  maxUsage: number;
  isPremium: boolean;
}

const TransactionForm: React.FC<TransactionFormProps> = ({ 
  categories, 
  onAdd, 
  usageCount, 
  maxUsage, 
  isPremium 
}) => {
  const [type, setType] = useState<TransactionType>(TransactionType.EXPENSE);
  const [category, setCategory] = useState('');
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

  const filteredCategories = categories.filter(c => c.type === type);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!category || !amount) return;

    onAdd({
      type,
      category,
      amount: parseFloat(amount),
      description,
      date
    });

    setAmount('');
    setDescription('');
    setCategory('');
  };

  const remaining = maxUsage - usageCount;

  return (
    <div className="bg-white p-8 rounded-[2.5rem] shadow-2xl border border-slate-200 overflow-hidden relative">
      <div className={`absolute top-0 left-0 w-2 h-full ${isPremium ? 'bg-emerald-500' : 'bg-indigo-600'}`}></div>
      
      <div className="flex justify-between items-start mb-8">
        <h3 className="text-2xl font-black flex items-center gap-3 text-slate-900 uppercase tracking-tighter">
          <span className="bg-indigo-100 p-2.5 rounded-2xl text-indigo-600">
            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path></svg>
          </span>
          Novo Lançamento
        </h3>
        {!isPremium && (
          <div className="text-right">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-tight">Uso Grátis</p>
            <p className={`text-sm font-black ${remaining <= 1 ? 'text-rose-500 animate-pulse' : 'text-indigo-600'}`}>
              {usageCount}/{maxUsage}
            </p>
          </div>
        )}
      </div>

      <div className="grid grid-cols-2 gap-4 mb-8">
        <button
          type="button"
          onClick={() => {
            setType(TransactionType.INCOME);
            setCategory('');
          }}
          className={`py-5 rounded-3xl font-black text-sm uppercase tracking-widest transition-all transform active:scale-95 ${type === TransactionType.INCOME ? 'bg-emerald-500 text-white shadow-xl shadow-emerald-100 ring-4 ring-emerald-50' : 'bg-slate-100 text-slate-500 hover:bg-slate-200'}`}
        >
          Entrada
        </button>
        <button
          type="button"
          onClick={() => {
            setType(TransactionType.EXPENSE);
            setCategory('');
          }}
          className={`py-5 rounded-3xl font-black text-sm uppercase tracking-widest transition-all transform active:scale-95 ${type === TransactionType.EXPENSE ? 'bg-rose-500 text-white shadow-xl shadow-rose-100 ring-4 ring-rose-50' : 'bg-slate-100 text-slate-500 hover:bg-slate-200'}`}
        >
          Saída
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2 px-1">Selecione a Categoria</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full p-5 bg-slate-50 rounded-2xl border-2 border-slate-100 focus:border-indigo-500 focus:ring-0 outline-none font-bold text-slate-700 appearance-none transition-all shadow-inner"
            required
          >
            <option value="">Clique para selecionar...</option>
            {filteredCategories.map(cat => (
              <option key={cat.name} value={cat.name}>{cat.name}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2 px-1">Valor do Lançamento</label>
          <div className="relative">
            <span className="absolute left-5 top-1/2 -translate-y-1/2 font-black text-slate-400">R$</span>
            <input
              type="number"
              step="0.01"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0,00"
              className="w-full p-5 pl-12 bg-slate-50 rounded-2xl border-2 border-slate-100 focus:border-indigo-500 outline-none font-black text-xl text-slate-900 transition-all shadow-inner"
              required
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6">
          <div>
            <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2 px-1">Data</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full p-5 bg-slate-50 rounded-2xl border-2 border-slate-100 focus:border-indigo-500 outline-none font-bold text-slate-700 transition-all shadow-inner"
              required
            />
          </div>
          <div>
            <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2 px-1">Observação (Opcional)</label>
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Ex: Aluguel do mês"
              className="w-full p-5 bg-slate-50 rounded-2xl border-2 border-slate-100 focus:border-indigo-500 outline-none font-bold text-slate-700 transition-all shadow-inner"
            />
          </div>
        </div>

        <button
          type="submit"
          className={`w-full text-white py-6 rounded-[2rem] font-black text-lg uppercase tracking-tighter transition-all shadow-2xl transform hover:-translate-y-1 active:translate-y-0 mt-4 ${
            !isPremium && usageCount >= maxUsage 
            ? 'bg-rose-600 animate-pulse' 
            : 'bg-slate-900 hover:bg-slate-800'
          }`}
        >
          {!isPremium && usageCount >= maxUsage ? 'DESBLOQUEAR PREMIUM 🚀' : 'Confirmar Lançamento ✅'}
        </button>
        {!isPremium && usageCount >= maxUsage && (
          <p className="text-[10px] text-center text-rose-500 font-black uppercase tracking-widest animate-pulse">
            Você atingiu o limite gratuito. Redirecionando...
          </p>
        )}
      </form>
    </div>
  );
};

export default TransactionForm;
