import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { BrainCircuit, Loader2, Sparkles } from 'lucide-react';
import api from '../api';

export default function AIInsightsPage({ userId }) {
  const [insight, setInsight] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchInsight = async () => {
      try {
        const res = await api.get(`/ai/insights/${userId}`);
        setInsight(res.data.insight);
      } catch (err) {
        setInsight("Error generating insights.");
      } finally {
        setLoading(false);
      }
    };
    fetchInsight();
  }, [userId]);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-4xl mx-auto space-y-8">
      <header className="text-center mb-12">
        <div className="inline-flex bg-indigo-500/10 p-4 rounded-full mb-4 border border-indigo-500/20">
          <BrainCircuit size={48} className="text-indigo-400" />
        </div>
        <h1 className="text-4xl font-bold text-gradient">AI Lifestyle Analysis</h1>
        <p className="text-gray-400 mt-4 max-w-xl mx-auto">
          Our intelligent engine analyzes your tracked habits and financial expenses to provide holistic feedback on your progress.
        </p>
      </header>

      <div className="glass-panel p-8 md:p-12 rounded-3xl relative overflow-hidden border-t border-indigo-500/30 shadow-[0_0_50px_-12px] shadow-indigo-500/20">
        <div className="absolute -top-10 -right-10 opacity-5">
          <Sparkles size={250} />
        </div>
        
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 text-indigo-400">
            <Loader2 className="animate-spin mb-4" size={40} />
            <p>Analyzing behavioral patterns...</p>
          </div>
        ) : (
          <div className="prose prose-invert prose-lg max-w-none relative z-10">
            {insight.split('\n').map((line, i) => {
              if (line.includes('Recommendation:')) {
                return <div key={i} className="mt-8 p-6 bg-indigo-500/10 border-l-4 border-indigo-400 rounded-r-xl text-indigo-100">{line}</div>;
              }
              if (line.includes('Financial Tip:')) {
                return <div key={i} className="mt-4 p-6 bg-emerald-500/10 border-l-4 border-emerald-400 rounded-r-xl text-emerald-100">{line}</div>;
              }
              if (line.trim().startsWith('-')) {
                return <li key={i} className="ml-4 text-gray-300 mb-2 list-disc">{line.substring(1).trim()}</li>;
              }
              if (line.trim() !== '') {
                return <p key={i} className="text-gray-300">{line}</p>;
              }
              return null;
            })}
          </div>
        )}
      </div>
    </motion.div>
  );
}
