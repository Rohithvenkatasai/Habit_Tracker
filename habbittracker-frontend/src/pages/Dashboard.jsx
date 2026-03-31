import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Activity, CreditCard, Heart, AlertTriangle } from 'lucide-react';
import api from '../api';

export default function Dashboard({ userId }) {
  const [insight, setInsight] = useState('Loading insights...');
  const [stats, setStats] = useState({ habits: 0, expenses: 0 });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const habitsRes = await api.get(`/habits/user/${userId}`);
        const expensesRes = await api.get(`/expenses/user/${userId}`);
        const insightRes = await api.get(`/ai/insights/${userId}`);
        
        setStats({
          habits: habitsRes.data.length,
          expenses: expensesRes.data.length,
        });
        setInsight(insightRes.data.insight);
      } catch (err) {
        setInsight('Could not load insights at this time.');
      }
    };
    fetchData();
  }, [userId]);

  const cards = [
    { title: 'Total Habits', value: stats.habits, icon: Activity, color: 'text-emerald-400', bg: 'bg-emerald-400/10' },
    { title: 'Total Expenses', value: stats.expenses, icon: CreditCard, color: 'text-amber-400', bg: 'bg-amber-400/10' }
  ];

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-6xl mx-auto space-y-8">
      <header>
        <h1 className="text-4xl font-extrabold text-gradient mb-2">Welcome Back!</h1>
        <p className="text-gray-400">Here's your summary for today.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {cards.map((card, idx) => (
          <motion.div whileHover={{ scale: 1.02 }} key={idx} className="glass-panel p-6 rounded-2xl flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm font-medium mb-1">{card.title}</p>
              <h3 className="text-3xl font-bold text-white">{card.value}</h3>
            </div>
            <div className={`p-4 rounded-xl ${card.bg} ${card.color}`}>
              <card.icon size={32} />
            </div>
          </motion.div>
        ))}
      </div>

      <div className="glass-panel p-8 rounded-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-10">
          <Heart size={120} className="text-indigo-400" />
        </div>
        <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
          <AlertTriangle className="text-indigo-400" />
          AI Analysis
        </h2>
        <div className="prose prose-invert max-w-none">
          {insight.split('\n').map((line, i) => (
            <p key={i} className="text-gray-300 leading-relaxed">{line}</p>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
