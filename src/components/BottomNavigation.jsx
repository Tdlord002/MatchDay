import { useContext } from 'react';
import { AppContext } from '../context/AppContext.jsx';
import { Flame, Trophy, Plus, User } from 'lucide-react';
import { motion } from 'framer-motion';

export default function BottomNavigation() {
  const { currentView, setCurrentView, showPostModal, setShowPostModal } =
    useContext(AppContext);

  const navItems = [
    { id: 'feed', icon: Flame, label: 'Feed' },
    { id: 'tournaments', icon: Trophy, label: 'Tournaments' },
    { id: 'profile', icon: User, label: 'Profile' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-slate-900 border-t border-slate-700 z-40">
      <div className="flex justify-around items-center h-16 max-w-md mx-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentView === item.id;

          return (
            <motion.button
              key={item.id}
              onClick={() => setCurrentView(item.id)}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className={`flex flex-col items-center justify-center w-16 h-16 transition-colors ${
                isActive ? 'text-emerald-500' : 'text-slate-400'
              }`}
            >
              <Icon size={24} />
              <span className="text-xs mt-1">{item.label}</span>
            </motion.button>
          );
        })}

        <motion.button
          onClick={() => setShowPostModal(true)}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          className="absolute bottom-2 left-1/2 transform -translate-x-1/2 bg-emerald-500 hover:bg-emerald-600 rounded-full p-3 shadow-lg"
        >
          <Plus size={28} className="text-slate-900" />
        </motion.button>
      </div>
    </nav>
  );
}
