import { Activity, Counterparty, Order } from '../types/zord';
import { buildShareUrl } from '../utils/shareLinks';

export const INITIAL_COUNTERPARTIES: Counterparty[] = [
  {
    id: 'cp-abc',
    name: 'ABC Traders',
    contactPerson: 'Vikram Desai',
    phone: '+91 98201 44510',
    city: 'Mumbai',
    since: 'Jan 2024',
    defaultPaymentTerms: 'Within 7 days of delivery',
    standardRateNote: '₹350 / bag (OPC 43 Cement)',
    completedOrders: [
      { id: 'past-1', code: 'ZRD-088', product: 'Cement bags', quantity: 200, total: 70000, date: 'Feb 2025' },
      { id: 'past-2', code: 'ZRD-074', product: 'Cement bags', quantity: 150, total: 52500, date: 'Dec 2024' },
    ],
  },
  {
    id: 'cp-shree',
    name: 'Shree Steel & Infra',
    contactPerson: 'Anil Kulkarni',
    phone: '+91 97654 88210',
    city: 'Pune',
    since: 'Aug 2024',
    defaultPaymentTerms: '50% advance, balance on delivery',
    standardRateNote: '₹54,000 / ton (TMT Bars)',
    completedOrders: [
      { id: 'past-3', code: 'ZRD-091', product: 'TMT Steel bars', quantity: 2, total: 108000, date: 'Jan 2025' },
    ],
  },
];

export const INITIAL_ORDERS: Order[] = [
  {
    id: 'ord-101',
    code: 'ZRD-104',
    buyerName: 'Rahul Enterprises',
    counterpartyId: 'cp-abc',
    counterpartyName: 'ABC Traders',
    product: 'Cement bags',
    quantity: 100,
    unit: 'bags',
    rate: 350,
    total: 35000,
    deliveryDate: 'Friday',
    paymentTerms: 'Within 7 days of delivery',
    version: 1,
    lockedVersion: 1,
    mutuallyAccepted: true,
    status: 'in_delivery',
    statusLabel: 'Delivery in progress',
    nextActionText: 'Waiting for supplier to confirm the remaining delivery.',
    deliveredQty: 60,
    paidAmount: 21000,
    pendingProposal: null,
    shareLink: buildShareUrl('abc-104x9'),
    deliveries: [
      { id: 'del-1', qty: 60, date: 'Yesterday, 4:15 PM', note: 'Batch #B12 received at site gate', verified: true },
    ],
    payments: [
      { id: 'pay-1', amount: 21000, date: 'Yesterday, 6:00 PM', method: 'UPI / NEFT for 60 bags' },
    ],
    evidence: [
      { id: 'ev-1', name: 'Gate_Pass_60_Bags.jpg', type: 'Delivery Photo', uploadedBy: 'ABC Traders', time: 'Yesterday' },
    ],
    history: [
      { id: 'h-1', version: 1, title: 'Version 1 locked by Rahul Enterprises', time: 'Mon, 10:20 AM', immutable: true },
      { id: 'h-2', version: 1, title: 'Version 1 — Accepted by both parties', time: 'Mon, 11:05 AM', immutable: true },
      { id: 'h-3', version: 1, title: '60 bags delivered · ₹21,000 paid', time: 'Yesterday', immutable: false },
    ],
    questions: [],
  },
  {
    id: 'ord-102',
    code: 'ZRD-105',
    buyerName: 'Rahul Enterprises',
    counterpartyId: 'cp-shree',
    counterpartyName: 'Shree Steel & Infra',
    product: 'TMT Steel bars (12mm)',
    quantity: 50,
    unit: 'bundles',
    rate: 1200,
    total: 60000,
    deliveryDate: 'Next Monday',
    paymentTerms: 'Within 7 days of delivery',
    version: 1,
    lockedVersion: 1,
    mutuallyAccepted: true,
    status: 'change_proposed',
    statusLabel: 'Change proposed',
    nextActionText: 'Review proposed quantity change (50 → 45 bundles)',
    deliveredQty: 0,
    paidAmount: 0,
    pendingProposal: {
      id: 'prop-1',
      proposedBy: 'Shree Steel & Infra',
      field: 'quantity',
      oldValue: 50,
      newValue: 45,
      newTotal: 54000,
      reason: '45 bundles ready in current mill dispatch; remaining 5 can wait.',
      status: 'pending',
    },
    shareLink: buildShareUrl('shree-105k2'),
    deliveries: [],
    payments: [],
    evidence: [],
    history: [
      { id: 'h-201', version: 1, title: 'Version 1 — Accepted by both parties', time: 'Tue, 2:10 PM', immutable: true },
      { id: 'h-202', version: 1, title: 'Change proposed: 50 → 45 bundles', time: '2 hours ago', immutable: false },
    ],
    questions: [],
  },
];

export const INITIAL_ACTIVITIES: Activity[] = [
  {
    id: 'act-1',
    orderId: 'ord-102',
    title: 'Change proposed by Shree Steel & Infra',
    subtitle: 'Quantity 50 → 45 bundles · Tap to review',
    time: '2h ago',
    type: 'change',
  },
  {
    id: 'act-2',
    orderId: 'ord-101',
    title: '60 bags delivered by ABC Traders',
    subtitle: '40 bags remaining · ₹14,000 balance after delivery',
    time: 'Yesterday',
    type: 'delivery',
  },
  {
    id: 'act-3',
    orderId: 'ord-101',
    title: 'Version 1 — Accepted by both parties',
    subtitle: '100 cement bags @ ₹350 · ZRD-104',
    time: 'Mon',
    type: 'lock',
  },
];

export const EXTRACTION_STEPS: string[] = [
  'Reading order details & document...',
  'Matching buyer & supplier record...',
  'Parsing quantity, rate & delivery...',
  'Building Version 1 draft...',
];
