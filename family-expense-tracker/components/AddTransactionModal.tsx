import React, { useState, useEffect } from 'react';
import { useData } from '../context/DataContext';
import { Transaction, TransactionType, Category, Member, Budget, Account } from '../types';
import { CATEGORIES } from '../constants';
import { XIcon, EditIcon, TrashIcon, PlusIcon } from './icons';

interface AddTransactionModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AddTransactionModal: React.FC<AddTransactionModalProps> = ({ isOpen, onClose }) => {
  const { addTransaction, currentMember, members, accounts } = useData();
  
  const [type, setType] = useState<TransactionType>(TransactionType.EXPENSE);
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [memberId, setMemberId] = useState(currentMember.id);
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [accountId, setAccountId] = useState('');
  const [filteredCategories, setFilteredCategories] = useState<Category[]>([]);

  useEffect(() => {
    setMemberId(currentMember.id);
  }, [currentMember]);

  useEffect(() => {
    if (accounts.length > 0 && !accountId) {
      setAccountId(accounts[0].id);
    }
  }, [accounts, accountId]);

  useEffect(() => {
    const cats = CATEGORIES.filter(c => c.type === type);
    setFilteredCategories(cats);
    if (cats.length > 0) {
      setCategoryId(cats[0].id);
    }
  }, [type]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const numericAmount = parseFloat(amount);
    if (!numericAmount || numericAmount <= 0 || !categoryId || !memberId || !accountId) {
        alert("Vui lòng điền đầy đủ thông tin hợp lệ.");
        return;
    }

    const selectedCategory = CATEGORIES.find(c => c.id === categoryId);
    if (!selectedCategory) return;
    
    const newTransaction: Omit<Transaction, 'id'> = {
      amount: numericAmount,
      type,
      category: selectedCategory,
      memberId,
      description,
      date: new Date(date).toISOString(),
      accountId,
    };
    
    addTransaction(newTransaction);
    resetForm();
    onClose();
  };

