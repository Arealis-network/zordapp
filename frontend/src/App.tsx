import React from 'react';
import { BottomNav } from './components/common/BottomNav';
import { Toast } from './components/common/Toast';
import { AskQuestionSheet } from './components/modals/AskQuestionSheet';
import { LogDeliverySheet } from './components/modals/LogDeliverySheet';
import { RecordPaymentSheet } from './components/modals/RecordPaymentSheet';
import { ExtractionOverlay } from './components/orders/ExtractionOverlay';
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
      className={`min-h-screen flex items-center justify-center sm:p-4 font-sans transition-colors ${
        darkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-100 text-slate-900'
      }`}
    >
      <div
        className={`w-full max-w-[390px] min-h-screen sm:min-h-[820px] sm:max-h-[880px] sm:rounded-[40px] sm:shadow-2xl sm:border-[6px] relative overflow-hidden flex flex-col transition-colors ${
          darkMode
            ? 'bg-slate-950 sm:border-slate-800 text-slate-100'
            : 'bg-[#FAF9F6] sm:border-slate-900 text-slate-900'
        }`}
      >
        <main className="flex-1 overflow-y-auto overflow-x-hidden">
          {renderCurrentScreen()}
        </main>

        <BottomNav />
        <ExtractionOverlay />
        <LogDeliverySheet />
        <RecordPaymentSheet />
        <AskQuestionSheet />
        <Toast />
      </div>
    </div>
  );
};

export default function App() {
  return (
    <ZordProvider>
      <ZordShell />
    </ZordProvider>
  );
}
