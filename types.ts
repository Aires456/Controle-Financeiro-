
export enum TransactionType {
  INCOME = 'Receita',
  EXPENSE = 'Despesa'
}

export interface Transaction {
  id: string;
  date: string;
  type: TransactionType;
  category: string;
  amount: number;
  description: string;
}

export interface Category {
  name: string;
  type: TransactionType;
  monthlyLimit: number;
}

export interface ForecastResponse {
  analysis: string;
  prediction: string;
  confidence: number;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
