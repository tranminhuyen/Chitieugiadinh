import { Member, Category, TransactionType, Budget, Account } from './types';

export const INITIAL_MEMBERS: Member[] = [
  { id: '1', name: 'Bố', avatarColor: 'bg-blue-500' },
  { id: '2', name: 'Mẹ', avatarColor: 'bg-pink-500' },
  { id: '3', name: 'Con Trai', avatarColor: 'bg-green-500' },
  { id: '4', name: 'Con Gái', avatarColor: 'bg-yellow-500' },
];

export const ACCOUNTS: Account[] = [
    { id: 'acc1', name: 'Tiền mặt', initialBalance: 1000000, icon: 'wallet' },
    { id: 'acc2', name: 'Ngân hàng', initialBalance: 10000000, icon: 'bank' },
];

export const CATEGORIES: Category[] = [
  // Expenses
  { id: 'cat1', name: 'Ăn uống', type: TransactionType.EXPENSE },
  { id: 'cat2', name: 'Di chuyển', type: TransactionType.EXPENSE },
  { id: 'cat3', name: 'Hóa đơn', type: TransactionType.EXPENSE },
  { id: 'cat4', name: 'Mua sắm', type: TransactionType.EXPENSE },
  { id: 'cat5', name: 'Giải trí', type: TransactionType.EXPENSE },
  { id: 'cat6', name: 'Giáo dục', type: TransactionType.EXPENSE },
  { id: 'cat7', name: 'Sức khỏe', type: TransactionType.EXPENSE },
  { id: 'cat8', name: 'Khác', type: TransactionType.EXPENSE },
  
  // Incomes
  { id: 'cat9', name: 'Lương', type: TransactionType.INCOME },
  { id: 'cat10', name: 'Thưởng', type: TransactionType.INCOME },
  { id: 'cat11', name: 'Đầu tư', type: TransactionType.INCOME },
  { id: 'cat12', name: 'Quà tặng', type: TransactionType.INCOME },
];

export const INITIAL_BUDGETS: Budget[] = [
  // Budgets for the current month
  { id: 'bud1', categoryId: 'cat1', limit: 3000000, period: new Date().toISOString().slice(0, 7) }, // Ăn uống
  { id: 'bud2', categoryId: 'cat4', limit: 1500000, period: new Date().toISOString().slice(0, 7) }, // Mua sắm
  { id: 'bud3', categoryId: 'cat5', limit: 500000, period: new Date().toISOString().slice(0, 7) }, // Giải trí
];