import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Check,
  Clock,
  Play,
  RotateCcw,
  Truck,
} from 'lucide-react';
import {
  ContractView,
  DistributorStep,
  ObligationDemoState,
  REROUTE_OPTIONS,
} from './demoSeed';
import { DEMO_TRANSLATIONS, DemoLanguage } from './demoTranslations';
import {
  DemoCommand,
  applyDemoCommand,
  computeOrderTotal,
  computeReceiptBillable,
  formatRupees,
  loadObligationDemoState,
  resetObligationDemoState,
  saveObligationDemoState,
} from './obligationEngine';
import './obligation-demo.css';

interface ObligationDemoPageProps {
  onExit: () => void;
}

const LANG_STORAGE_KEY = 'zord_obligation_demo_v1_lang';

const VIEW_IDS: ContractView[] = [
  'distributor',
  'buyer_link',
  'driver_link',
  'site_count',
  'accounts_desk',
  'records_inspector',
];

export const ObligationDemoPage: React.FC<ObligationDemoPageProps> = ({ onExit }) => {
  const [state, setState] = useState<ObligationDemoState>(loadObligationDemoState);
  const [lang, setLang] = useState<DemoLanguage>(() => {
    if (typeof window === 'undefined') return 'en';
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    return saved === 'hi' || saved === 'mr' ? saved : 'en';
  });
  const [siteReceivedInput, setSiteReceivedInput] = useState<number>(state.siteReceivedBags);
  const [siteTornInput, setSiteTornInput] = useState<number>(state.siteTornBags);
  const [driverClaimInput, setDriverClaimInput] = useState<number>(state.driverClaimedBags);
  const [buyerCustomBags, setBuyerCustomBags] = useState<number>(state.proposedBags);
  const [lastReqId, setLastReqId] = useState<string>('req-demo-1');

  const t = DEMO_TRANSLATIONS[lang] || DEMO_TRANSLATIONS.en;

  useEffect(() => {
    saveObligationDemoState(state);
  }, [state]);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    }
  }, [lang]);

  const dispatch = (cmd: DemoCommand) => {
    if ('requestId' in cmd) {
      setLastReqId(cmd.requestId);
    }
    setState((prev) => applyDemoCommand(prev, cmd));
  };

  const nextReqId = (prefix: string) =>
    `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`;

  const handleReset = () => {
    const fresh = resetObligationDemoState();
    setState(fresh);
    setSiteReceivedInput(fresh.siteReceivedBags);
    setSiteTornInput(fresh.siteTornBags);
    setDriverClaimInput(fresh.driverClaimedBags);
    setBuyerCustomBags(fresh.proposedBags);
  };

  const activeTotal = computeOrderTotal(state.orderedBags, state.rate);
  const proposedTotal = computeOrderTotal(state.proposedBags, state.rate);
  const receiptPreview = computeReceiptBillable(
    siteReceivedInput,
    siteTornInput,
    state.rate,
    state.tornPolicy
  );

  const renderDistributorHeader = (left: React.ReactNode, right: React.ReactNode) => (
    <div className="obl-header-rule px-5 pt-3.5 pb-3 flex items-center justify-between gap-2">
      <div>{left}</div>
      <div>{right}</div>
    </div>
  );

  const renderDistributorBody = () => {
    switch (state.distributorStep) {
      case 'next':
        return (
          <div className="px-5 py-4 space-y-5">
            <h1 className="text-[28px] leading-[1.12] font-extrabold tracking-tight text-[#11152c]">
              {t.fourThingsNeedYou}
            </h1>

            {/* Going out */}
            <section className="space-y-2.5">
              <div className="obl-ink-rule pb-1">
                <h2 className="text-[13px] font-extrabold text-[#11152c]">{t.goingOut}</h2>
              </div>

              <button
                type="button"
                onClick={() => dispatch({ type: 'SET_STEP', step: 'check_214' })}
                className="obl-hero-card w-full text-left p-4 space-y-1 cursor-pointer"
              >
                <p className="text-[12px] font-semibold text-white/85">{t.newOrderVoice}</p>
                <p className="text-[16px] font-extrabold">
                  {state.buyerName}, {state.orderedBags} {t.bags}
                </p>
                <p className="text-[12px] font-bold underline underline-offset-2 pt-0.5">
                  {t.checkAndSend}
                </p>
              </button>

              <div className="obl-alert-card p-4 space-y-3">
                <div className="space-y-1">
                  <p className="text-[15px] font-extrabold text-[#11152c]">{t.maheshWants}</p>
                  <p className="text-[12px] font-bold text-[#a82417] leading-snug">
                    {t.maheshOwesText}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() =>
                      dispatch({
                        type: 'DECIDE_MAHESH',
                        decision: 'payment_first',
                        requestId: nextReqId('mahesh-pay'),
                        expectedVersion: state.version,
                      })
                    }
                    className={`py-2 px-3 text-[12px] ${
                      state.maheshDecision === 'payment_first'
                        ? 'obl-btn-primary'
                        : 'obl-btn-outline'
                    }`}
                  >
                    {t.paymentFirst}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      dispatch({
                        type: 'DECIDE_MAHESH',
                        decision: 'add_anyway',
                        requestId: nextReqId('mahesh-add'),
                        expectedVersion: state.version,
                      })
                    }
                    className={`py-2 px-3 text-[12px] ${
                      state.maheshDecision === 'add_anyway'
                        ? 'obl-btn-primary'
                        : 'obl-btn-outline'
                    }`}
                  >
                    {t.addAnyway}
                  </button>
                </div>
                <p className="text-[11px] text-[#565b73]">{t.yourChoice}</p>
              </div>
            </section>

            {/* Waiting */}
            <section className="space-y-2">
              <div className="obl-ink-rule pb-1">
                <h2 className="text-[13px] font-extrabold text-[#11152c]">{t.waiting}</h2>
              </div>
              <div className="flex items-center justify-between gap-3 py-1">
                <div>
                  <p className="text-[14px] font-extrabold text-[#11152c] obl-num">
                    {formatRupees(state.order207StuckAmount)} {t.stuckOnOrder207}
                  </p>
                  <p className="text-[12px] text-[#565b73]">{t.deshmukhCounted}</p>
                </div>
                <button
                  type="button"
                  onClick={() => dispatch({ type: 'SET_VIEW', view: 'site_count' })}
                  className="obl-btn-outline px-4 py-1.5 text-[12px] shrink-0"
                >
                  {t.settle}
                </button>
              </div>
            </section>

            {/* Money */}
            <section className="space-y-2">
              <div className="obl-ink-rule pb-1">
                <h2 className="text-[13px] font-extrabold text-[#11152c]">{t.moneyTitle}</h2>
              </div>
              <div className="flex items-center justify-between gap-3 py-1">
                <div>
                  <p className="text-[14px] font-extrabold text-[#11152c] obl-num">
                    {t.rameshLateOn} {formatRupees(state.rameshLateAmount)}
                  </p>
                  <p className="text-[12px] text-[#565b73]">
                    {state.rameshLateDays} {t.askBeforeSending}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => dispatch({ type: 'SET_STEP', step: 'money' })}
                  className="obl-btn-outline px-4 py-1.5 text-[12px] shrink-0"
                >
                  {t.call}
                </button>
              </div>
            </section>

            {/* Tomorrow Summary */}
            <div className="obl-lavender-box p-4 space-y-2.5">
              <div>
                <p className="text-[16px] font-extrabold text-[#11152c]">{t.tomorrowTitle}</p>
                <p className="text-[12px] text-[#565b73]">{t.tomorrowSub}</p>
              </div>
              <div className="space-y-1 text-[13px]">
                <div className="flex justify-between">
                  <span className="text-[#11152c]">{t.truck1Ramesh}</span>
                  <span className="font-extrabold obl-num">{state.orderedBags}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#11152c]">{t.truck2Joshi}</span>
                  <span className="font-extrabold obl-num">278</span>
                </div>
              </div>
              <p className="text-[12px] text-[#11152c]">
                <strong className="obl-num">₹1,400</strong> {t.savedSharingTruck}
              </p>
            </div>

            <div className="space-y-2">
              <button
                type="button"
                onClick={() =>
                  dispatch({
                    type: 'CONFIRM_TOMORROW',
                    requestId: nextReqId('confirm-tomorrow'),
                    expectedVersion: state.version,
                  })
                }
                className="obl-btn-dark w-full py-3 text-[14px]"
              >
                {state.tomorrowConfirmed ? t.tomorrowConfirmed : t.confirmTomorrow}
              </button>
              <button
                type="button"
                onClick={() =>
                  dispatch({
                    type: 'RAMESH_ASKS_400',
                    proposedBags: 400,
                    requestId: nextReqId('voice-400'),
                    expectedVersion: state.version,
                  })
                }
                className="obl-btn-outline w-full py-3 text-[14px]"
              >
                {t.speakOrderOrChange}
              </button>
            </div>
          </div>
        );

      case 'check_214':
        return (
          <div className="px-5 py-4 space-y-4">
            <h1 className="text-[26px] leading-[1.15] font-extrabold tracking-tight text-[#11152c]">
              {state.buyerName} {t.wantsBagsCorrect.replace('{bags}', String(state.orderedBags))}
            </h1>

            <div className="obl-lavender-box p-3 flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-[#232889] text-white flex items-center justify-center shrink-0">
                <Play className="w-3.5 h-3.5 fill-white ml-0.5" />
              </div>
              <p className="text-[13px] font-medium text-[#11152c]">{state.buyerVoiceQuote}</p>
            </div>

            <div className="divide-y divide-[#d8dae5] text-[13px]">
              <div className="py-2.5 flex justify-between">
                <span className="text-[#565b73]">{t.goods}</span>
                <span className="font-extrabold text-[#11152c]">
                  {state.orderedBags} {t.cementBags}
                </span>
              </div>
              <div className="py-2.5 flex justify-between">
                <span className="text-[#565b73]">{t.rate}</span>
                <span className="font-extrabold text-[#11152c] obl-num">
                  {formatRupees(state.rate)} {t.aBag}
                </span>
              </div>
              <div className="py-2.5 flex justify-between">
                <span className="text-[#565b73]">{t.payment}</span>
                <span className="font-extrabold text-[#11152c]">
                  {state.creditDays} {t.daysAfterDelivery}
                </span>
              </div>
              <div className="py-3 flex justify-between items-center border-b-2 border-[#11152c]">
                <span className="font-extrabold text-[14px]">{t.totalBeforeGst}</span>
                <span className="font-extrabold text-[18px] obl-num">
                  {formatRupees(activeTotal)}
                </span>
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-[13px] font-extrabold text-[#11152c]">{t.whatIfTorn}</p>
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() =>
                    dispatch({
                      type: 'SET_TORN_POLICY',
                      policy: 'cut_from_bill',
                      requestId: nextReqId('torn-cut'),
                      expectedVersion: state.version,
                    })
                  }
                  className={`py-2.5 px-3 text-[13px] ${
                    state.tornPolicy === 'cut_from_bill' ? 'obl-btn-primary' : 'obl-btn-outline'
                  }`}
                >
                  {t.cutFromBill}
                </button>
                <button
                  type="button"
                  onClick={() =>
                    dispatch({
                      type: 'SET_TORN_POLICY',
                      policy: 'send_new_bags',
                      requestId: nextReqId('torn-new'),
                      expectedVersion: state.version,
                    })
                  }
                  className={`py-2.5 px-3 text-[13px] ${
                    state.tornPolicy === 'send_new_bags' ? 'obl-btn-primary' : 'obl-btn-outline'
                  }`}
                >
                  {t.sendNewBags}
                </button>
              </div>
            </div>

            <div className="rounded-md border border-[#d8dae5] p-3.5 space-y-1">
              <p className="text-[13px] font-extrabold text-[#11152c]">
                {state.godownBags} {t.godownWord} + {state.patilBags} {state.patilName}
              </p>
              <p className="text-[12px] text-[#565b73]">
                {t.linkWord} {state.privateLinkId} · {t.purchaseWord} {state.patilPurchaseCode} @{' '}
                {formatRupees(state.patilRate)} ({formatRupees(state.patilTotal)}).{' '}
                {t.privateLinkDesc}
              </p>
            </div>

            <div className="obl-alert-card p-3.5 space-y-0.5">
              <p className="text-[13px] font-extrabold text-[#a82417]">
                {t.rameshAlreadyOwes} {formatRupees(state.rameshPriorOwed)}
              </p>
              <p className="text-[12px] text-[#565b73] obl-num">
                {formatRupees(state.rameshLateAmount)} · {state.rameshLateDays} {t.daysLate}
              </p>
            </div>

            <div className="space-y-2 pt-1">
              <button
                type="button"
                onClick={() =>
                  dispatch({
                    type: 'SEND_TO_RAMESH',
                    requestId: nextReqId('send-ramesh'),
                    expectedVersion: state.version,
                  })
                }
                className="obl-btn-primary w-full py-3 text-[14px]"
              >
                {t.sendToRamesh}
              </button>
              <button
                type="button"
                onClick={() => dispatch({ type: 'SET_VIEW', view: 'buyer_link' })}
                className="obl-btn-outline w-full py-3 text-[14px]"
              >
                {t.fixSomething}
              </button>
            </div>
          </div>
        );

      case 'today':
        return (
          <div className="px-5 py-4 space-y-4">
            <h1 className="text-[26px] leading-[1.15] font-extrabold tracking-tight text-[#11152c]">
              {t.todaysDispatches}
            </h1>

            <div className="obl-lavender-box p-3.5 space-y-1">
              <p className="text-[13px] font-extrabold text-[#11152c]">
                {t.orderWord} #{state.orderCode} · {state.buyerName}
              </p>
              <p className="text-[12px] text-[#565b73]">
                {t.terms}: <strong>{t.stateLabels[state.termsState] || state.termsState}</strong> ·{' '}
                {t.goodsLabel}:{' '}
                <strong>{t.stateLabels[state.goodsState] || state.goodsState}</strong> ·{' '}
                {t.moneyLabel}:{' '}
                <strong>{t.stateLabels[state.moneyState] || state.moneyState}</strong>
              </p>
            </div>

            <div className="rounded-md border border-[#d8dae5] p-4 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[14px] font-extrabold text-[#11152c]">
                  {state.driverName}
                </span>
                <span className="text-[12px] font-bold text-[#232889]">
                  {t.stateLabels[state.goodsState] || state.goodsState}
                </span>
              </div>
              <p className="text-[12px] text-[#565b73]">
                {state.orderedBags} {t.bags} · {formatRupees(activeTotal)} · {t.linkWord}{' '}
                {state.privateLinkId}
              </p>
              <div className="grid grid-cols-2 gap-2 pt-1">
                <button
                  type="button"
                  onClick={() =>
                    dispatch({
                      type: 'DISPATCH_TRUCK',
                      requestId: nextReqId('dispatch'),
                      expectedVersion: state.version,
                    })
                  }
                  className="obl-btn-outline py-2 text-[12px]"
                >
                  {t.markTruckLeft}
                </button>
                <button
                  type="button"
                  onClick={() =>
                    dispatch({
                      type: 'RAMESH_ASKS_400',
                      proposedBags: 400,
                      requestId: nextReqId('mid-transit-400'),
                      expectedVersion: state.version,
                    })
                  }
                  className="obl-btn-primary py-2 text-[12px]"
                >
                  {t.rameshAsks400}
                </button>
              </div>
            </div>

            <div className="obl-lavender-box p-3.5 flex items-center gap-3">
              <Truck className="w-4 h-4 text-[#232889] shrink-0" />
              <p className="text-[12px] text-[#11152c]">
                {t.voiceFromRamesh} <strong>{state.changeVoiceQuote}</strong>
              </p>
            </div>
          </div>
        );

      case 'change_options':
        return (
          <div className="px-5 py-4 space-y-4">
            <div className="space-y-1">
              <h1 className="text-[26px] leading-[1.15] font-extrabold tracking-tight text-[#11152c]">
                {t.rameshWantsInstead
                  .replace('{proposed}', String(state.proposedBags))
                  .replace('{ordered}', String(state.orderedBags))}
              </h1>
              <p className="text-[12px] text-[#565b73]">
                {t.looseBagsNote
                  .replace('{loose}', String(state.looseBags))
                  .replace('{code}', state.orderCode)
                  .replace('{ordered}', String(state.orderedBags))}
              </p>
            </div>

            <div className="obl-lavender-box p-3 flex items-center gap-2.5">
              <Play className="w-4 h-4 text-[#232889] shrink-0" />
              <p className="text-[12px] font-bold text-[#11152c]">{state.changeVoiceQuote}</p>
            </div>

            <div className="space-y-2.5">
              <p className="text-[12px] font-extrabold text-[#11152c] uppercase tracking-wider">
                {t.fourOptionsSorted}
              </p>

              {REROUTE_OPTIONS.map((opt, idx) => {
                const isBest = idx === 0;
                const localizedOpt = t.rerouteOptions[opt.id];
                const deltaText =
                  opt.moneyKeptDelta > 0
                    ? `+${formatRupees(opt.moneyKeptDelta)}`
                    : opt.moneyKeptDelta < 0
                    ? `-${formatRupees(Math.abs(opt.moneyKeptDelta))}`
                    : '₹0';
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() =>
                      dispatch({
                        type: 'CHOOSE_OPTION',
                        optionId: opt.id,
                        requestId: nextReqId(`opt-${opt.id}`),
                        expectedVersion: state.version,
                      })
                    }
                    className={`w-full text-left p-3.5 rounded-md border space-y-1 transition ${
                      isBest
                        ? 'bg-[#232889] text-white border-[#232889]'
                        : 'bg-white text-[#11152c] border-[#d8dae5] hover:border-[#232889]'
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-[14px] font-extrabold">{localizedOpt.title}</span>
                      <span
                        className={`text-[13px] font-extrabold obl-num shrink-0 ${
                          isBest
                            ? 'text-white'
                            : opt.moneyKeptDelta < 0
                            ? 'text-[#a82417]'
                            : 'text-[#11152c]'
                        }`}
                      >
                        {deltaText}
                      </span>
                    </div>
                    <p className={`text-[12px] ${isBest ? 'text-white/85' : 'text-[#565b73]'}`}>
                      {localizedOpt.subtitle}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        );

      case 'waiting_replies': {
        const chosen =
          REROUTE_OPTIONS.find((o) => o.id === state.selectedOptionId) || REROUTE_OPTIONS[0];
        return (
          <div className="px-5 py-4 space-y-4">
            <div className="space-y-1">
              <h1 className="text-[26px] leading-[1.15] font-extrabold tracking-tight text-[#11152c]">
                {state.approvals.suresh === 'approved' ? t.sureshSaidYes : t.waitingForReplies}
              </h1>
              <p className="text-[12px] text-[#565b73]">
                {t.rerouteOptions[chosen.id].title} · {t.deadline}: {state.deadlineLabel}
              </p>
            </div>

            <div className="obl-ink-rule" />

            <div className="divide-y divide-[#d8dae5]">
              {/* Ramesh */}
              <div className="py-3 flex items-start gap-3">
                <div className="w-7 h-7 rounded-full bg-[#232889] text-white flex items-center justify-center shrink-0 mt-0.5">
                  <Check className="w-4 h-4 stroke-[2.5]" />
                </div>
                <div className="flex-1">
                  <p className="text-[14px] font-extrabold text-[#11152c]">{state.buyerName}</p>
                  <p className="text-[12px] text-[#565b73] obl-num">
                    {t.askingFor}: {state.proposedBags} {t.bags}, {formatRupees(proposedTotal)}
                  </p>
                  <p className="text-[11px] text-[#565b73]">{t.youSaidYesAt}</p>
                </div>
              </div>

              {/* Suresh */}
              {chosen.requiresSuresh && (
                <div className="py-3 flex items-start justify-between gap-2">
                  <div className="flex items-start gap-3">
                    <div
                      className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                        state.approvals.suresh === 'approved'
                          ? 'bg-[#232889] text-white'
                          : 'border-2 border-[#a82417] text-[#a82417]'
                      }`}
                    >
                      {state.approvals.suresh === 'approved' ? (
                        <Check className="w-4 h-4 stroke-[2.5]" />
                      ) : (
                        <Clock className="w-3.5 h-3.5" />
                      )}
                    </div>
                    <div>
                      <p className="text-[14px] font-extrabold text-[#11152c]">{state.sureshName}</p>
                      <p className="text-[12px] text-[#565b73] obl-num">
                        {state.sureshBags} {t.bags} @ {formatRupees(state.sureshRate)},{' '}
                        {formatRupees(computeOrderTotal(state.sureshBags, state.sureshRate))}
                      </p>
                      <p
                        className={`text-[11px] font-bold ${
                          state.approvals.suresh === 'approved'
                            ? 'text-[#565b73]'
                            : 'text-[#a82417]'
                        }`}
                      >
                        {state.approvals.suresh === 'approved'
                          ? t.saidYesWhatsApp
                          : t.waitingForSuresh}
                      </p>
                    </div>
                  </div>
                  {state.approvals.suresh === 'pending' && (
                    <div className="flex flex-col gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() =>
                          dispatch({
                            type: 'PARTY_APPROVAL',
                            party: 'suresh',
                            decision: 'approved',
                            digest: state.proposalDigest,
                            requestId: nextReqId('suresh-yes'),
                            expectedVersion: state.version,
                          })
                        }
                        className="obl-btn-primary px-2.5 py-1 text-[11px]"
                      >
                        {t.sureshYesBtn}
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          dispatch({
                            type: 'PARTY_APPROVAL',
                            party: 'suresh',
                            decision: 'declined',
                            digest: state.proposalDigest,
                            requestId: nextReqId('suresh-no'),
                            expectedVersion: state.version,
                          })
                        }
                        className="obl-btn-crimson px-2.5 py-1 text-[11px]"
                      >
                        {t.decline}
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* Patil */}
              {chosen.requiresPatil && (
                <div className="py-3 flex items-start justify-between gap-2">
                  <div className="flex items-start gap-3">
                    <div
                      className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                        state.approvals.patil === 'approved'
                          ? 'bg-[#232889] text-white'
                          : 'border-2 border-[#a82417] text-[#a82417]'
                      }`}
                    >
                      {state.approvals.patil === 'approved' ? (
                        <Check className="w-4 h-4 stroke-[2.5]" />
                      ) : (
                        <Clock className="w-3.5 h-3.5" />
                      )}
                    </div>
                    <div>
                      <p className="text-[14px] font-extrabold text-[#11152c]">{state.patilName}</p>
                      <p className="text-[12px] text-[#565b73]">{t.return100Bags}</p>
                    </div>
                  </div>
                  {state.approvals.patil === 'pending' && (
                    <div className="flex flex-col gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() =>
                          dispatch({
                            type: 'PARTY_APPROVAL',
                            party: 'patil',
                            decision: 'approved',
                            digest: state.proposalDigest,
                            requestId: nextReqId('patil-yes'),
                            expectedVersion: state.version,
                          })
                        }
                        className="obl-btn-primary px-2.5 py-1 text-[11px]"
                      >
                        {t.patilYesBtn}
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          dispatch({
                            type: 'PARTY_APPROVAL',
                            party: 'patil',
                            decision: 'declined',
                            digest: state.proposalDigest,
                            requestId: nextReqId('patil-no'),
                            expectedVersion: state.version,
                          })
                        }
                        className="obl-btn-crimson px-2.5 py-1 text-[11px]"
                      >
                        {t.decline}
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* Driver */}
              {chosen.requiresDriver && (
                <div className="py-3 flex items-start justify-between gap-2">
                  <div className="flex items-start gap-3">
                    <div
                      className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                        state.approvals.santosh === 'approved'
                          ? 'bg-[#232889] text-white'
                          : 'border-2 border-[#a82417] text-[#a82417]'
                      }`}
                    >
                      {state.approvals.santosh === 'approved' ? (
                        <Check className="w-4 h-4 stroke-[2.5]" />
                      ) : (
                        <Clock className="w-3.5 h-3.5" />
                      )}
                    </div>
                    <div>
                      <p className="text-[14px] font-extrabold text-[#11152c]">{state.driverName}</p>
                      <p className="text-[12px] text-[#565b73] obl-num">
                        {t.oneExtraStop}, {formatRupees(chosen.freightCost)}
                      </p>
                      <p
                        className={`text-[11px] font-bold ${
                          state.approvals.santosh === 'approved'
                            ? 'text-[#565b73]'
                            : 'text-[#a82417]'
                        }`}
                      >
                        {state.approvals.santosh === 'approved' ? t.driverAccepted : t.notSeenYet}
                      </p>
                    </div>
                  </div>
                  {state.approvals.santosh === 'pending' && (
                    <div className="flex flex-col gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() =>
                          dispatch({
                            type: 'PARTY_APPROVAL',
                            party: 'santosh',
                            decision: 'approved',
                            digest: state.proposalDigest,
                            requestId: nextReqId('santosh-yes'),
                            expectedVersion: state.version,
                          })
                        }
                        className="obl-btn-primary px-2.5 py-1 text-[11px]"
                      >
                        {t.driverYesBtn}
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          dispatch({
                            type: 'PARTY_APPROVAL',
                            party: 'santosh',
                            decision: 'declined',
                            digest: state.proposalDigest,
                            requestId: nextReqId('santosh-no'),
                            expectedVersion: state.version,
                          })
                        }
                        className="obl-btn-crimson px-2.5 py-1 text-[11px]"
                      >
                        {t.decline}
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="obl-lavender-box p-3.5 space-y-1">
              <p className="text-[13px] font-extrabold text-[#11152c]">
                {state.changeLifecycle === 'old_terms_stand'
                  ? t.oldTermsStandTitle
                  : t.allOrNothingRule}
              </p>
              <p className="text-[12px] text-[#565b73]">{t.allOrNothingDesc}</p>
            </div>

            <div className="space-y-2">
              <button
                type="button"
                onClick={() =>
                  dispatch({
                    type: 'EXPIRE_DEADLINE',
                    requestId: nextReqId('expire'),
                    expectedVersion: state.version,
                  })
                }
                className="obl-btn-crimson w-full py-2.5 text-[12px]"
              >
                {t.simulateExpiry}
              </button>
              <button
                type="button"
                onClick={() => dispatch({ type: 'SET_STEP', step: 'change_options' })}
                className="obl-btn-outline w-full py-3 text-[13px]"
              >
                {t.chooseSomethingElse}
              </button>
            </div>
          </div>
        );
      }

      case 'everyone_agreed':
        return (
          <div className="px-5 py-4 space-y-4">
            <h1 className="text-[26px] leading-[1.15] font-extrabold tracking-tight text-[#11152c]">
              {t.everyoneAgreedTitle}
            </h1>

            <div className="obl-lavender-box p-4 space-y-1.5 text-[13px]">
              <div className="flex justify-between">
                <span>
                  {t.orderWord} #{state.orderCode} ({state.buyerName})
                </span>
                <strong className="obl-num">
                  {state.orderedBags} {t.bags} · {formatRupees(activeTotal)}
                </strong>
              </div>
              {state.selectedOptionId === 'sell_suresh' && (
                <div className="flex justify-between">
                  <span>{state.sureshName}</span>
                  <strong className="obl-num">
                    {state.sureshBags} {t.bags} · {formatRupees(state.sureshBags * state.sureshRate)}
                  </strong>
                </div>
              )}
              <div className="flex justify-between pt-1 border-t border-[#d8dae5]">
                <span>
                  {state.patilName} ({t.purchaseWord} {state.patilPurchaseCode})
                </span>
                <strong className="obl-num">{formatRupees(state.patilTotal)}</strong>
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-[13px] font-extrabold text-[#11152c]">{t.whyRameshChanged}</p>
              <div className="flex flex-wrap gap-2">
                {t.reasonTags.map((tag) => {
                  const active = state.reasonTags.includes(tag);
                  return (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => dispatch({ type: 'TOGGLE_REASON_TAG', tag })}
                      className={`px-3 py-1.5 text-[12px] ${
                        active ? 'obl-btn-primary' : 'obl-btn-outline'
                      }`}
                    >
                      {tag}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="obl-alert-card p-3.5 space-y-2">
              <p className="text-[13px] font-extrabold text-[#a82417]">{t.lateChangesCost}</p>
              <button
                type="button"
                onClick={() => dispatch({ type: 'SET_STEP', step: 'make_rule' })}
                className="obl-btn-primary w-full py-2.5 text-[13px]"
              >
                {t.makeItARule}
              </button>
            </div>
          </div>
        );

      case 'make_rule':
        return (
          <div className="px-5 py-4 space-y-4">
            <h1 className="text-[26px] leading-[1.15] font-extrabold tracking-tight text-[#11152c]">
              {t.makeItARule}
            </h1>
            <p className="text-[13px] text-[#a82417] font-bold">{t.lateChangesCost}</p>

            <div className="space-y-2.5">
              <button
                type="button"
                onClick={() =>
                  dispatch({
                    type: 'SAVE_RULE',
                    scope: 'only_ramesh',
                    requestId: nextReqId('rule-ramesh'),
                    expectedVersion: state.version,
                  })
                }
                className={`w-full text-left p-4 rounded-md border space-y-1 ${
                  state.savedRuleScope === 'only_ramesh'
                    ? 'bg-[#232889] text-white border-[#232889]'
                    : 'bg-white text-[#11152c] border-[#232889]'
                }`}
              >
                <p className="text-[14px] font-extrabold">{t.onlyRamesh}</p>
                <p
                  className={`text-[12px] ${
                    state.savedRuleScope === 'only_ramesh' ? 'text-white/85' : 'text-[#565b73]'
                  }`}
                >
                  {t.onlyRameshDesc}
                </p>
              </button>

              <button
                type="button"
                onClick={() =>
                  dispatch({
                    type: 'SAVE_RULE',
                    scope: 'all_buyers',
                    requestId: nextReqId('rule-all'),
                    expectedVersion: state.version,
                  })
                }
                className={`w-full text-left p-4 rounded-md border space-y-1 ${
                  state.savedRuleScope === 'all_buyers'
                    ? 'bg-[#232889] text-white border-[#232889]'
                    : 'bg-white text-[#11152c] border-[#232889]'
                }`}
              >
                <p className="text-[14px] font-extrabold">{t.allBuyers}</p>
                <p
                  className={`text-[12px] ${
                    state.savedRuleScope === 'all_buyers' ? 'text-white/85' : 'text-[#565b73]'
                  }`}
                >
                  {t.allBuyersDesc}
                </p>
              </button>
            </div>
          </div>
        );

      case 'money':
        return (
          <div className="px-5 py-4 space-y-4">
            <h1 className="text-[26px] leading-[1.15] font-extrabold tracking-tight text-[#11152c]">
              {t.moneyTitle}
            </h1>

            <div className="divide-y divide-[#d8dae5] text-[13px]">
              <div className="py-3 flex justify-between items-center">
                <div>
                  <p className="font-extrabold text-[#11152c]">
                    {state.buyerName} ({t.orderWord} #{state.orderCode})
                  </p>
                  <p className="text-[12px] text-[#565b73]">
                    {state.finalBillableBags} {t.billableBags} · {t.moneyLabel}:{' '}
                    {t.stateLabels[state.moneyState] || state.moneyState}
                  </p>
                </div>
                <span className="font-extrabold text-[#11152c] obl-num">
                  {formatRupees(state.finalBillableAmount)}
                </span>
              </div>

              <div className="py-3 flex justify-between items-center">
                <div>
                  <p className="font-extrabold text-[#11152c]">
                    {state.patilName} ({t.purchaseWord} {state.patilPurchaseCode})
                  </p>
                  <p className="text-[12px] text-[#565b73]">
                    {state.patilBags} {t.bags} @ {formatRupees(state.patilRate)}
                  </p>
                </div>
                <span className="font-extrabold text-[#11152c] obl-num">
                  {formatRupees(state.patilTotal)}
                </span>
              </div>

              <div className="py-3 flex justify-between items-center">
                <div>
                  <p className="font-extrabold text-[#a82417]">{t.priorOverdue}</p>
                  <p className="text-[12px] text-[#565b73]">
                    {state.rameshLateDays} {t.daysLate}
                  </p>
                </div>
                <span className="font-extrabold text-[#a82417] obl-num">
                  {formatRupees(state.rameshLateAmount)}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => dispatch({ type: 'SET_STEP', step: 'first_report' })}
              className="obl-btn-primary w-full py-3 text-[14px]"
            >
              {t.openFirstReport}
            </button>
          </div>
        );

      case 'first_report':
        return (
          <div className="px-5 py-4 space-y-4">
            <h1 className="text-[26px] leading-[1.15] font-extrabold tracking-tight text-[#11152c]">
              {t.firstReportTally}
            </h1>

            <div className="obl-lavender-box p-4 space-y-2 text-[13px]">
              <div className="flex justify-between">
                <span>
                  {t.saleOrder} #{state.orderCode}
                </span>
                <strong className="obl-num">{formatRupees(state.finalBillableAmount)}</strong>
              </div>
              <div className="flex justify-between">
                <span>
                  {t.purchaseOrder} ({state.patilName})
                </span>
                <strong className="obl-num">{formatRupees(state.patilTotal)}</strong>
              </div>
              {state.selectedOptionId === 'sell_suresh' &&
                state.changeLifecycle === 'new_terms_apply' && (
                  <div className="flex justify-between">
                    <span>
                      {t.saleOrder} · {state.sureshName}
                    </span>
                    <strong className="obl-num">
                      {formatRupees(state.sureshBags * state.sureshRate)}
                    </strong>
                  </div>
                )}
            </div>

            <button
              type="button"
              onClick={() =>
                dispatch({
                  type: 'SEND_TO_TALLY',
                  requestId: nextReqId('tally'),
                  expectedVersion: state.version,
                })
              }
              className="obl-btn-primary w-full py-3 text-[14px]"
            >
              {state.sentToTally ? t.sentToTallyDone : t.markSentToTally}
            </button>
          </div>
        );
    }
  };

  const renderContractView = () => {
    if (state.contractView === 'distributor') {
      const isHome = state.distributorStep === 'next';
      return (
        <>
          {isHome
            ? renderDistributorHeader(
                <span className="text-[13px] font-extrabold text-[#11152c]">
                  {t.businessName}
                </span>,
                <span className="text-[12px] text-[#565b73]">{t.timeStamp}</span>
              )
            : renderDistributorHeader(
                <button
                  type="button"
                  onClick={() => dispatch({ type: 'SET_STEP', step: 'next' })}
                  className="text-[13px] font-bold text-[#232889] underline underline-offset-2"
                >
                  {t.back}
                </button>,
                <span className="text-[15px] font-extrabold text-[#a82417]">
                  {t.orderNo} {state.orderCode}
                </span>
              )}

          <div className="flex-1 overflow-y-auto">{renderDistributorBody()}</div>

          {/* 3-Tab Bottom Bar (Next | Today | Money) */}
          <div className="grid grid-cols-3 border-t border-[#d8dae5] bg-white shrink-0">
            {(
              [
                { id: 'next', label: t.tabs.next },
                { id: 'today', label: t.tabs.today },
                { id: 'money', label: t.tabs.money },
              ] as { id: DistributorStep; label: string }[]
            ).map((tab) => {
              const active =
                state.distributorStep === tab.id ||
                (tab.id === 'money' && state.distributorStep === 'first_report');
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => dispatch({ type: 'SET_STEP', step: tab.id })}
                  className={`py-3 text-[13px] font-extrabold transition ${
                    active ? 'bg-[#e5e7f5] text-[#232889]' : 'bg-white text-[#11152c]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </>
      );
    }

    if (state.contractView === 'buyer_link') {
      return (
        <>
          {renderDistributorHeader(
            <span className="text-[13px] font-extrabold text-[#232889]">
              {t.buyerLinkTitle} · {state.buyerName}
            </span>,
            <span className="text-[15px] font-extrabold text-[#a82417]">
              {t.orderNo} {state.orderCode}
            </span>
          )}
          <div className="p-5 space-y-4 flex-1 overflow-y-auto">
            <h1 className="text-[24px] leading-tight font-extrabold text-[#11152c]">
              {t.businessName} · #{state.orderCode}
            </h1>

            <div className="divide-y divide-[#d8dae5] text-[13px]">
              <div className="py-2.5 flex justify-between">
                <span className="text-[#565b73]">{t.goods}</span>
                <span className="font-extrabold">
                  {state.orderedBags} {t.cementBags}
                </span>
              </div>
              <div className="py-2.5 flex justify-between">
                <span className="text-[#565b73]">{t.rate}</span>
                <span className="font-extrabold obl-num">
                  {formatRupees(state.rate)} {t.aBag}
                </span>
              </div>
              <div className="py-2.5 flex justify-between">
                <span className="text-[#565b73]">{t.payment}</span>
                <span className="font-extrabold">
                  {state.creditDays} {t.daysAfterDelivery}
                </span>
              </div>
              <div className="py-2.5 flex justify-between">
                <span className="text-[#565b73]">{t.tornBags}</span>
                <span className="font-extrabold">
                  {state.tornPolicy === 'cut_from_bill' ? t.cutFromBill : t.sendNewBags}
                </span>
              </div>
              <div className="py-3 flex justify-between border-b-2 border-[#11152c]">
                <span className="font-extrabold">{t.totalBeforeGst}</span>
                <span className="font-extrabold text-[18px] obl-num">{formatRupees(activeTotal)}</span>
              </div>
            </div>

            <div className="obl-lavender-box p-3.5 space-y-2">
              <label className="block text-[12px] font-extrabold text-[#11152c]">
                {t.proposeQtyChange}
              </label>
              <div className="flex gap-2">
                <input
                  type="number"
                  min={100}
                  max={500}
                  value={buyerCustomBags}
                  onChange={(e) => setBuyerCustomBags(Number(e.target.value))}
                  className="flex-1 px-3 py-2 rounded-md border border-[#d8dae5] bg-white text-sm font-bold obl-num"
                />
                <button
                  type="button"
                  onClick={() =>
                    dispatch({
                      type: 'RAMESH_ASKS_400',
                      proposedBags: buyerCustomBags,
                      requestId: nextReqId('buyer-propose'),
                      expectedVersion: state.version,
                    })
                  }
                  className="obl-btn-outline px-3 py-2 text-[12px]"
                >
                  {t.proposeChangeBtn}
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() =>
                  dispatch({
                    type: 'SEND_TO_RAMESH',
                    requestId: nextReqId('buyer-accept'),
                    expectedVersion: state.version,
                  })
                }
                className="obl-btn-primary py-3 text-[13px]"
              >
                {t.acceptOrder}
              </button>
              <button
                type="button"
                onClick={() =>
                  dispatch({
                    type: 'EXPIRE_DEADLINE',
                    requestId: nextReqId('buyer-decline'),
                    expectedVersion: state.version,
                  })
                }
                className="obl-btn-crimson py-3 text-[13px]"
              >
                {t.decline}
              </button>
            </div>
          </div>
        </>
      );
    }

    if (state.contractView === 'driver_link') {
      return (
        <>
          {renderDistributorHeader(
            <span className="text-[13px] font-extrabold text-[#232889]">
              {t.driverLinkTitle} · {state.driverName}
            </span>,
            <span className="text-[15px] font-extrabold text-[#a82417]">
              {t.orderNo} {state.orderCode}
            </span>
          )}
          <div className="p-5 space-y-4 flex-1 overflow-y-auto">
            <h1 className="text-[24px] leading-tight font-extrabold text-[#11152c]">
              {t.stopsAndCharge}
            </h1>
            <div className="divide-y divide-[#d8dae5] text-[13px]">
              <div className="py-2.5 flex justify-between">
                <span className="text-[#565b73]">{t.stop1}</span>
                <span className="font-extrabold">
                  {state.buyerName} ({state.proposedBags} {t.bags})
                </span>
              </div>
              <div className="py-2.5 flex justify-between">
                <span className="text-[#565b73]">{t.extraStop}</span>
                <span className="font-extrabold">
                  {state.sureshName} ({state.looseBags} {t.bags})
                </span>
              </div>
              <div className="py-2.5 flex justify-between">
                <span className="text-[#565b73]">{t.extraStopCharge}</span>
                <span className="font-extrabold obl-num">
                  {formatRupees(state.driverExtraStopCharge)}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5 pt-2">
              <button
                type="button"
                onClick={() =>
                  dispatch({
                    type: 'PARTY_APPROVAL',
                    party: 'santosh',
                    decision: 'approved',
                    digest: state.proposalDigest,
                    requestId: nextReqId('drv-yes'),
                    expectedVersion: state.version,
                  })
                }
                className="obl-btn-primary py-3 text-[13px]"
              >
                {t.acceptStop}
              </button>
              <button
                type="button"
                onClick={() =>
                  dispatch({
                    type: 'PARTY_APPROVAL',
                    party: 'santosh',
                    decision: 'declined',
                    digest: state.proposalDigest,
                    requestId: nextReqId('drv-no'),
                    expectedVersion: state.version,
                  })
                }
                className="obl-btn-crimson py-3 text-[13px]"
              >
                {t.declineStop}
              </button>
            </div>
          </div>
        </>
      );
    }

    if (state.contractView === 'site_count') {
      return (
        <>
          {renderDistributorHeader(
            <span className="text-[13px] font-extrabold text-[#232889]">{t.siteCountTitle}</span>,
            <span className="text-[15px] font-extrabold text-[#a82417]">
              {t.orderNo} {state.orderCode}
            </span>
          )}
          <div className="p-5 space-y-4 flex-1 overflow-y-auto">
            <h1 className="text-[24px] leading-tight font-extrabold text-[#11152c]">
              {t.countAt} {state.buyerName}
            </h1>

            <div className="space-y-3 text-[13px]">
              <div>
                <label className="block font-bold text-[#565b73] mb-1">{t.bagsReceived}</label>
                <input
                  type="number"
                  value={siteReceivedInput}
                  onChange={(e) => setSiteReceivedInput(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-md border border-[#d8dae5] font-bold obl-num"
                />
              </div>
              <div>
                <label className="block font-bold text-[#565b73] mb-1">{t.tornBags}</label>
                <input
                  type="number"
                  value={siteTornInput}
                  onChange={(e) => setSiteTornInput(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-md border border-[#d8dae5] font-bold obl-num"
                />
              </div>
              <div>
                <label className="block font-bold text-[#565b73] mb-1">{t.driverClaimedGood}</label>
                <input
                  type="number"
                  value={driverClaimInput}
                  onChange={(e) => setDriverClaimInput(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-md border border-[#d8dae5] font-bold obl-num"
                />
              </div>
            </div>

            <div className="obl-lavender-box p-3.5 space-y-1 text-[13px]">
              <p className="font-extrabold text-[#11152c] obl-num">
                {receiptPreview.billableBags} × {formatRupees(state.rate)} ={' '}
                {formatRupees(receiptPreview.billableAmount)}
              </p>
              <p className="text-[12px] text-[#565b73]">
                {state.patilName} {t.purchaseWord} {state.patilPurchaseCode}:{' '}
                <strong className="obl-num">{formatRupees(state.patilTotal)}</strong>
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() =>
                  dispatch({
                    type: 'RECORD_SITE_COUNT',
                    receivedBags: siteReceivedInput,
                    tornBags: siteTornInput,
                    driverClaimedBags: driverClaimInput,
                    requestId: nextReqId('site-count'),
                    expectedVersion: state.version,
                  })
                }
                className="obl-btn-primary py-3 text-[13px]"
              >
                {t.saveCount}
              </button>
              <button
                type="button"
                onClick={() =>
                  dispatch({
                    type: 'SETTLE_DISPUTE',
                    requestId: nextReqId('settle'),
                    expectedVersion: state.version,
                  })
                }
                className="obl-btn-outline py-3 text-[13px]"
              >
                {t.settleDispute}
              </button>
            </div>
          </div>
        </>
      );
    }

    if (state.contractView === 'accounts_desk') {
      return (
        <>
          {renderDistributorHeader(
            <span className="text-[13px] font-extrabold text-[#232889]">{t.accountsDeskTitle}</span>,
            <span className="text-[15px] font-extrabold text-[#a82417]">Tally</span>
          )}
          <div className="p-5 space-y-4 flex-1 overflow-y-auto">
            <h1 className="text-[24px] leading-tight font-extrabold text-[#11152c]">
              {t.confirmedEntries}
            </h1>
            <div className="divide-y divide-[#d8dae5] text-[13px]">
              <div className="py-2.5 flex justify-between">
                <span>
                  {t.saleOrder} #{state.orderCode}
                </span>
                <strong className="obl-num">{formatRupees(state.finalBillableAmount)}</strong>
              </div>
              <div className="py-2.5 flex justify-between">
                <span>
                  {t.purchaseOrder} ({state.patilName})
                </span>
                <strong className="obl-num">{formatRupees(state.patilTotal)}</strong>
              </div>
              <div className="py-2.5 flex justify-between">
                <span>{t.proofHash}</span>
                <span className="font-mono text-[11px] text-[#565b73]">
                  {state.records[state.records.length - 1]?.hash}
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={() =>
                dispatch({
                  type: 'SEND_TO_TALLY',
                  requestId: nextReqId('accounts-tally'),
                  expectedVersion: state.version,
                })
              }
              className="obl-btn-primary w-full py-3 text-[14px]"
            >
              {state.sentToTally ? t.sentToTallyDone : t.markSentToTally}
            </button>
          </div>
        </>
      );
    }

    return (
      <>
        {renderDistributorHeader(
          <span className="text-[13px] font-extrabold text-[#232889]">
            {t.recordsInspectorTitle}
          </span>,
          <span className="text-[12px] font-extrabold text-[#11152c]">v{state.version}</span>
        )}
        <div className="p-5 space-y-3 flex-1 overflow-y-auto">
          <div className="flex items-center justify-between gap-2">
            <h1 className="text-[20px] font-extrabold text-[#11152c]">{t.appendOnlyLog}</h1>
            <button
              type="button"
              onClick={() =>
                dispatch({
                  type: 'SEND_TO_TALLY',
                  requestId: lastReqId,
                  expectedVersion: state.version,
                })
              }
              className="obl-btn-outline px-2.5 py-1 text-[11px]"
            >
              {t.testDuplicateReq}
            </button>
          </div>

          <div className="space-y-2">
            {state.records
              .slice()
              .reverse()
              .map((rec) => (
                <div
                  key={rec.id}
                  className="rounded-md border border-[#d8dae5] p-2.5 text-[11px] space-y-1 bg-white"
                >
                  <div className="flex items-center justify-between font-extrabold">
                    <span className="text-[#232889]">{rec.kind}</span>
                    <span className="text-[#565b73] obl-num">
                      v{rec.version} · {rec.eventTime}
                    </span>
                  </div>
                  <p className="text-[#11152c] font-semibold">{rec.summary}</p>
                  <p className="text-[10px] text-[#565b73] font-mono">
                    {rec.hash} · req:{rec.requestId}
                  </p>
                </div>
              ))}
          </div>
        </div>
      </>
    );
  };

  return (
    <div className="zord-obl-demo min-h-screen flex flex-col items-center justify-start sm:py-4 sm:px-3">
      {/* Minimal Mobile Utility Bar (Exit, Language EN/HI/MR, View Switcher, Reset) */}
      <div className="w-full max-w-[390px] px-2 py-2 flex items-center justify-between gap-1.5">
        <button
          type="button"
          onClick={onExit}
          className="obl-btn-outline px-2 py-1 text-[11px] flex items-center gap-1 shrink-0"
        >
          <ArrowLeft className="w-3 h-3" />
          <span>{t.exitZord}</span>
        </button>

        <div className="flex items-center gap-1.5">
          {/* Language Switcher */}
          <div className="inline-flex rounded border border-[#d8dae5] bg-white p-0.5">
            {(
              [
                { id: 'en', label: 'EN' },
                { id: 'hi', label: 'हिं' },
                { id: 'mr', label: 'म' },
              ] as { id: DemoLanguage; label: string }[]
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setLang(opt.id)}
                className={`px-1.5 py-0.5 text-[10px] font-bold rounded-xs ${
                  lang === opt.id ? 'bg-[#232889] text-white' : 'text-[#565b73]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {/* Compact View Switcher (Distributor default) */}
          <select
            aria-label={t.viewLabel}
            value={state.contractView}
            onChange={(e) => dispatch({ type: 'SET_VIEW', view: e.target.value as ContractView })}
            className="text-[11px] font-bold px-1.5 py-1 rounded border border-[#232889] bg-white text-[#232889] focus:outline-none"
          >
            {VIEW_IDS.map((vid) => (
              <option key={vid} value={vid}>
                {t.views[vid]}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={handleReset}
            title={t.reset}
            aria-label={t.reset}
            className="obl-btn-crimson p-1.5 shrink-0"
          >
            <RotateCcw className="w-3 h-3" />
          </button>
        </div>
      </div>

      {/* Centered Single-Column Mobile Card Frame */}
      <div className="obl-frame w-full max-w-[390px] min-h-[calc(100vh-44px)] sm:min-h-[780px] flex flex-col overflow-hidden">
        {renderContractView()}
      </div>
    </div>
  );
};
