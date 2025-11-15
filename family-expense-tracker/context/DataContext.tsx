
import React, { createContext, useContext, useState, useEffect, ReactNode, useCallback } from 'react';
import { Transaction, Member, TransactionType, Budget, Account } from '../types';
import { INITIAL_MEMBERS, CATEGORIES, INITIAL_BUDGETS, ACCOUNTS } from '../constants';

const generateInitialTransactions = (accounts: Account[]): Transaction[] => {
    if (accounts.length === 0) return [];
    const today = new Date();
    return [
        { id: 'tx1', amount: 5000000, type: TransactionType.INCOME, category: CATEGORIES[8], memberId: '1', description: 'Lương tháng', date: today.toISOString(), accountId: accounts[1]?.id || accounts[0]?.id },
        { id: 'tx2', amount: 200000, type: TransactionType.EXPENSE, category: CATEGORIES[0], memberId: '2', description: 'Đi chợ', date: new Date(new Date().setDate(today.getDate() - 1)).toISOString(), accountId: accounts[0]?.id },
        { id: 'tx3', amount: 50000, type: TransactionType.EXPENSE, category: CATEGORIES[1], memberId: '3', description: 'Tiền xăng', date: new Date(new Date().setDate(today.getDate() - 2)).toISOString(), accountId: accounts[0]?.id },
        { id: 'tx4', amount: 1200000, type: TransactionType.EXPENSE, category: CATEGORIES[3], memberId: '2', description: 'Quần áo mới', date: new Date(new Date().setDate(today.getDate() - 3)).toISOString(), accountId: accounts[1]?.id || accounts[0]?.id },
    ];
};

interface DataContextType {
  transactions: Transaction[];
  members: Member[];
  budgets: Budget[];
  accounts: Account[];
  currentMember: Member;
  setCurrentMember: (member: Member) => void;
  addTransaction: (transaction: Omit<Transaction, 'id'>) => void;
  deleteTransaction: (id: string) => void;
  addBudget: (budget: Omit<Budget, 'id'>) => void;
  updateBudget: (id: string, newLimit: number) => void;
  deleteBudget: (id: string) => void;
  addAccount: (account: Omit<Account, 'id'>) => void;
  updateAccount: (id: string, updatedAccount: Partial<Omit<Account, 'id'>>) => void;
  deleteAccount: (id: string) => void;
  addMember: (member: Omit<Member, 'id'>) => void;
  updateMember: (id: string, updatedMember: Partial<Omit<Member, 'id'>>) => void;
  deleteMember: (id: string) => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider = ({ children }: { children: ReactNode }) => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [budgets, setBudgets] = useState<Budget[]>([]);
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [members, setMembers] = useState<Member[]>([]);
  const [currentMember, setCurrentMember] = useState<Member>(INITIAL_MEMBERS[0]);

  useEffect(() => {
    try {
      const storedMembers = localStorage.getItem('family-expense-members');
      const loadedMembers = storedMembers ? JSON.parse(storedMembers) : INITIAL_MEMBERS;
      setMembers(loadedMembers);

      const storedMember = localStorage.getItem('family-expense-current-member');
      if (storedMember && loadedMembers.some(m => m.id === JSON.parse(storedMember).id)) {
        setCurrentMember(JSON.parse(storedMember));
      } else if (loadedMembers.length > 0) {
        setCurrentMember(loadedMembers[0]);
      }

      const storedAccounts = localStorage.getItem('family-expense-accounts');
      const loadedAccounts = storedAccounts ? JSON.parse(storedAccounts) : ACCOUNTS;
      setAccounts(loadedAccounts);

      const storedTransactions = localStorage.getItem('family-expense-transactions');
      if (storedTransactions) {
        setTransactions(JSON.parse(storedTransactions));
      } else {
        setTransactions(generateInitialTransactions(loadedAccounts));
      }

      const storedBudgets = localStorage.getItem('family-expense-budgets');
      if (storedBudgets) {
        setBudgets(JSON.parse(storedBudgets));
      } else {
        setBudgets(INITIAL_BUDGETS);
      }
    } catch (error) {
      console.error("Failed to load data from localStorage", error);
      setMembers(INITIAL_MEMBERS);
      setCurrentMember(INITIAL_MEMBERS[0]);
      setAccounts(ACCOUNTS);
      setTransactions(generateInitialTransactions(ACCOUNTS));
      setBudgets(INITIAL_BUDGETS);
    }
  }, []);

