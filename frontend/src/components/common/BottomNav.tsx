import React from 'react';
import { Bell, Home, Layers, Package, User, Users } from 'lucide-react';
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
      className={`border-t grid grid-cols-6 shrink-0 z-20 transition-colors ${
        darkMode ? 'bg-[#11141C] border-[#2A2F3F]' : 'bg-white border-[#D9DCE6]'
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
            className={`flex flex-col items-center justify-center py-3 px-1 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#282D86] ${
              isSelected
                ? darkMode
                  ? 'bg-[#282D86]/35 text-[#9BA1F7]'
                  : 'bg-[#ECEEFF] text-[#282D86]'
                : darkMode
                ? 'text-[#9DA3B8] hover:text-white'
                : 'text-[#171A2B] hover:bg-[#FAFBFD]'
            }`}
          >
            <div className="relative">
              <Icon className={`w-4 h-4 ${isSelected ? 'stroke-[2.3]' : 'stroke-[1.9]'}`} />
              {item.id === 'activity' && unreadNotifications > 0 && (
                <span className="absolute -top-1.5 -right-2 min-w-[15px] h-3.5 px-1 rounded-full bg-[#A8281A] text-white text-[9px] font-bold flex items-center justify-center">
                  {unreadNotifications > 9 ? '9+' : unreadNotifications}
                </span>
              )}
            </div>
            <span className={`text-[12px] mt-1 ${isSelected ? 'font-extrabold' : 'font-semibold'}`}>
              {item.label}
            </span>
          </button>
        );
      })}
      <button
        type="button"
        onClick={() => {
          window.history.pushState({}, '', '/obligation-demo');
          window.dispatchEvent(new PopStateEvent('popstate'));
        }}
        title="Obligation Demo"
        className={`flex flex-col items-center justify-center py-3 px-1 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#282D86] ${
          darkMode
            ? 'text-[#9BA1F7] hover:text-white'
            : 'text-[#282D86] hover:bg-[#ECEEFF]/60'
        }`}
      >
        <Layers className="w-4 h-4 stroke-[2.1]" />
        <span className="text-[12px] mt-1 font-bold">{t.demoTab}</span>
      </button>
    </nav>
  );
};
