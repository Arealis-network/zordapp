export type Language = 'en' | 'hi' | 'mr';

export type TabId = 'home' | 'orders' | 'people' | 'activity' | 'profile';

export type ScreenId =
  | TabId
  | 'create'
  | 'review'
  | 'share'
  | 'recipient_otp'
  | 'recipient_order'
  | 'recipient_confirm'
  | 'recipient_propose'
  | 'tracking'
  | 'relationship';

export type TrackingTabId = 'overview' | 'deliveries' | 'history';

export type OrderStatus =
  | 'locked_pending_recipient'
  | 'mutually_accepted'
  | 'in_delivery'
  | 'change_proposed'
  | 'completed';

export type ToastTone = 'dark' | 'success' | 'indigo';

export type ReminderType = 'payment_receive' | 'payment_pay' | 'supplier_delivery';

export interface OrderReminder {
  id: string;
  orderId: string;
  orderCode: string;
  counterpartyName: string;
  type: ReminderType;
  amount?: number;
  remainingQty?: number;
  unit?: string;
  dueDate: string;
  note: string;
  status: 'pending' | 'done';
  createdAt: string;
  sentBy?: string;
  sentInApp?: boolean;
  acknowledgedBy?: string;
}

export interface CompletedOrderSummary {
  id: string;
  code: string;
  product: string;
  quantity: number;
  total: number;
  date: string;
}

export interface Counterparty {
  id: string;
  name: string;
  contactPerson: string;
  phone: string;
  city: string;
  since: string;
  defaultPaymentTerms: string;
  standardRateNote: string;
  completedOrders: CompletedOrderSummary[];
}

export interface Proposal {
  id: string;
  proposedBy: string;
  field: 'quantity';
  oldValue: number;
  newValue: number;
  newTotal: number;
  reason: string;
  status: 'pending' | 'countered';
}

export interface DeliveryEntry {
  id: string;
  qty: number;
  date: string;
  note: string;
  verified: boolean;
}

export interface PaymentEntry {
  id: string;
  amount: number;
  date: string;
  method: string;
}

export interface EvidenceEntry {
  id: string;
  name: string;
  type: string;
  uploadedBy: string;
  time: string;
}

export interface HistoryEntry {
  id: string;
  version: number;
  title: string;
  time: string;
  immutable: boolean;
}

export interface QuestionEntry {
  id: string;
  text: string;
  by: string;
  time: string;
}

export interface Order {
  id: string;
  code: string;
  buyerName: string;
  counterpartyId: string;
  counterpartyName: string;
  product: string;
  quantity: number;
  unit: string;
  rate: number;
  total: number;
  deliveryDate: string;
  paymentTerms: string;
  version: number;
  lockedVersion: number;
  mutuallyAccepted: boolean;
  status: OrderStatus;
  statusLabel: string;
  nextActionText: string;
  deliveredQty: number;
  paidAmount: number;
  pendingProposal: Proposal | null;
  shareLink: string;
  deliveries: DeliveryEntry[];
  payments: PaymentEntry[];
  evidence: EvidenceEntry[];
  history: HistoryEntry[];
  questions: QuestionEntry[];
  reminders?: OrderReminder[];
}

export interface DraftOrder {
  counterpartyId: string;
  counterpartyName: string;
  product: string;
  quantity: number;
  unit: string;
  rate: number;
  deliveryDate: string;
  paymentTerms: string;
  sourceType: 'text' | 'photo' | 'whatsapp';
  sourcePreviewTitle: string;
  rawText: string;
}

export interface Activity {
  id: string;
  orderId?: string;
  title: string;
  subtitle: string;
  time: string;
  type: 'change' | 'delivery' | 'lock' | 'accept';
}

export interface ToastState {
  id: number;
  message: string;
  tone: ToastTone;
}

