import React, { useEffect, useState } from 'react';
import { BottomNav } from './components/common/BottomNav';
import { Toast } from './components/common/Toast';
import { AddReminderSheet } from './components/modals/AddReminderSheet';
import { AskQuestionSheet } from './components/modals/AskQuestionSheet';
import { LogDeliverySheet } from './components/modals/LogDeliverySheet';
import { RecordPaymentSheet } from './components/modals/RecordPaymentSheet';
import { ExtractionOverlay } from './components/orders/ExtractionOverlay';
import { ObligationDemoPage } from './features/obligation-demo/ObligationDemoPage';
import { CreateOrderScreen } from './screens/CreateOrderScreen';
import { HomeScreen } from './screens/HomeScreen';
import { OrderTrackingScreen } from './screens/OrderTrackingScreen';
import { RelationshipScreen } from './screens/RelationshipScreen';
import { ReviewOrderScreen } from './screens/ReviewOrderScreen';
import { ShareOrderScreen } from './screens/ShareOrderScreen';
import { RecipientConfirmScreen } from './screens/recipient/RecipientConfirmScreen';
import { RecipientOrderScreen } from './screens/recipient/RecipientOrderScreen';
import { RecipientOtpScreen } from './screens/recipient/RecipientOtpScreen';
import { RecipientProposeScreen } from './screens/recipient/RecipientProposeScreen';
import { ActivityTab } from './screens/tabs/ActivityTab';
import { OrdersTab } from './screens/tabs/OrdersTab';
import { PeopleTab } from './screens/tabs/PeopleTab';
import { ProfileTab } from './screens/tabs/ProfileTab';
import { ZordProvider, useZord } from './store/ZordContext';

const ZordShell: React.FC = () => {
  const { screen, darkMode } = useZord();

  const renderCurrentScreen = () => {
    switch (screen) {
      case 'home':
        return <HomeScreen />;
      case 'create':
        return <CreateOrderScreen />;
      case 'review':
        return <ReviewOrderScreen />;
      case 'share':
        return <ShareOrderScreen />;
      case 'recipient_otp':
        return <RecipientOtpScreen />;
      case 'recipient_order':
        return <RecipientOrderScreen />;
      case 'recipient_confirm':
        return <RecipientConfirmScreen />;
      case 'recipient_propose':
        return <RecipientProposeScreen />;
      case 'tracking':
        return <OrderTrackingScreen />;
      case 'relationship':
        return <RelationshipScreen />;
      case 'orders':
        return <OrdersTab />;
      case 'people':
        return <PeopleTab />;
      case 'activity':
        return <ActivityTab />;
      case 'profile':
        return <ProfileTab />;
      default:
        return <HomeScreen />;
    }
  };

  return (
    <div
      className={`min-h-screen flex items-center justify-center sm:p-6 font-sans transition-colors ${
        darkMode ? 'bg-[#0B0D12] text-[#F2F3F7]' : 'bg-[#F5F3EE] text-[#171A2B]'
      }`}
    >
      <div
        className={`w-full max-w-[390px] sm:max-w-[400px] min-h-screen sm:min-h-[820px] sm:max-h-[880px] border relative overflow-hidden flex flex-col transition-colors ${
          darkMode
            ? 'bg-[#11141C] border-[#2A2F3F] text-[#F2F3F7]'
            : 'bg-white border-[#D9DCE6] text-[#171A2B]'
        }`}
      >
        <main className="flex-1 overflow-y-auto overflow-x-hidden scroll-smooth">
          {renderCurrentScreen()}
        </main>

        <BottomNav />
        <ExtractionOverlay />
        <LogDeliverySheet />
        <RecordPaymentSheet />
        <AskQuestionSheet />
        <AddReminderSheet />
        <Toast />
      </div>
    </div>
  );
};

export default function App() {
  const [isObligationDemo, setIsObligationDemo] = useState<boolean>(
    () => typeof window !== 'undefined' && window.location.pathname === '/obligation-demo'
  );

  useEffect(() => {
    const syncRoute = () => {
      setIsObligationDemo(window.location.pathname === '/obligation-demo');
    };
    window.addEventListener('popstate', syncRoute);
    return () => window.removeEventListener('popstate', syncRoute);
  }, []);

  if (isObligationDemo) {
    return (
      <ObligationDemoPage
        onExit={() => {
          window.history.pushState({}, '', '/');
          setIsObligationDemo(false);
        }}
      />
    );
  }

  return (
    <ZordProvider>
      <ZordShell />
    </ZordProvider>
  );
}
