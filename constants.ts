
import { Transaction, Category, TransactionType } from './types';

export const KIWIFY_LINK = "https://pay.kiwify.com.br/i8FEuLk";
export const PREMIUM_PRICE = "R$ 19,99";

export const INITIAL_CATEGORIES: Category[] = [
  // Receitas (Income)
  { name: 'Salário', type: TransactionType.INCOME, monthlyLimit: 0 },
  { name: 'Freelance', type: TransactionType.INCOME, monthlyLimit: 0 },
  { name: 'Investimentos', type: TransactionType.INCOME, monthlyLimit: 0 },
  { name: 'Vendas', type: TransactionType.INCOME, monthlyLimit: 0 },
  { name: 'Presentes', type: TransactionType.INCOME, monthlyLimit: 0 },
  { name: 'Bônus', type: TransactionType.INCOME, monthlyLimit: 0 },
  { name: 'Reembolso', type: TransactionType.INCOME, monthlyLimit: 0 },
  
  // Despesas (Expense)
  { name: 'Alimentação', type: TransactionType.EXPENSE, monthlyLimit: 800 },
  { name: 'Transporte', type: TransactionType.EXPENSE, monthlyLimit: 350 },
  { name: 'Lazer', type: TransactionType.EXPENSE, monthlyLimit: 250 },
  { name: 'Moradia', type: TransactionType.EXPENSE, monthlyLimit: 1500 },
  { name: 'Educação', type: TransactionType.EXPENSE, monthlyLimit: 400 },
  { name: 'Saúde', type: TransactionType.EXPENSE, monthlyLimit: 300 },
  { name: 'Assinaturas', type: TransactionType.EXPENSE, monthlyLimit: 120 },
  { name: 'Compras', type: TransactionType.EXPENSE, monthlyLimit: 400 },
  { name: 'Serviços (Luz/Água/Net)', type: TransactionType.EXPENSE, monthlyLimit: 450 },
  { name: 'Pets', type: TransactionType.EXPENSE, monthlyLimit: 200 },
  { name: 'Seguros', type: TransactionType.EXPENSE, monthlyLimit: 150 },
  { name: 'Beleza/Cuidado Pessoal', type: TransactionType.EXPENSE, monthlyLimit: 200 },
  { name: 'Emergências', type: TransactionType.EXPENSE, monthlyLimit: 500 },
  { name: 'Dívidas/Empréstimos', type: TransactionType.EXPENSE, monthlyLimit: 300 },
  { name: 'Outros', type: TransactionType.EXPENSE, monthlyLimit: 100 },
];

export const INITIAL_TRANSACTIONS: Transaction[] = [
  { id: '1', date: '2026-02-06', type: TransactionType.INCOME, category: 'Salário', amount: 1000, description: 'Recebimento mensal' },
  { id: '2', date: '2026-02-06', type: TransactionType.EXPENSE, category: 'Alimentação', amount: 50, description: 'Mercado' },
  { id: '3', date: '2026-02-06', type: TransactionType.EXPENSE, category: 'Transporte', amount: 30, description: 'Uber' },
  { id: '4', date: '2026-02-07', type: TransactionType.INCOME, category: 'Freelance', amount: 200, description: 'Projeto online' },
];