  const resetForm = () => {
    setType(TransactionType.EXPENSE);
    setAmount('');
    setDescription('');
    setDate(new Date().toISOString().split('T')[0]);
    setMemberId(currentMember.id);
    if (accounts.length > 0) {
        setAccountId(accounts[0].id);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-md transform transition-all">
        <div className="flex justify-between items-center p-4 border-b">
          <h2 className="text-xl font-bold text-text-primary">Thêm Giao Dịch Mới</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <XIcon className="w-6 h-6" />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <div className="flex rounded-md shadow-sm">
              <button
                type="button"
                onClick={() => setType(TransactionType.EXPENSE)}
                className={`flex-1 p-2 rounded-l-md text-sm font-semibold transition-colors ${type === TransactionType.EXPENSE ? 'bg-danger text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
              >
                Chi Tiêu
              </button>
              <button
                type="button"
                onClick={() => setType(TransactionType.INCOME)}
                className={`flex-1 p-2 rounded-r-md text-sm font-semibold transition-colors ${type === TransactionType.INCOME ? 'bg-secondary text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
              >
                Thu Nhập
              </button>
            </div>
          </div>
          <div>
            <label htmlFor="amount" className="block text-sm font-medium text-slate-700">Số tiền</label>
            <input
              id="amount"
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0"
              className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm placeholder-slate-400 text-text-primary focus:outline-none focus:ring-primary focus:border-primary"
              required
            />
          </div>
           <div>
            <label htmlFor="account" className="block text-sm font-medium text-slate-700">Tài khoản</label>
            <select
              id="account"
              value={accountId}
              onChange={(e) => setAccountId(e.target.value)}
              className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm text-text-primary focus:outline-none focus:ring-primary focus:border-primary"
            >
              {accounts.map(acc => (
                <option key={acc.id} value={acc.id}>{acc.name}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="category" className="block text-sm font-medium text-slate-700">Hạng mục</label>
            <select
              id="category"
              value={categoryId}
              onChange={(e) => setCategoryId(e.target.value)}
              className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm text-text-primary focus:outline-none focus:ring-primary focus:border-primary"
            >
              {filteredCategories.map(cat => (
                <option key={cat.id} value={cat.id}>{cat.name}</option>
              ))}
            </select>
          </div>
           <div>
            <label htmlFor="description" className="block text-sm font-medium text-slate-700">Mô tả</label>
            <input
              id="description"
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="VD: Mua rau củ"
              className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm placeholder-slate-400 text-text-primary focus:outline-none focus:ring-primary focus:border-primary"
            />
          </div>
          <div>
            <label htmlFor="member" className="block text-sm font-medium text-slate-700">Thành viên</label>
            <select
              id="member"
              value={memberId}
              onChange={(e) => setMemberId(e.target.value)}
              className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm text-text-primary focus:outline-none focus:ring-primary focus:border-primary"
            >
              {members.map(mem => (
                <option key={mem.id} value={mem.id}>{mem.name}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="date" className="block text-sm font-medium text-slate-700">Ngày</label>
            <input
              id="date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm text-text-primary focus:outline-none focus:ring-primary focus:border-primary"
              required
            />
          </div>
          <div className="flex justify-end pt-2">
            <button
              type="submit"
              className="w-full bg-primary hover:bg-blue-600 text-white font-bold py-2 px-4 rounded-lg transition-colors"
            >
              Lưu Giao Dịch
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

// --- ADD BUDGET MODAL ---
interface AddBudgetModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AddBudgetModal: React.FC<AddBudgetModalProps> = ({ isOpen, onClose }) => {
  const { addBudget, budgets } = useData();
  
  const [limit, setLimit] = useState('');
  const [categoryId, setCategoryId] = useState('');

  const currentPeriod = new Date().toISOString().slice(0, 7);
  
  const availableCategories = CATEGORIES.filter(c => 
    c.type === TransactionType.EXPENSE && 
    !budgets.some(b => b.categoryId === c.id && b.period === currentPeriod)
  );

  useEffect(() => {
    if (isOpen) {
        if (availableCategories.length > 0) {
            setCategoryId(availableCategories[0].id);
        } else {
            setCategoryId('');
        }
        setLimit(''); // Reset limit on open
    }
  }, [isOpen, availableCategories.length > 0]);


  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const numericLimit = parseFloat(limit);
    if (!numericLimit || numericLimit <= 0 || !categoryId) {
        alert("Vui lòng điền đầy đủ thông tin hợp lệ.");
        return;
    }
    
    const newBudget: Omit<Budget, 'id'> = {
      limit: numericLimit,
      categoryId,
      period: currentPeriod,
    };
    
    addBudget(newBudget);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-md transform transition-all">
        <div className="flex justify-between items-center p-4 border-b">
          <h2 className="text-xl font-bold text-text-primary">Thêm Hạn Mức Chi</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <XIcon className="w-6 h-6" />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label htmlFor="category-budget" className="block text-sm font-medium text-slate-700">Hạng mục</label>
            <select
              id="category-budget"
              value={categoryId}
              onChange={(e) => setCategoryId(e.target.value)}
              className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm text-text-primary focus:outline-none focus:ring-primary focus:border-primary"
            >
              {availableCategories.length > 0 ? (
                availableCategories.map(cat => (
                  <option key={cat.id} value={cat.id}>{cat.name}</option>
                ))
              ) : (
                <option disabled value="">Không có hạng mục nào để thêm</option>
              )}
            </select>
          </div>
          <div>
            <label htmlFor="limit" className="block text-sm font-medium text-slate-700">Hạn mức</label>
            <input
              id="limit"
              type="number"
              value={limit}
              onChange={(e) => setLimit(e.target.value)}
              placeholder="0"
              className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm placeholder-slate-400 text-text-primary focus:outline-none focus:ring-primary focus:border-primary"
              required
            />
          </div>
          <div className="flex justify-end pt-2">
            <button
              type="submit"
              disabled={availableCategories.length === 0}
              className="w-full bg-primary hover:bg-blue-600 text-white font-bold py-2 px-4 rounded-lg transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
              Lưu Hạn Mức
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};


// --- EDIT BUDGET MODAL ---
interface EditBudgetModalProps {
  isOpen: boolean;
  onClose: () => void;
  budgetToEdit: Budget | null;
}

export const EditBudgetModal: React.FC<EditBudgetModalProps> = ({ isOpen, onClose, budgetToEdit }) => {
    const { updateBudget } = useData();
    const [limit, setLimit] = useState('');

    const category = budgetToEdit ? CATEGORIES.find(c => c.id === budgetToEdit.categoryId) : null;

    useEffect(() => {
        if (budgetToEdit) {
            setLimit(String(budgetToEdit.limit));
        }
    }, [budgetToEdit]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const numericLimit = parseFloat(limit);
        if (!numericLimit || numericLimit <= 0 || !budgetToEdit) {
            alert("Vui lòng nhập hạn mức hợp lệ.");
            return;
        }

        updateBudget(budgetToEdit.id, numericLimit);
        onClose();
    };

    if (!isOpen || !budgetToEdit) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg shadow-xl w-full max-w-md transform transition-all">
                <div className="flex justify-between items-center p-4 border-b">
                    <h2 className="text-xl font-bold text-text-primary">Chỉnh Sửa Hạn Mức</h2>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
                        <XIcon className="w-6 h-6" />
                    </button>
                </div>
                <form onSubmit={handleSubmit} className="p-6 space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-slate-700">Hạng mục</label>
                        <p className="mt-1 text-lg font-semibold text-text-primary">{category?.name}</p>
                    </div>
                    <div>
                        <label htmlFor="edit-limit" className="block text-sm font-medium text-slate-700">Hạn mức</label>
                        <input
                            id="edit-limit"
                            type="number"
                            value={limit}
                            onChange={(e) => setLimit(e.target.value)}
                            placeholder="0"
                            className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm placeholder-slate-400 text-text-primary focus:outline-none focus:ring-primary focus:border-primary"
                            required
                        />
                    </div>
                    <div className="flex justify-end pt-2">
                        <button
                            type="submit"
                            className="w-full bg-primary hover:bg-blue-600 text-white font-bold py-2 px-4 rounded-lg transition-colors"
                        >
                            Cập Nhật Hạn Mức
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

// --- ACCOUNT MODALS ---
interface AccountModalProps {
    isOpen: boolean;
    onClose: () => void;
    accountToEdit?: Account | null;
}

export const AccountModal: React.FC<AccountModalProps> = ({ isOpen, onClose, accountToEdit }) => {
    const { addAccount, updateAccount } = useData();
    const [name, setName] = useState('');
    const [initialBalance, setInitialBalance] = useState('');
    const [icon, setIcon] = useState<'wallet' | 'bank'>('wallet');
    
    const isEditMode = !!accountToEdit;

    useEffect(() => {
        if (isOpen) {
            if (isEditMode) {
                setName(accountToEdit.name);
                setInitialBalance(String(accountToEdit.initialBalance));
                setIcon(accountToEdit.icon as 'wallet' | 'bank');
            } else {
                // Reset form for add mode
                setName('');
                setInitialBalance('');
                setIcon('wallet');
            }
        }
    }, [isOpen, accountToEdit, isEditMode]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const numericBalance = parseFloat(initialBalance);
        if (!name || isNaN(numericBalance)) {
            alert("Vui lòng điền đầy đủ thông tin hợp lệ.");
            return;
        }

        if (isEditMode) {
            updateAccount(accountToEdit.id, { name, initialBalance: numericBalance, icon });
        } else {
            addAccount({ name, initialBalance: numericBalance, icon });
        }
        onClose();
    };
    
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg shadow-xl w-full max-w-md transform transition-all">
                <div className="flex justify-between items-center p-4 border-b">
                    <h2 className="text-xl font-bold text-text-primary">{isEditMode ? 'Chỉnh Sửa Tài Khoản' : 'Thêm Tài Khoản Mới'}</h2>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
                        <XIcon className="w-6 h-6" />
                    </button>
                </div>
                <form onSubmit={handleSubmit} className="p-6 space-y-4">
                    <div>
                        <label htmlFor="account-name" className="block text-sm font-medium text-slate-700">Tên tài khoản</label>
                        <input
                            id="account-name"
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="VD: Ví tiền mặt"
                            className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm placeholder-slate-400 text-text-primary focus:outline-none focus:ring-primary focus:border-primary"
                            required
                        />
                    </div>
                    <div>
                        <label htmlFor="initial-balance" className="block text-sm font-medium text-slate-700">Số dư ban đầu</label>
                        <input
                            id="initial-balance"
                            type="number"
                            value={initialBalance}
                            onChange={(e) => setInitialBalance(e.target.value)}
                            placeholder="0"
                            className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm placeholder-slate-400 text-text-primary focus:outline-none focus:ring-primary focus:border-primary"
                            required
                        />
                    </div>
                     <div>
                        <label className="block text-sm font-medium text-slate-700">Loại tài khoản</label>
                         <div className="flex mt-2 rounded-md shadow-sm">
                            <button type="button" onClick={() => setIcon('wallet')} className={`flex-1 p-2 rounded-l-md text-sm font-semibold transition-colors ${icon === 'wallet' ? 'bg-primary text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}>Tiền mặt</button>
                            <button type="button" onClick={() => setIcon('bank')} className={`flex-1 p-2 rounded-r-md text-sm font-semibold transition-colors ${icon === 'bank' ? 'bg-primary text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}>Ngân hàng</button>
                        </div>
                    </div>
                    <div className="flex justify-end pt-2">
                        <button
                            type="submit"
                            className="w-full bg-primary hover:bg-blue-600 text-white font-bold py-2 px-4 rounded-lg transition-colors"
                        >
                            {isEditMode ? 'Cập Nhật' : 'Lưu Tài Khoản'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};


// --- MEMBER MODALS ---
const AVATAR_COLORS = [
  'bg-blue-500', 'bg-pink-500', 'bg-green-500', 'bg-yellow-500', 
  'bg-purple-500', 'bg-indigo-500', 'bg-red-500', 'bg-teal-500'
];

interface MemberFormModalProps {
    isOpen: boolean;
    onClose: () => void;
    memberToEdit?: Member | null;
}

const MemberFormModal: React.FC<MemberFormModalProps> = ({ isOpen, onClose, memberToEdit }) => {
    const { addMember, updateMember } = useData();
    const [name, setName] = useState('');
    const [avatarColor, setAvatarColor] = useState(AVATAR_COLORS[0]);
    const isEditMode = !!memberToEdit;

    useEffect(() => {
        if (isOpen) {
            if (isEditMode) {
                setName(memberToEdit.name);
                setAvatarColor(memberToEdit.avatarColor);
            } else {
                setName('');
                setAvatarColor(AVATAR_COLORS[0]);
            }
        }
    }, [isOpen, memberToEdit, isEditMode]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!name.trim()) {
            alert("Vui lòng nhập tên thành viên.");
            return;
        }

        if (isEditMode) {
            updateMember(memberToEdit.id, { name, avatarColor });
        } else {
            addMember({ name, avatarColor });
        }
        onClose();
    };

    if (!isOpen) return null;
    
    return (
         <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-[60] p-4">
            <div className="bg-white rounded-lg shadow-xl w-full max-w-sm transform transition-all">
                <div className="flex justify-between items-center p-4 border-b">
                    <h2 className="text-xl font-bold text-text-primary">{isEditMode ? 'Chỉnh Sửa Thành Viên' : 'Thêm Thành Viên Mới'}</h2>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
                        <XIcon className="w-6 h-6" />
                    </button>
                </div>
                <form onSubmit={handleSubmit} className="p-6 space-y-4">
                    <div>
                        <label htmlFor="member-name" className="block text-sm font-medium text-slate-700">Tên thành viên</label>
                        <input
                            id="member-name"
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="VD: Ông Bà"
                            className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm placeholder-slate-400 text-text-primary focus:outline-none focus:ring-primary focus:border-primary"
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Chọn màu đại diện</label>
                        <div className="grid grid-cols-8 gap-2">
                            {AVATAR_COLORS.map(color => (
                                <button
                                    type="button"
                                    key={color}
                                    onClick={() => setAvatarColor(color)}
                                    className={`w-8 h-8 rounded-full ${color} transition-transform transform hover:scale-110 ${avatarColor === color ? 'ring-2 ring-offset-2 ring-primary' : ''}`}
                                    aria-label={`Chọn màu ${color}`}
                                />
                            ))}
                        </div>
                    </div>
                    <div className="flex justify-end pt-2">
                         <button
                            type="submit"
                            className="w-full bg-primary hover:bg-blue-600 text-white font-bold py-2 px-4 rounded-lg transition-colors"
                        >
                            {isEditMode ? 'Cập Nhật' : 'Lưu Thành Viên'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}


interface ManageMembersModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ManageMembersModal: React.FC<ManageMembersModalProps> = ({ isOpen, onClose }) => {
    const { members, deleteMember, currentMember } = useData();
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [editingMember, setEditingMember] = useState<Member | null>(null);

    const handleEdit = (member: Member) => {
        setEditingMember(member);
        setIsFormOpen(true);
    };

    const handleAdd = () => {
        setEditingMember(null);
        setIsFormOpen(true);
    };

    const handleDelete = (id: string) => {
        if(window.confirm('Bạn có chắc chắn muốn xóa thành viên này?')) {
            deleteMember(id);
        }
    }

    if (!isOpen) return null;

    return (
        <>
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                <div className="bg-white rounded-lg shadow-xl w-full max-w-lg transform transition-all">
                    <div className="flex justify-between items-center p-4 border-b">
                        <h2 className="text-xl font-bold text-text-primary">Quản lý thành viên</h2>
                        <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
                            <XIcon className="w-6 h-6" />
                        </button>
                    </div>
                    <div className="p-6">
                        <div className="space-y-3 max-h-[60vh] overflow-y-auto pr-2">
                            {members.map(member => (
                                <div key={member.id} className="group flex items-center justify-between p-3 rounded-lg bg-gray-50">
                                    <div className="flex items-center space-x-3">
                                        <div className={`w-10 h-10 rounded-full ${member.avatarColor} flex-shrink-0 flex items-center justify-center text-white font-bold`}>
                                            {member.name.charAt(0)}
                                        </div>
                                        <p className="font-semibold text-text-primary">{member.name} {member.id === currentMember.id && <span className="text-xs text-secondary">(hiện tại)</span>}</p>
                                    </div>
                                    <div className="flex items-center space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <button onClick={() => handleEdit(member)} className="text-gray-400 hover:text-primary p-1">
                                            <EditIcon className="w-5 h-5" />
                                        </button>
                                        <button onClick={() => handleDelete(member.id)} className="text-gray-400 hover:text-danger p-1">
                                            <TrashIcon className="w-5 h-5" />
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="mt-6">
                            <button
                                onClick={handleAdd}
                                className="w-full flex items-center justify-center space-x-2 bg-primary hover:bg-blue-600 text-white font-bold py-2 px-4 rounded-lg transition-colors"
                            >
                                <PlusIcon className="w-5 h-5" />
                                <span>Thêm Thành Viên Mới</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
            <MemberFormModal 
                isOpen={isFormOpen}
                onClose={() => setIsFormOpen(false)}
                memberToEdit={editingMember}
            />
        </>
    );
};