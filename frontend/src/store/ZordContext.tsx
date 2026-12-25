import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import {
  EXTRACTION_STEPS,
  INITIAL_ACTIVITIES,
  INITIAL_COUNTERPARTIES,
  INITIAL_ORDERS,
} from '../data/mockData';
import { TRANSLATIONS } from '../i18n/translations';
import {
  Activity,
  Counterparty,
  DraftOrder,
  Language,
  Order,
  OrderReminder,
  ReminderType,
  ScreenId,
  TabId,
  ToastState,
  ToastTone,
  TrackingTabId,
  TranslationDictionary,
} from '../types/zord';
import { formatINR, parseQuickOrderText } from '../utils/formatters';
import {
  subscribeToAllOrders,
  subscribeToOrderByToken,
  syncOrderToFirestore,
} from '../services/firebaseSync';
import {
  buildShareUrl,
  decodeOrderPayload,
  extractShareToken,
  findOrderByShareToken,
  loadStoredOrders,
  saveStoredOrders,
} from '../utils/shareLinks';

interface ZordContextValue {
  screen: ScreenId;
  setScreen: React.Dispatch<React.SetStateAction<ScreenId>>;
  activeTab: TabId;
  setActiveTab: React.Dispatch<React.SetStateAction<TabId>>;
  language: Language;
  setLanguage: React.Dispatch<React.SetStateAction<Language>>;
  darkMode: boolean;
  setDarkMode: React.Dispatch<React.SetStateAction<boolean>>;
  t: TranslationDictionary;
  counterparties: Counterparty[];
  orders: Order[];
  activities: Activity[];
  activeOrderId: string;
  setActiveOrderId: React.Dispatch<React.SetStateAction<string>>;
  activeOrder: Order;
  isRecipientMode: boolean;
  draftOrder: DraftOrder;
  setDraftOrder: React.Dispatch<React.SetStateAction<DraftOrder>>;
  isExtracting: boolean;
  extractionStepIndex: number;
  genieAttachAnim: boolean;
  setGenieAttachAnim: React.Dispatch<React.SetStateAction<boolean>>;
  editingField: string | null;
  setEditingField: React.Dispatch<React.SetStateAction<string | null>>;
  copiedLink: boolean;
  recipientPhone: string;
  setRecipientPhone: React.Dispatch<React.SetStateAction<string>>;
  otpSent: boolean;
  otpCode: string;
  setOtpCode: React.Dispatch<React.SetStateAction<string>>;
  otpVerified: boolean;
  setOtpVerified: React.Dispatch<React.SetStateAction<boolean>>;
  otpError: string;
  proposedQty: number | string;
  setProposedQty: React.Dispatch<React.SetStateAction<number | string>>;
  proposalReason: string;
  setProposalReason: React.Dispatch<React.SetStateAction<string>>;
  proposalSentBanner: boolean;
  counterQty: number | string;
  setCounterQty: React.Dispatch<React.SetStateAction<number | string>>;
  showCounterBox: boolean;
  setShowCounterBox: React.Dispatch<React.SetStateAction<boolean>>;
  trackingTab: TrackingTabId;
  setTrackingTab: React.Dispatch<React.SetStateAction<TrackingTabId>>;
  showDeliverySheet: boolean;
  setShowDeliverySheet: React.Dispatch<React.SetStateAction<boolean>>;
  deliveryInputQty: number | string;
  setDeliveryInputQty: React.Dispatch<React.SetStateAction<number | string>>;
  deliveryInputNote: string;
  setDeliveryInputNote: React.Dispatch<React.SetStateAction<string>>;
  showPaymentSheet: boolean;
  setShowPaymentSheet: React.Dispatch<React.SetStateAction<boolean>>;
  paymentInputAmount: number | string;
  setPaymentInputAmount: React.Dispatch<React.SetStateAction<number | string>>;
  showQuestionSheet: boolean;
  setShowQuestionSheet: React.Dispatch<React.SetStateAction<boolean>>;
  questionText: string;
  setQuestionText: React.Dispatch<React.SetStateAction<string>>;
  reminders: OrderReminder[];
  showReminderSheet: boolean;
  setShowReminderSheet: React.Dispatch<React.SetStateAction<boolean>>;
  addReminder: (input: {
    type: ReminderType;
    amount?: number;
    remainingQty?: number;
    dueDate: string;
    note: string;
  }) => void;
  toggleReminderDone: (id: string, orderId?: string) => void;
  sendReminderInApp: (reminder: OrderReminder) => void;
  toast: ToastState | null;
  unreadNotifications: number;
  captureInputRef: React.RefObject<HTMLInputElement | null>;
  galleryInputRef: React.RefObject<HTMLInputElement | null>;
  fileInputRef: React.RefObject<HTMLInputElement | null>;
  evidenceInputRef: React.RefObject<HTMLInputElement | null>;
  showToast: (message: string, tone?: ToastTone) => void;
  goTab: (tabName: TabId) => void;
  startNewOrder: (preselectedCpId?: string) => void;
  handleContinueToReview: () => void;
  handleLockVersion: () => void;
  handleCopyLink: (linkText: string) => Promise<void>;
  launchRecipientView: (orderId?: string) => void;
  handleSendOtp: (e: React.FormEvent) => void;
  handleVerifyOtp: (e: React.FormEvent) => void;
  handleRecipientAgree: () => void;
  handleSubmitProposal: (e: React.FormEvent) => void;
  handleAcceptProposal: () => void;
  handleRejectProposal: () => void;
  handleSendCounterProposal: () => void;
  openOrderTracking: (orderId: string) => void;
  handleAddDelivery: (e: React.FormEvent) => void;
  handleAddPayment: (e: React.FormEvent) => void;
  handleEvidenceUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
  handleSendQuestion: (e: React.FormEvent) => void;
  handleShareWhatsApp: () => void;
  handleShareEmail: () => void;
  openRelationship: (cpId: string) => void;
}

