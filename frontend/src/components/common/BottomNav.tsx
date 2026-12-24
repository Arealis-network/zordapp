import React from 'react';
import { Bell, Home, Package, User, Users } from 'lucide-react';
import { useZord } from '../../store/ZordContext';
import { TabId } from '../../types/zord';

export const BottomNav: React.FC = () => {
  const { activeTab, screen, darkMode, t, goTab, isRecipientMode, unreadNotifications } = useZord();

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
        darkMode
          ? 'bg-[#0F1624]/95 border-[#232D42]'
          : 'bg-white/95 border-[#E6E9F2]'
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
            aria-current={isSelected ? 'page' : undefined}
            className={`flex flex-col items-center justify-center py-1.5 px-3 rounded-xl transition active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B5CE2] ${
              isSelected
                ? darkMode
                  ? 'text-[#7576F0]'
                  : 'text-[#5B5CE2]'
                : darkMode
                ? 'text-[#94A3B8] hover:text-[#F1F5F9]'
                : 'text-[#718096] hover:text-[#172033]'
            }`}
          >
            <div className="relative">
              <Icon className={`w-5 h-5 ${isSelected ? 'stroke-[2.3]' : 'stroke-[1.9]'}`} />
              {item.id === 'activity' && unreadNotifications > 0 && (
                <span className="absolute -top-1 -right-1.5 min-w-[16px] h-4 px-1 rounded-full bg-rose-500 text-white text-[9px] font-bold flex items-center justify-center">
                  {unreadNotifications > 9 ? '9+' : unreadNotifications}
                </span>
              )}
            </div>
            <span className={`text-[10px] mt-1 ${isSelected ? 'font-bold' : 'font-medium'}`}>
              {item.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
};
