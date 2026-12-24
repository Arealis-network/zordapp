export type TermsState = 'Draft' | 'offered' | 'agreed' | 'change waiting';
export type GoodsState = 'Not sent' | 'on the way' | 'part received' | 'received' | 'disputed';
export type MoneyState = 'Not due' | 'due' | 'part paid' | 'paid' | 'disputed';

export type TornPolicy = 'cut_from_bill' | 'send_new_bags';
export type RuleScope = 'only_ramesh' | 'all_buyers';
export type ChangeLifecycle =
  | 'none'
  | 'change_confirmed'
  | 'options_shown'
  | 'waiting_for_yes'
  | 'new_terms_apply'
  | 'old_terms_stand';

export type ApprovalStatus = 'pending' | 'approved' | 'declined' | 'expired';

export type DistributorStep =
  | 'next'
  | 'check_214'
  | 'today'
  | 'change_options'
  | 'waiting_replies'
  | 'everyone_agreed'
  | 'make_rule'
  | 'money'
  | 'first_report';

export type ContractView =
  | 'distributor'
  | 'buyer_link'
  | 'driver_link'
  | 'site_count'
  | 'accounts_desk'
  | 'records_inspector';

export interface RerouteOption {
  id: 'sell_suresh' | 'return_godown' | 'return_patil' | 'hold_buyer';
  title: string;
  subtitle: string;
  moneyKeptDelta: number;
  freightCost: number;
  requiresBuyer: boolean;
  requiresSuresh: boolean;
  requiresPatil: boolean;
  requiresDriver: boolean;
  feasible: boolean;
}

export interface ObligationRecord {
  id: string;
  kind:
    | 'Observation'
    | 'Delivery'
    | 'Case'
    | 'Proposal'
    | 'Link'
    | 'Movement'
    | 'Obligation'
    | 'Option set'
    | 'Decision';
  summary: string;
  eventTime: string;
  recordedTime: string;
  hash: string;
  requestId: string;
  version: number;
}

export interface ObligationDemoState {
  version: number;
  processedRequestIds: string[];
  distributorStep: DistributorStep;
  contractView: ContractView;
  lastCommandNotice: string;

  // Case 214 (Ramesh Constructions)
  orderCode: string;
  buyerName: string;
  product: string;
  rate: number;
  creditDays: number;
  orderedBags: number;
  proposedBags: number;
  looseBags: number;
  tornPolicy: TornPolicy;
  buyerVoiceQuote: string;
  changeVoiceQuote: string;

  // Independent 3-axis states
  termsState: TermsState;
  goodsState: GoodsState;
  moneyState: MoneyState;

  // Private Link L-31 (distributor-only)
  privateLinkId: string;
  godownBags: number;
  patilPurchaseCode: string;
  patilName: string;
  patilBags: number;
  patilRate: number;
  patilTotal: number; // Must stay ₹1,05,000 unless Patil accepts return

  // Buyer receivables context
  rameshPriorOwed: number;
  rameshLateAmount: number;
  rameshLateDays: number;

  // All-or-nothing change lifecycle
  changeLifecycle: ChangeLifecycle;
  selectedOptionId: RerouteOption['id'] | null;
  proposalDigest: string;
  deadlineLabel: string;
  approvals: {
    suresh: ApprovalStatus;
    santosh: ApprovalStatus;
    patil: ApprovalStatus;
    ramesh: ApprovalStatus;
  };
  sureshName: string;
  sureshBags: number;
  sureshRate: number;
  driverName: string;
  driverExtraStopCharge: number;

  // Receipt & torn bags
  siteReceivedBags: number;
  siteTornBags: number;
  driverClaimedBags: number;
  finalBillableBags: number;
  finalBillableAmount: number;

  // Reason tags & rule engine
  reasonTags: string[];
  savedRuleScope: RuleScope | null;
  pastLateChangeCount: number;
  pastLateChangeCost: number;

  // Accounts / Tally
  sentToTally: boolean;

  // Context items on Next / Today / Money
  order207StuckAmount: number;
  maheshOwed: number;
  maheshLateDays: number;
  maheshDecision: 'pending' | 'payment_first' | 'add_anyway';
  tomorrowConfirmed: boolean;

  // Append-only records
  records: ObligationRecord[];
}

