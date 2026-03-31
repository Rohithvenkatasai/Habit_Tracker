import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Plus, Trash2, Activity } from 'lucide-react';
import api from '../api';

export default function HabitsPage({ userId }) {
  const [habits, setHabits] = useState([]);
  const [newHabit, setNewHabit] = useState('');
  const [desc, setDesc] = useState('');

  const fetchHabits = async () => {
    try {
      const res = await api.get(`/habits/user/${userId}`);
      setHabits(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchHabits();
  }, [userId]);

  const addHabit = async (e) => {
    e.preventDefault();
    if (!newHabit) return;
    try {
      await api.post('/habits', { name: newHabit, description: desc, userId });
      setNewHabit('');
      setDesc('');
      fetchHabits();
    } catch (err) {
      console.error(err);
    }
  };

  const deleteHabit = async (id) => {
    try {
      await api.delete(`/habits/${id}`);
      fetchHabits();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-4xl mx-auto space-y-8">
      <header className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-white flex items-center gap-3">
            <Activity className="text-emerald-400" size={32} /> Habits
          </h1>
          <p className="text-gray-400 mt-2">Track and manage your daily routines</p>
        </div>
      </header>

      <form onSubmit={addHabit} className="glass-panel p-6 rounded-2xl flex flex-col md:flex-row gap-4 items-end">
        <div className="flex-1 w-full">
          <label className="block text-sm text-gray-400 mb-1">Habit Name</label>
          <input type="text" value={newHabit} onChange={(e) => setNewHabit(e.target.value)} className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2.5 text-white focus:ring-2 focus:ring-emerald-500 outline-none" placeholder="e.g., Read 10 pages" />
        </div>
        <div className="flex-1 w-full">
          <label className="block text-sm text-gray-400 mb-1">Description (Optional)</label>
          <input type="text" value={desc} onChange={(e) => setDesc(e.target.value)} className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2.5 text-white focus:ring-2 focus:ring-emerald-500 outline-none" placeholder="Optional details..." />
        </div>
        <button type="submit" className="w-full md:w-auto bg-emerald-500 hover:bg-emerald-600 text-white px-6 py-2.5 rounded-lg flex items-center justify-center gap-2 transition-all">
          <Plus size={20} /> Add
        </button>
      </form>

      <div className="space-y-4">
        {habits.length === 0 ? (
          <div className="text-center p-12 glass-panel rounded-2xl text-gray-400">No habits recorded yet. Add one above!</div>
        ) : (
          habits.map(habit => (
            <motion.div layout key={habit.id} className="glass-panel p-5 rounded-xl border border-slate-700 flex items-center justify-between group hover:border-emerald-500/50 transition-colors">
              <div>
                <h3 className="text-lg font-semibold text-white flex items-center gap-2">
                  {habit.name}
                  <span className={`text-[10px] px-2 py-0.5 rounded-full uppercase tracking-widest font-bold ${habit.category === 'Healthy' ? 'bg-emerald-500/20 text-emerald-400' : habit.category === 'Bad' ? 'bg-red-500/20 text-red-400' : 'bg-blue-500/20 text-blue-400'}`}>
                    {habit.category}
                  </span>
                </h3>
                {habit.description && <p className="text-gray-400 text-sm mt-1">{habit.description}</p>}
              </div>
              <button onClick={() => deleteHabit(habit.id)} className="text-gray-500 hover:text-red-400 transition-colors opacity-0 group-hover:opacity-100 p-2">
                <Trash2 size={20} />
              </button>
            </motion.div>
          ))
        )}
      </div>
    </motion.div>
  );
}
