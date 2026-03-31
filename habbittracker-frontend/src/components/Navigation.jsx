import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, CheckCircle, DollarSign, BrainCircuit, LogOut } from 'lucide-react';

export default function Navigation({ onLogout }) {
  const location = useLocation();
  const isActive = (path) => location.pathname === path;

  const links = [
    { name: 'Dashboard', path: '/', icon: LayoutDashboard },
    { name: 'Habits', path: '/habits', icon: CheckCircle },
    { name: 'Expenses', path: '/expenses', icon: DollarSign },
    { name: 'AI Insights', path: '/insights', icon: BrainCircuit },
  ];

  return (
    <>
      <div className="md:hidden fixed bottom-0 left-0 right-0 glass-panel z-50 flex justify-around p-3 border-t border-gray-700">
        {links.map((link) => {
          const Icon = link.icon;
          return (
            <Link key={link.path} to={link.path} className={`flex flex-col items-center ${isActive(link.path) ? 'text-indigo-400' : 'text-gray-400'}`}>
              <Icon size={24} />
              <span className="text-xs mt-1">{link.name}</span>
            </Link>
          );
        })}
        <button onClick={onLogout} className="flex flex-col items-center text-red-400">
          <LogOut size={24} />
          <span className="text-xs mt-1">Exit</span>
        </button>
      </div>

      <div className="hidden md:flex flex-col w-64 h-screen fixed left-0 top-0 glass-panel border-r border-gray-700 bg-slate-900 shadow-2xl z-40">
        <div className="p-6">
          <h1 className="text-2xl font-bold text-gradient mb-8">LifeTracker AI</h1>
          <nav className="space-y-2">
            {links.map((link) => {
              const Icon = link.icon;
              return (
                <Link key={link.path} to={link.path} className={`flex items-center space-x-3 p-3 rounded-lg transition-all ${isActive(link.path) ? 'bg-indigo-600 shadow-lg text-white' : 'hover:bg-slate-800 text-gray-300'}`}>
                  <Icon size={20} />
                  <span>{link.name}</span>
                </Link>
              );
            })}
          </nav>
        </div>
        <div className="mt-auto p-6">
          <button onClick={onLogout} className="flex items-center space-x-3 p-3 w-full rounded-lg text-red-400 hover:bg-red-400/10 transition-colors">
            <LogOut size={20} />
            <span>Sign Out</span>
          </button>
        </div>
      </div>
    </>
  );
}
