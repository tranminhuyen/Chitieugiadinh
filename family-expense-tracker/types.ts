export enum TransactionType {
  INCOME = 'INCOME',
  EXPENSE = 'EXPENSE',
}

export interface Member {
  id: string;
  name: string;
  avatarColor: string;
}

export interface Category {
  id: string;
  name: string;
  type: TransactionType;
}

export interface Account {
  id: string;
  name: string;
  initialBalance: number;
  icon: 'wallet' | 'bank' | 'card';
}

export interface Transaction {
  id: string;
  amount: number;
  type: TransactionType;
  category: Category;
  memberId: string;
  description: string;
  date: string; // ISO string format
  accountId: string;
}

export interface Budget {
  id: string;
  categoryId: string;
  limit: number;
  period: string; // YYYY-MM format
}
