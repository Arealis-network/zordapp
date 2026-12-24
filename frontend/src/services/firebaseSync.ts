import { getApp, getApps, initializeApp } from 'firebase/app';
import {
  collection,
  doc,
  getFirestore,
  onSnapshot,
  setDoc,
  type Unsubscribe,
} from 'firebase/firestore';
import { Order } from '../types/zord';

const firebaseConfig = {
  apiKey: 'AIzaSyCwXvm0GfGPUyoSga5pke0IlaCq-tgo4zM',
  authDomain: 'zord-prototype.firebaseapp.com',
  projectId: 'zord-prototype',
  storageBucket: 'zord-prototype.firebasestorage.app',
  messagingSenderId: '191075155630',
  appId: '1:191075155630:web:0b23cbe4a4d4084069373f',
};

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
const db = getFirestore(app);
const ORDERS_COLLECTION = 'orders';

/**
 * Derive a stable document/API key from an order's share token or code.
 */
export const getOrderDocKey = (order: Pick<Order, 'code' | 'shareLink'>): string => {
  try {
    const parsed = new URL(order.shareLink, 'https://zord.app');
    const queryToken = parsed.searchParams.get('r')?.trim();
    if (queryToken) return queryToken.toLowerCase();
    const pathMatch = parsed.pathname.match(/\/r\/([^/]+)/i);
    if (pathMatch?.[1]) return pathMatch[1].toLowerCase();
  } catch {
    // Fallback to order code
  }
  return order.code.toLowerCase();
};

/**
 * Persist an order document to Firestore by share token or order code.
 */
export const syncOrderToFirestore = async (order: Order, explicitKey?: string): Promise<void> => {
  try {
    const key = (explicitKey || getOrderDocKey(order)).toLowerCase();
    const cleanOrder = JSON.parse(JSON.stringify(order)) as Order;
    await setDoc(doc(db, ORDERS_COLLECTION, key), cleanOrder, { merge: true });
  } catch (err) {
    console.warn('Firestore sync failed:', err);
  }
};

/**
 * Subscribe to real-time updates for a single shared order by its token.
 */
export const subscribeToOrderByToken = (
  token: string,
  onUpdate: (order: Order) => void
): Unsubscribe => {
  const key = token.toLowerCase();
  return onSnapshot(
    doc(db, ORDERS_COLLECTION, key),
    (snapshot) => {
      if (!snapshot.exists()) return;
      onUpdate(snapshot.data() as Order);
    },
    (err) => {
      console.warn('Firestore order subscription error:', err);
    }
  );
};

/**
 * Subscribe to real-time updates for all orders in Firestore.
 */
export const subscribeToAllOrders = (onUpdate: (orders: Order[]) => void): Unsubscribe => {
  return onSnapshot(
    collection(db, ORDERS_COLLECTION),
    (snapshot) => {
      const remoteOrders: Order[] = [];
      snapshot.forEach((docSnap) => {
        const data = docSnap.data() as Order;
        if (data && data.id && data.code) {
          remoteOrders.push(data);
        }
      });
      onUpdate(remoteOrders);
    },
    (err) => {
      console.warn('Firestore collection subscription error:', err);
    }
  );
};