export interface TranslationDictionary {
  goodMorning: string;
  createNewOrder: string;
  recipientView: string;
  waitingForResponse: string;
  yourActiveOrders: string;
  seeAll: string;
  due: string;
  open: string;
  recentActivity: string;
  viewLog: string;
  step1of3: string;
  whatAreWeWorkingOn: string;
  createSubtitle: string;
  counterparty: string;
  attached: string;
  replaceFile: string;
  remove: string;
  uploadAnything: string;
  uploadHint: string;
  capture: string;
  gallery: string;
  file: string;
  quickOrderNoteLabel: string;
  quickOrderPlaceholder: string;
  continueBtn: string;
  step2of3: string;
  orderWith: string;
  doesEverythingLookRight: string;
  tapRowToTweak: string;
  product: string;
  quantity: string;
  rate: string;
  perBag: string;
  delivery: string;
  paymentTerms: string;
  totalOrderValue: string;
  lockVersionBtn: string;
  makeChangesBtn: string;
  versionLockedBadge: string;
  readyToShareTitle: string;
  readyToShareSubtitle: string;
  totalValue: string;
  protectedLink: string;
  otpVerification: string;
  copySecureLink: string;
  shareWhatsApp: string;
  shareEmail: string;
  simulateRecipient: string;
  exitGuestView: string;
  sharedRecord: string;
  sharedOrderHeading: string;
  verifyNoSignup: string;
  mobileNumber: string;
  getOtp: string;
  enter6DigitOtp: string;
  autoFillOtp: string;
  verifyAndOpen: string;
  switchToBuyerView: string;
  verifiedAs: string;
  orderFrom: string;
  price: string;
  deliveryTerms: string;
  payment: string;
  totalAmount: string;
  confirmOrder: string;
  proposeChange: string;
  uploadEvidence: string;
  askQuestion: string;
  currentOrderPosition: string;
  totalQty: string;
  delivered: string;
  remaining: string;
  fulfilled: string;
  outstandingAmount: string;
  logDelivery: string;
  recordPayment: string;
  orderDetails: string;
  deliveryUpdates: string;
  paymentStatus: string;
  paid: string;
  evidenceAndAttachments: string;
  add: string;
  agreementHistory: string;
  sharedHistory: string;
  workingTogetherSince: string;
  pendingDelivery: string;
  createAnotherOrder: string;
  previousAcceptedTerms: string;
  standardRate: string;
  previousCompletedOrders: string;
  ordersTab: string;
  peopleTab: string;
  activityTab: string;
  profileTab: string;
  homeTab: string;
  newOrder: string;
  peopleSubtitle: string;
  activitySubtitle: string;
  verifiedBusiness: string;
  phone: string;
  defaultPaymentTerms: string;
  appearanceAndLanguage: string;
  languageLabel: string;
  themeLabel: string;
  lightMode: string;
  darkMode: string;
  quickJumpTools: string;
  openAbcHistory: string;
  openRecipientFlow: string;
  waitingForOtherParty: string;
  confirmAndLockBtn: string;
  lockConfirmTitle: string;
  lockConfirmDesc: string;
  cancel: string;
  noAccountNeeded: string;
  whyOtpDesc: string;
  previouslyAgreed: string;
  newlyProposed: string;
  mutuallyAcceptedTitle: string;
  mutuallyAcceptedDesc: string;
  done: string;
  back: string;
  demoTab: string;
  copied: string;
  requiredOnOpen: string;
  detailsAndProofTab: string;
  deliveriesAndPayTab: string;
  historyTab: string;
  noEvidenceYet: string;
  noDeliveriesYet: string;
  acceptChange: string;
  counter: string;
  reject: string;
  decline: string;
  accept: string;
  sendCounter: string;
  counterQuantity: string;
  changeProposedBy: string;
  awaitingCounterparty: string;
  pending: string;
  newTotal: string;
  noteOrChallanRef: string;
  saveDeliveryUpdate: string;
  amountRupees: string;
  recordPaymentBtn: string;
  sendQuestionBtn: string;
  questionPlaceholder: string;
  buyerLabel: string;
  recipientLabel: string;
  confirmSummaryHint: string;
  confirmImmutableHint: string;
  yesIAgree: string;
  suggestChangeInstead: string;
  suggestAnUpdate: string;
  proposeHint: string;
  proposedQuantity: string;
  updatedTotalAt: string;
  reasonOptional: string;
  reasonPlaceholder: string;
  sendChangeProposal: string;
  proposalSent: string;
  skipOtpJump: string;
  counterOfferFrom: string;
  actionNeeded: string;
  changeRequestWith: string;
  waitingForReply: string;
  statusAwaitingConfirmation: string;
  statusConfirmed: string;
  statusInDelivery: string;
  statusChangeProposed: string;
  statusCompleted: string;
  deliveredCountLabel: string;
  remindersTitle: string;
  setReminder: string;
  remindOnWhatsApp: string;
  markDone: string;
  reminderTypeLabel: string;
  reminderTypeReceive: string;
  reminderTypePay: string;
  reminderTypeDelivery: string;
  dueWhenLabel: string;
  dueToday: string;
  dueTomorrow: string;
  dueIn3Days: string;
  dueNextWeek: string;
  saveReminder: string;
  reminderNoteOptional: string;
  reminderNotePlaceholder: string;
  noRemindersYet: string;
  toReceive: string;
  toPay: string;
  supplierDelivery: string;
  sendReminderInApp: string;
  reminderSentLabel: string;
  gotItBtn: string;
  reminderFrom: string;
}