  const persistData = useCallback((key: string, data: any) => {
    try {
      localStorage.setItem(key, JSON.stringify(data));
    } catch (error) {
      console.error(`Failed to save ${key} to localStorage`, error);
    }
  }, []);

  const handleSetCurrentMember = (member: Member) => {
    setCurrentMember(member);
    persistData('family-expense-current-member', member);
  }

  const addTransaction = (transaction: Omit<Transaction, 'id'>) => {
    const newTransaction: Transaction = { ...transaction, id: new Date().toISOString() };
    setTransactions(prev => {
      const updated = [...prev, newTransaction];
      persistData('family-expense-transactions', updated);
      return updated;
    });
  };

  const deleteTransaction = (id: string) => {
    setTransactions(prev => {
      const updated = prev.filter(tx => tx.id !== id);
      persistData('family-expense-transactions', updated);
      return updated;
    });
  };

  const addBudget = (budget: Omit<Budget, 'id'>) => {
    const newBudget: Budget = { ...budget, id: new Date().toISOString() };
    setBudgets(prev => {
      const updated = [...prev, newBudget];
      persistData('family-expense-budgets', updated);
      return updated;
    });
  };

  const updateBudget = (id: string, newLimit: number) => {
    setBudgets(prev => {
        const updated = prev.map(b => b.id === id ? { ...b, limit: newLimit } : b);
        persistData('family-expense-budgets', updated);
        return updated;
    });
  };

  const deleteBudget = (id: string) => {
    setBudgets(prev => {
      const updated = prev.filter(b => b.id !== id);
      persistData('family-expense-budgets', updated);
      return updated;
    });
  };

  const addAccount = (account: Omit<Account, 'id'>) => {
    const newAccount: Account = { ...account, id: new Date().toISOString() };
    setAccounts(prev => {
      const updated = [...prev, newAccount];
      persistData('family-expense-accounts', updated);
      return updated;
    });
  };

  const updateAccount = (id: string, updatedAccount: Partial<Omit<Account, 'id'>>) => {
    setAccounts(prev => {
        const updated = prev.map(acc => acc.id === id ? { ...acc, ...updatedAccount } : acc);
        persistData('family-expense-accounts', updated);
        return updated;
    });
  };

  const deleteAccount = (id: string) => {
    const isAccountInUse = transactions.some(tx => tx.accountId === id);
    if (isAccountInUse) {
      alert('Không thể xóa tài khoản này vì đã có giao dịch liên quan.');
      return;
    }
    setAccounts(prev => {
      const updated = prev.filter(acc => acc.id !== id);
      persistData('family-expense-accounts', updated);
      return updated;
    });
  };

  const addMember = (member: Omit<Member, 'id'>) => {
    const newMember: Member = { ...member, id: new Date().toISOString() };
    setMembers(prev => {
        const updated = [...prev, newMember];
        persistData('family-expense-members', updated);
        return updated;
    });
  };

  const updateMember = (id: string, updatedMember: Partial<Omit<Member, 'id'>>) => {
      setMembers(prev => {
          const updated = prev.map(m => m.id === id ? { ...m, ...updatedMember } : m);
          persistData('family-expense-members', updated);
          if (currentMember.id === id) {
            handleSetCurrentMember({ ...currentMember, ...updatedMember });
          }
          return updated;
      });
  };

  const deleteMember = (id: string) => {
      if (members.length <= 1) {
          alert('Không thể xóa thành viên cuối cùng.');
          return;
      }
      const isMemberInUse = transactions.some(tx => tx.memberId === id);
      if (isMemberInUse) {
          alert('Không thể xóa thành viên này vì đã có giao dịch liên quan.');
          return;
      }
      
      if (currentMember.id === id) {
          const newCurrentMember = members.find(m => m.id !== id);
          if (newCurrentMember) {
              handleSetCurrentMember(newCurrentMember);
          }
      }

      setMembers(prev => {
          const updated = prev.filter(m => m.id !== id);
          persistData('family-expense-members', updated);
          return updated;
      });
  };


  return (
    <DataContext.Provider value={{ 
        transactions, members, budgets, accounts, currentMember, 
        setCurrentMember: handleSetCurrentMember, addTransaction, deleteTransaction, 
        addBudget, updateBudget, deleteBudget,
        addAccount, updateAccount, deleteAccount,
        addMember, updateMember, deleteMember
    }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};