export const REROUTE_OPTIONS: RerouteOption[] = [
  {
    id: 'sell_suresh',
    title: 'Sell 100 bags to Suresh Buildcon',
    subtitle: '100 bags @ ₹380 = ₹38,000 · ₹800 extra stop · +₹2,200 kept after ₹35,000 cost & freight',
    moneyKeptDelta: 2200,
    freightCost: 800,
    requiresBuyer: false,
    requiresSuresh: true,
    requiresPatil: false,
    requiresDriver: true,
    feasible: true,
  },
  {
    id: 'return_godown',
    title: 'Bring 100 bags back to godown',
    subtitle: 'Unloaded back to your stock · -₹1,200 return freight',
    moneyKeptDelta: -1200,
    freightCost: 1200,
    requiresBuyer: false,
    requiresSuresh: false,
    requiresPatil: false,
    requiresDriver: true,
    feasible: true,
  },
  {
    id: 'return_patil',
    title: 'Return 100 bags to Patil Traders',
    subtitle: 'Needs Patil Traders + Santosh Transport yes · -₹2,500 freight',
    moneyKeptDelta: -2500,
    freightCost: 2500,
    requiresBuyer: false,
    requiresSuresh: false,
    requiresPatil: true,
    requiresDriver: true,
    feasible: true,
  },
  {
    id: 'hold_buyer',
    title: 'Hold Ramesh to 500 bags',
    subtitle: 'Old terms stand · ₹0 extra freight',
    moneyKeptDelta: 0,
    freightCost: 0,
    requiresBuyer: false,
    requiresSuresh: false,
    requiresPatil: false,
    requiresDriver: false,
    feasible: true,
  },
];

export const createInitialDemoState = (): ObligationDemoState => ({
  version: 1,
  processedRequestIds: ['seed-init-v1'],
  distributorStep: 'next',
  contractView: 'distributor',
  lastCommandNotice: 'Demo loaded at Mon, 6:45 pm · Order 214 ready to check.',

  orderCode: '214',
  buyerName: 'Ramesh Constructions',
  product: 'Cement',
  rate: 380,
  creditDays: 15,
  orderedBags: 500,
  proposedBags: 400,
  looseBags: 100,
  tornPolicy: 'cut_from_bill',
  buyerVoiceQuote: '“रमेशाला ५०० बॅग, ३८० रेट, पंधरा दिवस उधार.”',
  changeVoiceQuote: '“भाऊ, ४०० बॅगच पाठवा.”',

  termsState: 'offered',
  goodsState: 'Not sent',
  moneyState: 'Not due',

  privateLinkId: 'L-31',
  godownBags: 200,
  patilPurchaseCode: '88',
  patilName: 'Patil Traders',
  patilBags: 300,
  patilRate: 350,
  patilTotal: 105000,

  rameshPriorOwed: 62000,
  rameshLateAmount: 20000,
  rameshLateDays: 9,

  changeLifecycle: 'none',
  selectedOptionId: null,
  proposalDigest: 'digest-214-v1-500bags',
  deadlineLabel: 'Today, 4:00 pm',
  approvals: {
    suresh: 'pending',
    santosh: 'pending',
    patil: 'pending',
    ramesh: 'approved',
  },
  sureshName: 'Suresh Buildcon',
  sureshBags: 100,
  sureshRate: 380,
  driverName: 'Santosh Transport',
  driverExtraStopCharge: 800,

  siteReceivedBags: 400,
  siteTornBags: 5,
  driverClaimedBags: 400,
  finalBillableBags: 500,
  finalBillableAmount: 190000,

  reasonTags: ['Site space full'],
  savedRuleScope: null,
  pastLateChangeCount: 3,
  pastLateChangeCost: 4500,

  sentToTally: false,

  order207StuckAmount: 1900,
  maheshOwed: 96000,
  maheshLateDays: 12,
  maheshDecision: 'pending',
  tomorrowConfirmed: false,

  records: [
    {
      id: 'obs-1',
      kind: 'Observation',
      summary: 'Voice note received: 500 bags @ ₹380, 15 days credit (Ramesh)',
      eventTime: 'Mon 6:40 pm',
      recordedTime: 'Mon 6:40 pm',
      hash: 'sha256:9f2a…14c0',
      requestId: 'seed-obs-1',
      version: 1,
    },
    {
      id: 'case-214',
      kind: 'Case',
      summary: 'Order 214 opened · Ramesh Constructions · ₹1,90,000 pre-GST',
      eventTime: 'Mon 6:41 pm',
      recordedTime: 'Mon 6:41 pm',
      hash: 'sha256:4b8e…77d2',
      requestId: 'seed-case-1',
      version: 1,
    },
    {
      id: 'link-l31',
      kind: 'Link',
      summary: 'Private Link L-31: 200 godown + 300 Patil (Purchase 88 @ ₹350 = ₹1,05,000)',
      eventTime: 'Mon 6:42 pm',
      recordedTime: 'Mon 6:42 pm',
      hash: 'sha256:7c1d…90a3',
      requestId: 'seed-link-1',
      version: 1,
    },
    {
      id: 'prop-214',
      kind: 'Proposal',
      summary: 'Order 214 offered: 500 bags @ ₹380, 15 days credit',
      eventTime: 'Mon 6:43 pm',
      recordedTime: 'Mon 6:43 pm',
      hash: 'sha256:2e9f…55b1',
      requestId: 'seed-prop-1',
      version: 1,
    },
    {
      id: 'obl-214',
      kind: 'Obligation',
      summary: 'Terms: offered | Goods: Not sent | Money: Not due',
      eventTime: 'Mon 6:43 pm',
      recordedTime: 'Mon 6:43 pm',
      hash: 'sha256:8a4c…31e8',
      requestId: 'seed-obl-1',
      version: 1,
    },
  ],
});
