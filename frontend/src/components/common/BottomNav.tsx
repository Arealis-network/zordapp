import React from 'react';
import { Bell, Home, Package, User, Users } from 'lucide-react';
import { useZord } from '../../store/ZordContext';
import { TabId } from '../../types/zord';

export const BottomNav: React.FC = () => {
  const { activeTab, screen, darkMode, t, goTab, isRecipientMode } = useZord();

  if (isRecipientMode) return null;

  const navItems: { id: TabId; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'home', label: t.homeTab, icon: Home },
    { id: 'orders', label: t.ordersTab, icon: Package },
    { id: 'people', label: t.peopleTab, icon: Users },
    { id: 'activity', label: t.activityTab, icon: Bell },
    { id: 'profile', label: t.profileTab, icon: User },
  ];

  return (
    <nav
      aria-label="Primary navigation"
      className={`backdrop-blur-md border-t px-2 pt-2 pb-4 sm:pb-3 flex items-center justify-around shrink-0 z-20 transition-colors ${
        darkMode ? 'bg-slate-900/95 border-slate-800' : 'bg-white/95 border-slate-200/80'
      }`}
    >
      {navItems.map((item) => {
        const Icon = item.icon;
        const isSelected = activeTab === item.id && screen === item.id;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => goTab(item.id)}
            className={`flex flex-col items-center justify-center py-1 px-2.5 rounded-xl transition ${
              isSelected
                ? darkMode
                  ? 'text-indigo-400'
                  : 'text-indigo-600'
                : darkMode
                ? 'text-slate-400 hover:text-slate-200'
                : 'text-slate-400 hover:text-slate-700'
            }`}
          >
            <Icon className="w-5 h-5" />
            <span className="text-[10px] font-bold mt-1">{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
};
