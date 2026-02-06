
import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend, CartesianGrid } from 'recharts';
import { Transaction, Category, TransactionType, ForecastResponse } from '../types';
import PremiumLocked from './PremiumLocked';

interface PremiumDashboardProps {
  isPremium: boolean;
  transactions: Transaction[];
  categories: Category[];
  forecast?: ForecastResponse;
}

const COLORS = ['#6366f1', '#10b981', '#f43f5e', '#f59e0b', '#8b5cf6', '#ec4899'];

const PremiumDashboard: React.FC<PremiumDashboardProps> = ({ isPremium, transactions, categories, forecast }) => {
  // Aggregate data for Pie Chart (Expenses by category)
  const expenseData = transactions
    .filter(t => t.type === TransactionType.EXPENSE)
    .reduce((acc: any[], curr) => {
      const existing = acc.find(a => a.name === curr.category);
      if (existing) {
        existing.value += curr.amount;
      } else {
        acc.push({ name: curr.category, value: curr.amount });
      }
      return acc;
    }, []);

  // Data for Comparison Bar Chart
  const totalIncome = transactions
    .filter(t => t.type === TransactionType.INCOME)
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpense = transactions
    .filter(t => t.type === TransactionType.EXPENSE)
    .reduce((sum, t) => sum + t.amount, 0);

  const comparisonData = [
    {
      name: 'Total Mensal',
      Receita: totalIncome,
      Despesa: totalExpense,
    },
  ];

  // Alertas por categoria
  const alerts = categories
    .filter(c => c.monthlyLimit > 0)
    .map(c => {
      const total = transactions
        .filter(t => t.category === c.name && t.type === TransactionType.EXPENSE)
        .reduce((sum, t) => sum + t.amount, 0);
      const usagePercent = (total / c.monthlyLimit) * 100;
      return { ...c, total, usagePercent };
    })
    .filter(a => a.usagePercent > 80);

  return (
    <div className="relative min-h-[600px] mt-8">
      {!isPremium && <PremiumLocked />}
      
      <div className={`grid grid-cols-1 md:grid-cols-2 gap-6 ${!isPremium ? 'blur-premium opacity-40' : ''}`}>
        {/* Gráfico de Gastos por Categoria */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <h3 className="text-lg font-bold mb-6 text-slate-800">Despesas por Categoria</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={expenseData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {expenseData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value: number) => `R$ ${value.toLocaleString('pt-BR')}`} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Gráfico de Comparação Receita vs Despesa */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <h3 className="text-lg font-bold mb-6 text-slate-800">Receita vs Despesa</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={comparisonData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip formatter={(value: number) => `R$ ${value.toLocaleString('pt-BR')}`} />
                <Legend />
                <Bar dataKey="Receita" fill="#10b981" radius={[4, 4, 0, 0]} barSize={40} />
                <Bar dataKey="Despesa" fill="#f43f5e" radius={[4, 4, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Alertas de Limite */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <h3 className="text-lg font-bold mb-6 text-slate-800">Alertas de Limite</h3>
          <div className="space-y-4">
            {alerts.length > 0 ? (
              alerts.map(alert => (
                <div key={alert.name} className="p-4 rounded-xl border border-rose-100 bg-rose-50">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-bold text-rose-700">{alert.name}</span>
                    <span className="text-sm font-medium text-rose-600">{alert.usagePercent.toFixed(1)}% utilizado</span>
                  </div>
                  <div className="w-full bg-rose-200 rounded-full h-2">
                    <div 
                      className="bg-rose-500 h-2 rounded-full" 
                      style={{ width: `${Math.min(alert.usagePercent, 100)}%` }}
                    ></div>
                  </div>
                  <p className="mt-2 text-xs text-rose-600">Limite: R$ {alert.monthlyLimit.toLocaleString('pt-BR')} | Gasto: R$ {alert.total.toLocaleString('pt-BR')}</p>
                </div>
              ))
            ) : (
              <div className="text-center py-10 text-slate-400">
                <svg className="w-12 h-12 mx-auto mb-3 opacity-20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                <p>Nenhum alerta crítico detectado.</p>
              </div>
            )}
          </div>
        </div>

        {/* AI Financial Forecast */}
        <div className="md:col-span-2 bg-indigo-900 text-white p-8 rounded-3xl shadow-xl overflow-hidden relative">
          <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-indigo-500 rounded-full opacity-20 blur-3xl"></div>
          <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-64 h-64 bg-indigo-400 rounded-full opacity-20 blur-3xl"></div>
          
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-6">
              <span className="bg-indigo-600/50 p-3 rounded-2xl border border-indigo-400/30">
                <svg className="w-6 h-6 text-indigo-200" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
              </span>
              <h3 className="text-2xl font-bold">Previsão Financeira (IA)</h3>
            </div>
            
            {forecast ? (
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h4 className="text-indigo-200 text-sm font-bold uppercase tracking-wider mb-2">Análise de Comportamento</h4>
                  <p className="text-lg leading-relaxed text-indigo-50">{forecast.analysis}</p>
                </div>
                <div className="bg-indigo-800/50 p-6 rounded-2xl border border-indigo-700/50">
                  <h4 className="text-indigo-200 text-sm font-bold uppercase tracking-wider mb-2">Previsão Próximo Mês</h4>
                  <p className="text-2xl font-black mb-4">{forecast.prediction}</p>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-indigo-300">Confiabilidade da IA:</span>
                    <div className="flex-1 bg-indigo-900 rounded-full h-1.5 overflow-hidden">
                      <div className="bg-emerald-400 h-full" style={{ width: `${forecast.confidence}%` }}></div>
                    </div>
                    <span className="text-xs font-bold text-emerald-400">{forecast.confidence}%</span>
                  </div>
                </div>
              </div>
            ) : (
              <p className="animate-pulse">Calculando previsões inteligentes...</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PremiumDashboard;
