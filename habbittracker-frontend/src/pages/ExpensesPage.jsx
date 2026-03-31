import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Plus, Trash2, DollarSign } from 'lucide-react';
import api from '../api';

export default function ExpensesPage({ userId }) {
  const [expenses, setExpenses] = useState([]);
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('');

  const fetchExpenses = async () => {
    try {
      const res = await api.get(`/expenses/user/${userId}`);
      setExpenses(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchExpenses();
  }, [userId]);

  const addExpense = async (e) => {
    e.preventDefault();
    if (!title || !amount) return;
    try {
      await api.post('/expenses', {
        title,
        amount: parseFloat(amount),
        category: category || 'General',
        date: new Date().toISOString().split('T')[0],
        userId
      });
      setTitle('');
      setAmount('');
      setCategory('');
      fetchExpenses();
    } catch (err) {
      console.error(err);
    }
  };

  const deleteExpense = async (id) => {
    try {
      await api.delete(`/expenses/${id}`);
      fetchExpenses();
    } catch (err) {
      console.error(err);
    }
  };

  const total = expenses.reduce((acc, curr) => acc + curr.amount, 0);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-4xl mx-auto space-y-8">
      <header className="flex justify-between items-end border-b border-gray-800 pb-6">
        <div>
          <h1 className="text-3xl font-bold text-white flex items-center gap-3">
            <DollarSign className="text-amber-400" size={32} /> Expenses
          </h1>
          <p className="text-gray-400 mt-2">Track where your money goes</p>
        </div>
        <div className="text-right">
          <p className="text-sm text-gray-400">Total Spent</p>
          <p className="text-3xl font-bold text-gradient">${total.toFixed(2)}</p>
        </div>
      </header>

      <form onSubmit={addExpense} className="glass-panel p-6 rounded-2xl flex flex-col md:flex-row gap-4 items-end">
        <div className="flex-1 w-full">
          <label className="block text-sm text-amber-100 mb-1">Title</label>
          <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2.5 text-white focus:ring-2 focus:ring-amber-500 outline-none" placeholder="e.g., Groceries" />
        </div>
        <div className="w-full md:w-32">
          <label className="block text-sm text-amber-100 mb-1">Amount ($)</label>
          <input type="number" step="0.01" value={amount} onChange={(e) => setAmount(e.target.value)} className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2.5 text-white focus:ring-2 focus:ring-amber-500 outline-none" placeholder="0.00" />
        </div>
        <div className="flex-1 w-full">
          <label className="block text-sm text-amber-100 mb-1">Category</label>
          <input type="text" value={category} onChange={(e) => setCategory(e.target.value)} className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2.5 text-white focus:ring-2 focus:ring-amber-500 outline-none" placeholder="e.g., Food" />
        </div>
        <button type="submit" className="w-full md:w-auto bg-amber-500 hover:bg-amber-600 text-white px-6 py-2.5 rounded-lg flex items-center justify-center gap-2 transition-all">
          <Plus size={20} /> Add
        </button>
      </form>

      <div className="space-y-4">
        {expenses.length === 0 ? (
          <div className="text-center p-12 glass-panel rounded-2xl text-gray-400">No expenses recorded yet.</div>
        ) : (
          expenses.map(exp => (
            <motion.div layout key={exp.id} className="glass-panel p-5 rounded-xl border border-slate-700 flex items-center justify-between group hover:border-amber-500/50 transition-colors">
              <div className="flex items-center gap-4">
                <div className="bg-slate-800 p-3 rounded-xl border border-slate-700">
                  <span className="text-amber-400 font-bold">${exp.amount.toFixed(2)}</span>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white">{exp.title}</h3>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs text-slate-400 bg-slate-800 px-2 py-0.5 rounded">{exp.category}</span>
                    <span className="text-xs text-slate-500">{exp.date}</span>
                  </div>
                </div>
              </div>
              <button onClick={() => deleteExpense(exp.id)} className="text-gray-500 hover:text-red-400 transition-colors opacity-0 group-hover:opacity-100 p-2">
                <Trash2 size={20} />
              </button>
            </motion.div>
          ))
        )}
      </div>
    </motion.div>
  );
}