const ZordContext = createContext<ZordContextValue | null>(null);

interface ShareBootstrap {
  orders: Order[];
  initialScreen: ScreenId;
  initialOrderId: string;
  initialRecipientPhone: string;
  initialShareToken: string | null;
}

const getInitialShareBootstrap = (): ShareBootstrap => {
  const storedOrders = loadStoredOrders(INITIAL_ORDERS);
  const defaultOrderId = storedOrders[0]?.id || 'ord-101';
  const defaultPhone = INITIAL_COUNTERPARTIES[0]?.phone || '+91 98201 44510';

  if (typeof window === 'undefined') {
    return {
      orders: storedOrders,
      initialScreen: 'home',
      initialOrderId: defaultOrderId,
      initialRecipientPhone: defaultPhone,
      initialShareToken: null,
    };
  }

  const token = extractShareToken(
    window.location.pathname,
    window.location.search,
    window.location.hash
  );
  if (!token) {
    return {
      orders: storedOrders,
      initialScreen: 'home',
      initialOrderId: defaultOrderId,
      initialRecipientPhone: defaultPhone,
      initialShareToken: null,
    };
  }

  let orders = storedOrders;
  let matched = findOrderByShareToken(orders, token);

  if (!matched) {
    const encoded = new URLSearchParams(window.location.search).get('d');
    if (encoded) {
      const decoded = decodeOrderPayload(encoded, window.location.href);
      if (decoded) {
        matched = decoded;
        if (!orders.some((o) => o.id === decoded.id)) {
          orders = [decoded, ...orders];
        }
      }
    }
  }

  const targetOrder = matched || orders[0];
  const matchedCp = INITIAL_COUNTERPARTIES.find((c) => c.id === targetOrder?.counterpartyId);

  return {
    orders,
    initialScreen: 'recipient_otp',
    initialOrderId: targetOrder?.id || defaultOrderId,
    initialRecipientPhone: matchedCp?.phone || defaultPhone,
    initialShareToken: token,
  };
};

export const ZordProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [bootstrap] = useState<ShareBootstrap>(getInitialShareBootstrap);
  const [screen, setScreen] = useState<ScreenId>(bootstrap.initialScreen);
  const [activeTab, setActiveTab] = useState<TabId>('home');

  const [language, setLanguage] = useState<Language>('en');
  const [darkMode, setDarkMode] = useState<boolean>(false);
  const t = TRANSLATIONS[language] || TRANSLATIONS.en;

  const [counterparties] = useState<Counterparty[]>(INITIAL_COUNTERPARTIES);
  const [orders, setOrders] = useState<Order[]>(bootstrap.orders);
  const [activities, setActivities] = useState<Activity[]>(INITIAL_ACTIVITIES);

  const [activeOrderId, setActiveOrderId] = useState<string>(bootstrap.initialOrderId);
  const [draftOrder, setDraftOrder] = useState<DraftOrder>({
    counterpartyId: 'cp-abc',
    counterpartyName: 'ABC Traders',
    product: 'Cement bags',
    quantity: 100,
    unit: 'bags',
    rate: 350,
    deliveryDate: 'Friday',
    paymentTerms: 'Within 7 days of delivery',
    sourceType: 'text',
    sourcePreviewTitle: '',
    rawText: '',
  });

  const [isExtracting, setIsExtracting] = useState<boolean>(false);
  const [extractionStepIndex, setExtractionStepIndex] = useState<number>(0);
  const [genieAttachAnim, setGenieAttachAnim] = useState<boolean>(false);
  const [editingField, setEditingField] = useState<string | null>(null);
  const [copiedLink, setCopiedLink] = useState<boolean>(false);

  // Recipient OTP & Action State
  const [recipientPhone, setRecipientPhone] = useState<string>(bootstrap.initialRecipientPhone);
  const [otpSent, setOtpSent] = useState<boolean>(false);
  const [otpCode, setOtpCode] = useState<string>('');
  const [otpVerified, setOtpVerified] = useState<boolean>(false);
  const [otpError, setOtpError] = useState<string>('');

  // Proposal & Counter State
  const [proposedQty, setProposedQty] = useState<number | string>(90);
  const [proposalReason, setProposalReason] = useState<string>('');
  const [proposalSentBanner, setProposalSentBanner] = useState<boolean>(false);
  const [counterQty, setCounterQty] = useState<number | string>(95);
  const [showCounterBox, setShowCounterBox] = useState<boolean>(false);

  // Tracking & Modals State
  const [trackingTab, setTrackingTab] = useState<TrackingTabId>('overview');
  const [showDeliverySheet, setShowDeliverySheet] = useState<boolean>(false);
  const [deliveryInputQty, setDeliveryInputQty] = useState<number | string>(40);
  const [deliveryInputNote, setDeliveryInputNote] = useState<string>('Remaining 40 bags delivered');
  const [showPaymentSheet, setShowPaymentSheet] = useState<boolean>(false);
  const [paymentInputAmount, setPaymentInputAmount] = useState<number | string>(14000);
  const [showQuestionSheet, setShowQuestionSheet] = useState<boolean>(false);
  const [questionText, setQuestionText] = useState<string>('');
  const [showReminderSheet, setShowReminderSheet] = useState<boolean>(false);
  const reminders: OrderReminder[] = orders.flatMap((o) => o.reminders || []);

  const [toast, setToast] = useState<ToastState | null>(null);
  const [unreadNotifications, setUnreadNotifications] = useState<number>(0);
  const prevOrdersRef = useRef<Order[]>(bootstrap.orders);
  const hasInitialSyncRef = useRef<boolean>(false);

  const captureInputRef = useRef<HTMLInputElement | null>(null);
  const galleryInputRef = useRef<HTMLInputElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const evidenceInputRef = useRef<HTMLInputElement | null>(null);

  const showToast = (message: string, tone: ToastTone = 'dark') => {
    setToast({ id: Date.now(), message, tone });
  };

  useEffect(() => {
    saveStoredOrders(orders);
    prevOrdersRef.current = orders;
  }, [orders]);

  useEffect(() => {
    const notifyBuyer = (
      orderId: string,
      title: string,
      subtitle: string,
      type: Activity['type'],
      tone: ToastTone
    ) => {
      showToast(title, tone);
      setUnreadNotifications((n) => n + 1);
      setActivities((prev) => [
        {
          id: 'act-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6),
          orderId,
          title,
          subtitle,
          time: 'Just now',
          type,
        },
        ...prev,
      ]);
      if (typeof window !== 'undefined' && 'Notification' in window && Notification.permission === 'granted') {
        try {
          new Notification('Zord Update', { body: `${title} — ${subtitle}` });
        } catch {
          // Ignore notification errors in restricted contexts
        }
      }
    };

    if (bootstrap.initialShareToken) {
      return subscribeToOrderByToken(bootstrap.initialShareToken, (remoteOrder) => {
        setOrders((prev) => {
          const exists = prev.some(
            (o) => o.id === remoteOrder.id || o.code.toLowerCase() === remoteOrder.code.toLowerCase()
          );
          if (!exists) return [remoteOrder, ...prev];
          return prev.map((o) =>
            o.id === remoteOrder.id || o.code.toLowerCase() === remoteOrder.code.toLowerCase()
              ? remoteOrder
              : o
          );
        });
        setActiveOrderId(remoteOrder.id);
      });
    }

    return subscribeToAllOrders((remoteOrders) => {
      if (remoteOrders.length === 0) return;

      const previousSnapshot = prevOrdersRef.current;
      const shouldNotify = hasInitialSyncRef.current;
      hasInitialSyncRef.current = true;

      if (shouldNotify) {
        remoteOrders.forEach((remote) => {
          const prev = previousSnapshot.find(
            (o) => o.id === remote.id || o.code.toLowerCase() === remote.code.toLowerCase()
          );
          if (!prev) return;

          if (
            remote.pendingProposal?.status === 'pending' &&
            remote.pendingProposal.id !== prev.pendingProposal?.id
          ) {
            notifyBuyer(
              remote.id,
              `${remote.counterpartyName} proposed ${remote.pendingProposal.newValue} ${remote.unit} (#${remote.code})`,
              `Updated total ${formatINR(remote.pendingProposal.newTotal)}`,
              'change',
              'indigo'
            );
          } else if (remote.mutuallyAccepted && !prev.mutuallyAccepted) {
            notifyBuyer(
              remote.id,
              `Order confirmed — ${remote.counterpartyName} accepted #${remote.code}`,
              'Both sides agreed',
              'accept',
              'success'
            );
          } else if (remote.questions.length > prev.questions.length) {
            const latestQ = remote.questions[remote.questions.length - 1];
            notifyBuyer(
              remote.id,
              `New question from ${remote.counterpartyName} (#${remote.code})`,
              latestQ?.text || 'Tap to view',
              'change',
              'indigo'
            );
          } else if (
            (remote.reminders || []).some(
              (r) =>
                r.status === 'done' &&
                (prev.reminders || []).some((pr) => pr.id === r.id && pr.status === 'pending')
            )
          ) {
            notifyBuyer(
              remote.id,
              `${remote.counterpartyName} acknowledged reminder (#${remote.code})`,
              'Marked as done in Zord',
              'accept',
              'success'
            );
          }
        });
      }

      setOrders((prev) => {
        const merged = [...prev];
        remoteOrders.forEach((remote) => {
          const idx = merged.findIndex(
            (o) => o.id === remote.id || o.code.toLowerCase() === remote.code.toLowerCase()
          );
          if (idx >= 0) {
            merged[idx] = remote;
          } else {
            merged.unshift(remote);
          }
        });
        return merged;
      });
    });
  }, [bootstrap.initialShareToken]);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 3000);
    return () => clearTimeout(timer);
  }, [toast]);

  const activeOrder = orders.find((o) => o.id === activeOrderId) || orders[0];
  const isRecipientMode = [
    'recipient_otp',
    'recipient_order',
    'recipient_confirm',
    'recipient_propose',
  ].includes(screen);

  const goTab = (tabName: TabId) => {
    if (tabName === 'activity') {
      setUnreadNotifications(0);
    }
    setActiveTab(tabName);
    setScreen(tabName);
  };

  const startNewOrder = (preselectedCpId = 'cp-abc') => {
    const cp = counterparties.find((c) => c.id === preselectedCpId) || counterparties[0];
    setDraftOrder({
      counterpartyId: cp.id,
      counterpartyName: cp.name,
      product: 'Cement bags',
      quantity: 100,
      unit: 'bags',
      rate: 350,
      deliveryDate: 'Friday',
      paymentTerms: cp.defaultPaymentTerms || 'Within 7 days of delivery',
      sourceType: 'text',
      sourcePreviewTitle: '',
      rawText: '',
    });
    setEditingField(null);
    setScreen('create');
  };

  const handleContinueToReview = () => {
    const parsed =
      draftOrder.sourceType === 'text' && draftOrder.rawText.trim()
        ? parseQuickOrderText(draftOrder.rawText)
        : {
            product: draftOrder.product || 'Cement bags',
            quantity: draftOrder.quantity || 100,
            rate: draftOrder.rate || 350,
            deliveryDate: draftOrder.deliveryDate || 'Friday',
          };

    setDraftOrder((prev) => ({
      ...prev,
      ...parsed,
    }));

    setIsExtracting(true);
    setExtractionStepIndex(0);

    const stepInterval = setInterval(() => {
      setExtractionStepIndex((prev) => {
        if (prev < EXTRACTION_STEPS.length - 1) return prev + 1;
        return prev;
      });
    }, 340);

    setTimeout(() => {
      clearInterval(stepInterval);
      setIsExtracting(false);
      setScreen('review');
    }, 1500);
  };

  const handleLockVersion = () => {
    const total = Number(draftOrder.quantity) * Number(draftOrder.rate);
    const newId = 'ord-' + Date.now();
    const newCode = 'ZRD-' + Math.floor(110 + Math.random() * 880);
    const createdOrder: Order = {
      id: newId,
      code: newCode,
      buyerName: 'Rahul Enterprises',
      counterpartyId: draftOrder.counterpartyId,
      counterpartyName: draftOrder.counterpartyName,
      product: draftOrder.product,
      quantity: Number(draftOrder.quantity),
      unit: draftOrder.unit || 'bags',
      rate: Number(draftOrder.rate),
      total,
      deliveryDate: draftOrder.deliveryDate,
      paymentTerms: draftOrder.paymentTerms,
      version: 1,
      lockedVersion: 1,
      mutuallyAccepted: false,
      status: 'locked_pending_recipient',
      statusLabel: 'Awaiting confirmation',
      nextActionText: `Share link with ${draftOrder.counterpartyName} to confirm`,
      deliveredQty: 0,
      paidAmount: 0,
      pendingProposal: null,
      shareLink: '',
      deliveries: [],
      payments: [],
      evidence: draftOrder.sourcePreviewTitle
        ? [
            {
              id: 'ev-' + Date.now(),
              name: draftOrder.sourcePreviewTitle,
              type: 'Source Document',
              uploadedBy: 'Rahul Enterprises',
              time: 'Just now',
            },
          ]
        : [],
      history: [
        {
          id: 'h-' + Date.now(),
          version: 1,
          title: 'Order created by Rahul Enterprises',
          time: 'Just now',
          immutable: true,
        },
      ],
      questions: [],
    };

    createdOrder.shareLink = buildShareUrl(newCode);
    void syncOrderToFirestore(createdOrder, newCode);

    setOrders((prev) => [createdOrder, ...prev]);
    setActiveOrderId(newId);

    setActivities((prev) => [
      {
        id: 'act-' + Date.now(),
        orderId: newId,
        title: `Order ready for ${createdOrder.counterpartyName}`,
        subtitle: `${createdOrder.quantity} ${createdOrder.product} · ${formatINR(total)}`,
        time: 'Just now',
        type: 'lock',
      },
      ...prev,
    ]);

    setScreen('share');
  };

  const handleCopyLink = async (linkText: string) => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(linkText);
      }
    } catch {
      // Fallback handled via UI feedback
    }
    setCopiedLink(true);
    showToast(`Link copied! Send it to ${activeOrder.counterpartyName}.`, 'success');
    setTimeout(() => setCopiedLink(false), 2500);
  };

  const launchRecipientView = (orderId = activeOrder.id) => {
    const target = orders.find((o) => o.id === orderId) || activeOrder;
    setActiveOrderId(target.id);
    setProposedQty(Math.max(1, target.quantity - 10));
    setProposalReason('');
    setProposalSentBanner(false);
    setOtpSent(false);
    setOtpCode('');
    setOtpError('');
    setOtpVerified(false);
    setScreen('recipient_otp');
  };

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!recipientPhone.trim() || recipientPhone.trim().length < 6) {
      setOtpError('Please enter a valid mobile number.');
      return;
    }
    setOtpError('');
    setOtpSent(true);
    setOtpCode('123456');
    showToast('Demo OTP 123456 sent to your phone', 'indigo');
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (otpCode.trim() === '123456' || otpCode.trim().length === 6) {
      setOtpError('');
      setOtpVerified(true);
      setScreen('recipient_order');
      showToast('Phone verified', 'success');
    } else {
      setOtpError('Enter demo OTP 123456 to continue.');
    }
  };

  const mutateActiveOrder = (updater: (order: Order) => Order | null) => {
    setOrders((prev) =>
      prev.map((o) => {
        if (o.id !== activeOrder.id) return o;
        const updated = updater(o);
        if (!updated) return o;
        void syncOrderToFirestore(updated);
        return updated;
      })
    );
  };

  const handleRecipientAgree = () => {
    mutateActiveOrder((o) => {
      const alreadyLogged = o.history.some(
        (h) => h.version === o.version && h.title.includes('Accepted by both parties')
      );
      return {
        ...o,
        mutuallyAccepted: true,
        lockedVersion: o.version,
        status: o.deliveredQty > 0 ? 'in_delivery' : 'mutually_accepted',
        statusLabel:
          o.deliveredQty > 0
            ? 'Delivery in progress'
            : 'Confirmed by both sides',
        nextActionText:
          o.deliveredQty > 0
            ? 'Waiting for supplier to confirm the remaining delivery.'
            : 'Order mutually accepted. Ready for delivery updates.',
        history: alreadyLogged
          ? o.history
          : [
              ...o.history,
              {
                id: 'h-' + Date.now(),
                version: o.version,
                title: 'Confirmed by both sides',
                time: 'Just now',
                immutable: true,
              },
            ],
      };
    });

    setActivities((prev) => [
      {
        id: 'act-' + Date.now(),
        orderId: activeOrder.id,
        title: `Order mutually accepted with ${activeOrder.counterpartyName}`,
        subtitle: 'Order confirmed by both sides',
        time: 'Just now',
        type: 'accept',
      },
      ...prev,
    ]);

    setScreen('recipient_order');
    showToast('Order confirmed by both sides', 'success');
  };

  const handleSubmitProposal = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanQty = Math.max(1, Number(proposedQty) || activeOrder.quantity);
    const newTotal = cleanQty * activeOrder.rate;

    mutateActiveOrder((o) => ({
      ...o,
      status: 'change_proposed',
      statusLabel: 'Change proposed',
      nextActionText: `Review proposed quantity change (${o.quantity} → ${cleanQty} ${o.unit})`,
      pendingProposal: {
        id: 'prop-' + Date.now(),
        proposedBy: o.counterpartyName,
        field: 'quantity',
        oldValue: o.quantity,
        newValue: cleanQty,
        newTotal,
        reason: proposalReason.trim() || 'Adjusted quantity before final dispatch.',
        status: 'pending',
      },
      history: [
        ...o.history,
        {
          id: 'h-' + Date.now(),
          version: o.version,
          title: `Change proposed: ${o.quantity} → ${cleanQty} ${o.unit}`,
          time: 'Just now',
          immutable: false,
        },
      ],
    }));

    setActivities((prev) => [
      {
        id: 'act-' + Date.now(),
        orderId: activeOrder.id,
        title: `Change request sent by ${activeOrder.counterpartyName}`,
        subtitle: `Proposed ${cleanQty} ${activeOrder.unit} (${formatINR(newTotal)})`,
        time: 'Just now',
        type: 'change',
      },
      ...prev,
    ]);

    setProposalSentBanner(true);
    showToast('Change request sent.', 'indigo');
  };

  const handleAcceptProposal = () => {
    const nextVer = activeOrder.version + 1;
    mutateActiveOrder((o) => {
      if (!o.pendingProposal) return null;
      const updatedQty = o.pendingProposal.newValue;
      const updatedTotal = updatedQty * o.rate;
      return {
        ...o,
        quantity: updatedQty,
        total: updatedTotal,
        version: nextVer,
        lockedVersion: nextVer,
        mutuallyAccepted: true,
        status: 'mutually_accepted',
        statusLabel: 'Order updated',
        nextActionText: 'Updated order confirmed by both sides.',
        pendingProposal: null,
        history: [
          ...o.history,
          {
            id: 'h-' + Date.now(),
            version: nextVer,
            title: `Order updated — Quantity changed to ${updatedQty} ${o.unit}`,
            time: 'Just now',
            immutable: true,
          },
        ],
      };
    });
    setShowCounterBox(false);
    showToast('Change accepted — order updated', 'success');
  };

  const handleRejectProposal = () => {
    mutateActiveOrder((o) => ({
      ...o,
      status: 'mutually_accepted',
      statusLabel: 'Confirmed by both sides',
      nextActionText: 'Original order remains active. Request declined.',
      pendingProposal: null,
      history: [
        ...o.history,
        {
          id: 'h-' + Date.now(),
          version: o.version,
          title: 'Request declined — original order kept',
          time: 'Just now',
          immutable: false,
        },
      ],
    }));
    setShowCounterBox(false);
    showToast('Request declined. Original order unchanged.', 'dark');
  };

  const handleSendCounterProposal = () => {
    const cleanCounter = Math.max(1, Number(counterQty) || activeOrder.quantity);
    const counterTotal = cleanCounter * activeOrder.rate;
    mutateActiveOrder((o) => ({
      ...o,
      status: 'change_proposed',
      statusLabel: 'Counter sent',
      nextActionText: `Counter proposed: ${cleanCounter} ${o.unit} (${formatINR(counterTotal)})`,
      pendingProposal: {
        id: 'prop-' + Date.now(),
        proposedBy: 'Rahul Enterprises (Counter)',
        field: 'quantity',
        oldValue: o.quantity,
        newValue: cleanCounter,
        newTotal: counterTotal,
        reason: `Counter offer of ${cleanCounter} ${o.unit} at ${formatINR(o.rate)}/${o.unit.slice(0, -1) || 'unit'}.`,
        status: 'countered',
      },
      history: [
        ...o.history,
        {
          id: 'h-' + Date.now(),
          version: o.version,
          title: `Counter proposal sent: ${cleanCounter} ${o.unit}`,
          time: 'Just now',
          immutable: false,
        },
      ],
    }));
    setShowCounterBox(false);
    showToast(`Counter proposal sent (${cleanCounter} ${activeOrder.unit})`, 'indigo');
  };

  const openOrderTracking = (orderId: string) => {
    const target = orders.find((o) => o.id === orderId) || orders[0];
    setActiveOrderId(target.id);
    const rem = Math.max(0, target.quantity - target.deliveredQty);
    const out = Math.max(0, target.total - target.paidAmount);
    setDeliveryInputQty(rem > 0 ? rem : 10);
    setPaymentInputAmount(out > 0 ? out : 0);
    setTrackingTab('overview');
    setScreen('tracking');
  };

  const handleAddDelivery = (e: React.FormEvent) => {
    e.preventDefault();
    const addQty = Math.max(1, Number(deliveryInputQty) || 0);
    mutateActiveOrder((o) => {
      const nextDelivered = Math.min(o.quantity, o.deliveredQty + addQty);
      const nextRemaining = Math.max(0, o.quantity - nextDelivered);
      const isDone = nextRemaining === 0 && o.paidAmount >= o.total;
      return {
        ...o,
        deliveredQty: nextDelivered,
        status: isDone ? 'completed' : 'in_delivery',
        statusLabel: isDone ? 'Completed' : 'Delivery in progress',
        nextActionText:
          nextRemaining > 0
            ? `Waiting for supplier to confirm the remaining ${nextRemaining} ${o.unit}.`
            : 'All items delivered. Confirm final payment.',
        deliveries: [
          {
            id: 'del-' + Date.now(),
            qty: addQty,
            date: 'Today, Just now',
            note: deliveryInputNote.trim() || `${addQty} ${o.unit} received`,
            verified: true,
          },
          ...o.deliveries,
        ],
        history: [
          ...o.history,
          {
            id: 'h-' + Date.now(),
            version: o.version,
            title: `Delivery logged: +${addQty} ${o.unit} (${nextDelivered}/${o.quantity} delivered)`,
            time: 'Just now',
            immutable: false,
          },
        ],
      };
    });
    setShowDeliverySheet(false);
    showToast(`Logged delivery of ${addQty} ${activeOrder.unit}`, 'success');
  };

  const handleAddPayment = (e: React.FormEvent) => {
    e.preventDefault();
    const addPay = Math.max(1, Number(paymentInputAmount) || 0);
    mutateActiveOrder((o) => {
      const nextPaid = Math.min(o.total, o.paidAmount + addPay);
      const nextRemaining = Math.max(0, o.quantity - o.deliveredQty);
      const isDone = nextRemaining === 0 && nextPaid >= o.total;
      return {
        ...o,
        paidAmount: nextPaid,
        status: isDone ? 'completed' : o.status,
        statusLabel: isDone ? 'Completed' : o.statusLabel,
        history: [
          ...o.history,
          {
            id: 'h-' + Date.now(),
            version: o.version,
            title: `Payment recorded: ${formatINR(addPay)}`,
            time: 'Just now',
            immutable: false,
          },
        ],
      };
    });
    setShowPaymentSheet(false);
    showToast(`Recorded payment of ${formatINR(addPay)}`, 'success');
  };

  const handleEvidenceUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e?.target?.files?.[0];
    const fileName = file?.name || `Site_Proof_${Math.floor(100 + Math.random() * 900)}.jpg`;
    mutateActiveOrder((o) => ({
      ...o,
      evidence: [
        {
          id: 'ev-' + Date.now(),
          name: fileName,
          type: isRecipientMode ? 'Supplier Proof' : 'Buyer Attachment',
          uploadedBy: isRecipientMode ? o.counterpartyName : 'Rahul Enterprises',
          time: 'Just now',
        },
        ...o.evidence,
      ],
      history: [
        ...o.history,
        {
          id: 'h-' + Date.now(),
          version: o.version,
          title: `Evidence uploaded: ${fileName}`,
          time: 'Just now',
          immutable: false,
        },
      ],
    }));
    showToast(`Uploaded ${fileName}`, 'success');
  };

  const handleSendQuestion = (e: React.FormEvent) => {
    e.preventDefault();
    if (!questionText.trim()) return;
    const qText = questionText.trim();
    mutateActiveOrder((o) => ({
      ...o,
      questions: [
        ...o.questions,
        { id: 'q-' + Date.now(), text: qText, by: o.counterpartyName, time: 'Just now' },
      ],
      history: [
        ...o.history,
        {
          id: 'h-' + Date.now(),
          version: o.version,
          title: `Question from ${o.counterpartyName}: "${qText}"`,
          time: 'Just now',
          immutable: false,
        },
      ],
    }));
    setQuestionText('');
    setShowQuestionSheet(false);
    showToast('Question sent in shared order thread', 'indigo');
  };

  const handleShareWhatsApp = () => {
    const message = `Order #${activeOrder.code} with ${activeOrder.counterpartyName}: ${activeOrder.quantity} ${activeOrder.product} (${formatINR(activeOrder.total)}). View & confirm: ${activeOrder.shareLink}`;
    const url = `https://wa.me/?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleShareEmail = () => {
    const subject = `Order #${activeOrder.code} — ${activeOrder.buyerName} & ${activeOrder.counterpartyName}`;
    const body = `Hi ${activeOrder.counterpartyName},\n\nHere is the shared order record (#${activeOrder.code}) for ${activeOrder.quantity} ${activeOrder.product} totaling ${formatINR(activeOrder.total)}.\n\nOpen and verify via OTP: ${activeOrder.shareLink}`;
    const url = `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = url;
  };

  const openRelationship = (cpId: string) => {
    const cp = counterparties.find((c) => c.id === cpId) || counterparties[0];
    setDraftOrder((prev) => ({
      ...prev,
      counterpartyId: cp.id,
      counterpartyName: cp.name,
    }));
    setScreen('relationship');
  };

  const mutateOrderById = (orderId: string, updater: (order: Order) => Order | null) => {
    setOrders((prev) =>
      prev.map((o) => {
        if (o.id !== orderId) return o;
        const updated = updater(o);
        if (!updated) return o;
        void syncOrderToFirestore(updated);
        return updated;
      })
    );
  };

  const addReminder = (input: {
    type: ReminderType;
    amount?: number;
    remainingQty?: number;
    dueDate: string;
    note: string;
  }) => {
    const newRem: OrderReminder = {
      id: 'rem-' + Date.now(),
      orderId: activeOrder.id,
      orderCode: activeOrder.code,
      counterpartyName: activeOrder.counterpartyName,
      type: input.type,
      amount: input.amount,
      remainingQty: input.remainingQty,
      unit: activeOrder.unit,
      dueDate: input.dueDate,
      note: input.note.trim(),
      status: 'pending',
      createdAt: 'Just now',
      sentBy: activeOrder.buyerName,
      sentInApp: true,
    };

    mutateActiveOrder((o) => ({
      ...o,
      reminders: [newRem, ...(o.reminders || [])],
      history: [
        ...o.history,
        {
          id: 'h-' + Date.now(),
          version: o.version,
          title: `Reminder sent to ${o.counterpartyName} (${input.dueDate})`,
          time: 'Just now',
          immutable: false,
        },
      ],
    }));
    setShowReminderSheet(false);
    showToast(`${t.reminderSentLabel} — ${activeOrder.counterpartyName}`, 'success');
  };

  const toggleReminderDone = (id: string, orderId?: string) => {
    const targetOrderId =
      orderId || orders.find((o) => (o.reminders || []).some((r) => r.id === id))?.id || activeOrder.id;
    mutateOrderById(targetOrderId, (o) => ({
      ...o,
      reminders: (o.reminders || []).map((r) =>
        r.id === id
          ? {
              ...r,
              status: r.status === 'done' ? 'pending' : 'done',
              acknowledgedBy: isRecipientMode ? o.counterpartyName : o.buyerName,
            }
          : r
      ),
    }));
    showToast(t.markDone, 'success');
  };

  const sendReminderInApp = (reminder: OrderReminder) => {
    mutateOrderById(reminder.orderId, (o) => ({
      ...o,
      reminders: (o.reminders || []).map((r) =>
        r.id === reminder.id ? { ...r, sentInApp: true, sentBy: o.buyerName } : r
      ),
      history: [
        ...o.history,
        {
          id: 'h-' + Date.now(),
          version: o.version,
          title: `Reminder sent to ${o.counterpartyName} (${reminder.dueDate})`,
          time: 'Just now',
          immutable: false,
        },
      ],
    }));
    showToast(`${t.reminderSentLabel} — ${reminder.counterpartyName}`, 'success');
  };

  return (
    <ZordContext.Provider
      value={{
        screen,
        setScreen,
        activeTab,
        setActiveTab,
        language,
        setLanguage,
        darkMode,
        setDarkMode,
        t,
        counterparties,
        orders,
        activities,
        activeOrderId,
        setActiveOrderId,
        activeOrder,
        isRecipientMode,
        draftOrder,
        setDraftOrder,
        isExtracting,
        extractionStepIndex,
        genieAttachAnim,
        setGenieAttachAnim,
        editingField,
        setEditingField,
        copiedLink,
        recipientPhone,
        setRecipientPhone,
        otpSent,
        otpCode,
        setOtpCode,
        otpVerified,
        setOtpVerified,
        otpError,
        proposedQty,
        setProposedQty,
        proposalReason,
        setProposalReason,
        proposalSentBanner,
        counterQty,
        setCounterQty,
        showCounterBox,
        setShowCounterBox,
        trackingTab,
        setTrackingTab,
        showDeliverySheet,
        setShowDeliverySheet,
        deliveryInputQty,
        setDeliveryInputQty,
        deliveryInputNote,
        setDeliveryInputNote,
        showPaymentSheet,
        setShowPaymentSheet,
        paymentInputAmount,
        setPaymentInputAmount,
        showQuestionSheet,
        setShowQuestionSheet,
        questionText,
        setQuestionText,
        reminders,
        showReminderSheet,
        setShowReminderSheet,
        addReminder,
        toggleReminderDone,
        sendReminderInApp,
        toast,
        unreadNotifications,
        captureInputRef,
        galleryInputRef,
        fileInputRef,
        evidenceInputRef,
        showToast,
        goTab,
        startNewOrder,
        handleContinueToReview,
        handleLockVersion,
        handleCopyLink,
        launchRecipientView,
        handleSendOtp,
        handleVerifyOtp,
        handleRecipientAgree,
        handleSubmitProposal,
        handleAcceptProposal,
        handleRejectProposal,
        handleSendCounterProposal,
        openOrderTracking,
        handleAddDelivery,
        handleAddPayment,
        handleEvidenceUpload,
        handleSendQuestion,
        handleShareWhatsApp,
        handleShareEmail,
        openRelationship,
      }}
    >
      {children}
    </ZordContext.Provider>
  );
};

export const useZord = (): ZordContextValue => {
  const ctx = useContext(ZordContext);
  if (!ctx) {
    throw new Error('useZord must be used within a ZordProvider');
  }
  return ctx;
};
