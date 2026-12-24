import {
  ApprovalStatus,
  ContractView,
  DistributorStep,
  ObligationDemoState,
  ObligationRecord,
  REROUTE_OPTIONS,
  RerouteOption,
  RuleScope,
  TornPolicy,
  createInitialDemoState,
} from './demoSeed';

export const STORAGE_KEY = 'zord_obligation_demo_v1_state';

export const formatRupees = (amount: number): string =>
  '₹' + Math.round(amount).toLocaleString('en-IN');

export const computeOrderTotal = (bags: number, rate: number): number =>
  Math.max(0, Math.round(bags * rate));

export const computeReceiptBillable = (
  receivedBags: number,
  tornBags: number,
  rate: number,
  policy: TornPolicy
): { billableBags: number; billableAmount: number; deductionAmount: number } => {
  const safeReceived = Math.max(0, receivedBags);
  const safeTorn = Math.max(0, Math.min(safeReceived, tornBags));
  const goodBags = safeReceived - safeTorn;
  const billableBags = policy === 'cut_from_bill' ? goodBags : safeReceived;
  const billableAmount = computeOrderTotal(billableBags, rate);
  const deductionAmount = computeOrderTotal(safeTorn, rate);
  return { billableBags, billableAmount, deductionAmount };
};

export const loadObligationDemoState = (): ObligationDemoState => {
  if (typeof window === 'undefined') return createInitialDemoState();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialDemoState();
    const parsed = JSON.parse(raw) as Partial<ObligationDemoState>;
    if (!parsed || typeof parsed.version !== 'number' || !Array.isArray(parsed.records)) {
      return createInitialDemoState();
    }
    return { ...createInitialDemoState(), ...parsed };
  } catch {
    return createInitialDemoState();
  }
};

export const saveObligationDemoState = (state: ObligationDemoState): void => {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors
  }
};

export const resetObligationDemoState = (): ObligationDemoState => {
  const fresh = createInitialDemoState();
  saveObligationDemoState(fresh);
  return fresh;
};

const makeRecord = (
  kind: ObligationRecord['kind'],
  summary: string,
  requestId: string,
  version: number
): ObligationRecord => {
  const now = new Date();
  const timeStr = now.toLocaleTimeString('en-IN', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });
  const pseudoHash =
    'sha256:' +
    Math.abs(
      (summary + requestId + version)
        .split('')
        .reduce((acc, ch) => (acc * 31 + ch.charCodeAt(0)) | 0, 7)
    )
      .toString(16)
      .padStart(8, '0')
      .slice(0, 8);

  return {
    id: `${kind.toLowerCase().replace(/\s+/g, '-')}-${Date.now()}-${Math.random()
      .toString(36)
      .slice(2, 5)}`,
    kind,
    summary,
    eventTime: timeStr,
    recordedTime: timeStr,
    hash: pseudoHash,
    requestId,
    version,
  };
};

export type DemoCommand =
  | { type: 'SET_STEP'; step: DistributorStep }
  | { type: 'SET_VIEW'; view: ContractView }
  | { type: 'SET_TORN_POLICY'; policy: TornPolicy; requestId: string; expectedVersion: number }
  | { type: 'SEND_TO_RAMESH'; requestId: string; expectedVersion: number }
  | { type: 'CONFIRM_TOMORROW'; requestId: string; expectedVersion: number }
  | { type: 'DECIDE_MAHESH'; decision: 'payment_first' | 'add_anyway'; requestId: string; expectedVersion: number }
  | { type: 'DISPATCH_TRUCK'; requestId: string; expectedVersion: number }
  | { type: 'RAMESH_ASKS_400'; proposedBags?: number; requestId: string; expectedVersion: number }
  | { type: 'CHOOSE_OPTION'; optionId: RerouteOption['id']; requestId: string; expectedVersion: number }
  | {
      type: 'PARTY_APPROVAL';
      party: 'suresh' | 'santosh' | 'patil' | 'ramesh';
      decision: ApprovalStatus;
      digest: string;
      requestId: string;
      expectedVersion: number;
    }
  | { type: 'EXPIRE_DEADLINE'; requestId: string; expectedVersion: number }
  | { type: 'TOGGLE_REASON_TAG'; tag: string }
  | { type: 'SAVE_RULE'; scope: RuleScope; requestId: string; expectedVersion: number }
  | {
      type: 'RECORD_SITE_COUNT';
      receivedBags: number;
      tornBags: number;
      driverClaimedBags: number;
      requestId: string;
      expectedVersion: number;
    }
  | { type: 'SETTLE_DISPUTE'; requestId: string; expectedVersion: number }
  | { type: 'SEND_TO_TALLY'; requestId: string; expectedVersion: number };

const hasVersionGuard = (
  cmd: DemoCommand
): cmd is Extract<DemoCommand, { requestId: string; expectedVersion: number }> =>
  'requestId' in cmd && 'expectedVersion' in cmd;

const requiredApproversForOption = (
  optionId: RerouteOption['id'] | null
): ('suresh' | 'santosh' | 'patil')[] => {
  if (optionId === 'sell_suresh') return ['suresh', 'santosh'];
  if (optionId === 'return_godown') return ['santosh'];
  if (optionId === 'return_patil') return ['patil', 'santosh'];
  return [];
};

export const applyDemoCommand = (
  state: ObligationDemoState,
  cmd: DemoCommand
): ObligationDemoState => {
  if (cmd.type === 'SET_STEP') {
    return { ...state, distributorStep: cmd.step };
  }
  if (cmd.type === 'SET_VIEW') {
    return { ...state, contractView: cmd.view };
  }
  if (cmd.type === 'TOGGLE_REASON_TAG') {
    const exists = state.reasonTags.includes(cmd.tag);
    return {
      ...state,
      reasonTags: exists
        ? state.reasonTags.filter((t) => t !== cmd.tag)
        : [...state.reasonTags, cmd.tag],
    };
  }

  // Idempotency & version check for state-mutating commands
  if (hasVersionGuard(cmd)) {
    if (state.processedRequestIds.includes(cmd.requestId)) {
      return {
        ...state,
        lastCommandNotice: `Ignored duplicate command (${cmd.requestId}).`,
      };
    }
    if (cmd.expectedVersion !== state.version) {
      return {
        ...state,
        lastCommandNotice: `Ignored stale version v${cmd.expectedVersion} (current v${state.version}).`,
      };
    }
  }

  const nextVersion = state.version + 1;
  const reqId = hasVersionGuard(cmd) ? cmd.requestId : `cmd-${Date.now()}`;
  const processed = [...state.processedRequestIds, reqId];

  switch (cmd.type) {
    case 'SET_TORN_POLICY': {
      const receipt = computeReceiptBillable(
        state.siteReceivedBags,
        state.siteTornBags,
        state.rate,
        cmd.policy
      );
      return {
        ...state,
        version: nextVersion,
        processedRequestIds: processed,
        tornPolicy: cmd.policy,
        finalBillableBags: receipt.billableBags,
        finalBillableAmount: receipt.billableAmount,
        lastCommandNotice:
          cmd.policy === 'cut_from_bill'
            ? 'Torn bags policy set: Cut from bill.'
            : 'Torn bags policy set: Send new bags.',
        records: [
          ...state.records,
          makeRecord(
            'Proposal',
            `Torn bag rule updated: ${cmd.policy === 'cut_from_bill' ? 'Cut from bill' : 'Send new bags'}`,
            reqId,
            nextVersion
          ),
        ],
      };
    }

    case 'SEND_TO_RAMESH': {
      return {
        ...state,
        version: nextVersion,
        processedRequestIds: processed,
        termsState: 'agreed',
        goodsState: 'on the way',
        distributorStep: 'today',
        lastCommandNotice: 'Order 214 sent & agreed (500 bags, ₹1,90,000). Truck dispatched.',
        records: [
          ...state.records,
          makeRecord(
            'Delivery',
            'Order 214 confirmed & truck dispatched (500 bags @ ₹380)',
            reqId,
            nextVersion
          ),
          makeRecord('Obligation', 'Terms: agreed | Goods: on the way | Money: Not due', reqId, nextVersion),
        ],
      };
    }

    case 'CONFIRM_TOMORROW': {
      return {
        ...state,
        version: nextVersion,
        processedRequestIds: processed,
        tomorrowConfirmed: true,
        goodsState: state.goodsState === 'Not sent' ? 'on the way' : state.goodsState,
        lastCommandNotice: 'Tomorrow dispatch confirmed: 778 bags on 2 trucks.',
        records: [
          ...state.records,
          makeRecord(
            'Movement',
            'Tomorrow dispatch locked: Truck 1 (Ramesh 500), Truck 2 (Joshi 128 + Deshmukh 150)',
            reqId,
            nextVersion
          ),
        ],
      };
    }

    case 'DECIDE_MAHESH': {
      return {
        ...state,
        version: nextVersion,
        processedRequestIds: processed,
        maheshDecision: cmd.decision,
        lastCommandNotice:
          cmd.decision === 'payment_first'
            ? 'Mahesh Infra held: Payment first requested.'
            : 'Mahesh Infra added anyway (your choice).',
        records: [
          ...state.records,
          makeRecord(
            'Decision',
            `Mahesh Infra 100 bags: ${cmd.decision === 'payment_first' ? 'Payment first' : 'Added anyway'}`,
            reqId,
            nextVersion
          ),
        ],
      };
    }

    case 'DISPATCH_TRUCK': {
      return {
        ...state,
        version: nextVersion,
        processedRequestIds: processed,
        goodsState: 'on the way',
        termsState: 'agreed',
        lastCommandNotice: 'Truck is on the way with 500 bags.',
        records: [
          ...state.records,
          makeRecord('Movement', 'Truck departed godown + Patil with 500 bags', reqId, nextVersion),
        ],
      };
    }

    case 'RAMESH_ASKS_400': {
      const nextProposed = Math.max(100, Math.min(state.orderedBags, cmd.proposedBags ?? 400));
      const nextLoose = Math.max(0, state.orderedBags - nextProposed);
      const newDigest = `digest-214-v${nextVersion}-${nextProposed}bags`;
      return {
        ...state,
        version: nextVersion,
        processedRequestIds: processed,
        proposedBags: nextProposed,
        looseBags: nextLoose,
        sureshBags: nextLoose,
        termsState: 'change waiting',
        changeLifecycle: 'options_shown',
        selectedOptionId: null,
        proposalDigest: newDigest,
        approvals: {
          suresh: 'pending',
          santosh: 'pending',
          patil: 'pending',
          ramesh: 'approved',
        },
        distributorStep: 'change_options',
        lastCommandNotice: `Ramesh asked for ${nextProposed} bags (${nextLoose} loose). Digest ${newDigest} created; Order 214 stays at ${state.orderedBags} until all approvals complete.`,
        records: [
          ...state.records,
          makeRecord(
            'Observation',
            `Mid-transit voice note: Ramesh asked for ${nextProposed} bags (${nextLoose} loose)`,
            reqId,
            nextVersion
          ),
          makeRecord(
            'Option set',
            `4 reroute options computed for ${nextLoose} loose bags`,
            reqId,
            nextVersion
          ),
        ],
      };
    }

    case 'CHOOSE_OPTION': {
      const chosen = REROUTE_OPTIONS.find((o) => o.id === cmd.optionId);
      if (!chosen) return state;

      if (cmd.optionId === 'hold_buyer') {
        return {
          ...state,
          version: nextVersion,
          processedRequestIds: processed,
          selectedOptionId: 'hold_buyer',
          changeLifecycle: 'old_terms_stand',
          termsState: 'agreed',
          orderedBags: 500,
          finalBillableBags: 500,
          finalBillableAmount: computeOrderTotal(500, state.rate),
          distributorStep: 'next',
          lastCommandNotice: 'Held Ramesh to 500 bags. Old terms stand.',
          records: [
            ...state.records,
            makeRecord('Decision', 'Hold Ramesh to 500 bags chosen · Old terms stand', reqId, nextVersion),
          ],
        };
      }

      return {
        ...state,
        version: nextVersion,
        processedRequestIds: processed,
        selectedOptionId: cmd.optionId,
        changeLifecycle: 'waiting_for_yes',
        termsState: 'change waiting',
        approvals: {
          suresh: 'pending',
          santosh: 'pending',
          patil: 'pending',
          ramesh: 'approved',
        },
        distributorStep: 'waiting_replies',
        lastCommandNotice: `Waiting for replies on "${chosen.title}". Order 214 remains ${state.orderedBags} bags until everyone says yes.`,
        records: [
          ...state.records,
          makeRecord(
            'Proposal',
            `Selected option: ${chosen.title} (digest ${state.proposalDigest})`,
            reqId,
            nextVersion
          ),
          makeRecord(
            'Decision',
            `Other 3 options kept in audit log as not chosen`,
            reqId,
            nextVersion
          ),
        ],
      };
    }

    case 'PARTY_APPROVAL': {
      if (cmd.digest !== state.proposalDigest) {
        return {
          ...state,
          lastCommandNotice: `Rejected stale approval for ${cmd.digest}; active digest is ${state.proposalDigest}.`,
        };
      }

      const nextApprovals = {
        ...state.approvals,
        [cmd.party]: cmd.decision,
      };

      // If any required party declines, rollback to Old terms stand!
      if (cmd.decision === 'declined') {
        return {
          ...state,
          version: nextVersion,
          processedRequestIds: processed,
          approvals: nextApprovals,
          changeLifecycle: 'old_terms_stand',
          termsState: 'agreed',
          orderedBags: 500,
          finalBillableBags: 500,
          finalBillableAmount: computeOrderTotal(500, state.rate),
          lastCommandNotice: `${cmd.party.toUpperCase()} declined! Rolled back: Old terms stand (Order 214 stays 500 bags, ₹1,90,000).`,
          records: [
            ...state.records,
            makeRecord(
              'Decision',
              `${cmd.party} declined (${cmd.digest}) · All-or-nothing rollback: Old terms stand (500 bags)`,
              reqId,
              nextVersion
            ),
          ],
        };
      }

      const required = requiredApproversForOption(state.selectedOptionId);
      const allApproved =
        required.length > 0 && required.every((p) => nextApprovals[p] === 'approved');

      if (!allApproved) {
        return {
          ...state,
          version: nextVersion,
          processedRequestIds: processed,
          approvals: nextApprovals,
          lastCommandNotice: `${cmd.party} approved (${cmd.digest}). Still waiting on remaining required party.`,
          records: [
            ...state.records,
            makeRecord('Decision', `${cmd.party} said YES on ${cmd.digest}`, reqId, nextVersion),
          ],
        };
      }

      // All required parties approved exact digest -> New terms apply!
      const newRameshBags = state.proposedBags;
      const newPatilTotal =
        state.selectedOptionId === 'return_patil'
          ? computeOrderTotal(state.patilBags - state.looseBags, state.patilRate)
          : state.patilTotal; // Patil Purchase 88 stays ₹1,05,000 unless Patil accepts return!

      return {
        ...state,
        version: nextVersion,
        processedRequestIds: processed,
        approvals: nextApprovals,
        changeLifecycle: 'new_terms_apply',
        termsState: 'agreed',
        orderedBags: newRameshBags,
        patilTotal: newPatilTotal,
        finalBillableBags: newRameshBags,
        finalBillableAmount: computeOrderTotal(newRameshBags, state.rate),
        distributorStep: 'everyone_agreed',
        lastCommandNotice: `Everyone agreed! New terms apply: Order 214 is now ${newRameshBags} bags (${formatRupees(
          computeOrderTotal(newRameshBags, state.rate)
        )}). Patil Purchase 88: ${formatRupees(newPatilTotal)}.`,
        records: [
          ...state.records,
          makeRecord('Decision', `${cmd.party} said YES on ${cmd.digest}`, reqId, nextVersion),
          makeRecord(
            'Obligation',
            `New terms apply: Order 214 updated to ${newRameshBags} bags (${formatRupees(
              computeOrderTotal(newRameshBags, state.rate)
            )}). Patil Purchase 88: ${formatRupees(newPatilTotal)}`,
            reqId,
            nextVersion
          ),
        ],
      };
    }

    case 'EXPIRE_DEADLINE': {
      return {
        ...state,
        version: nextVersion,
        processedRequestIds: processed,
        changeLifecycle: 'old_terms_stand',
        termsState: 'agreed',
        orderedBags: 500,
        finalBillableBags: 500,
        finalBillableAmount: computeOrderTotal(500, state.rate),
        lastCommandNotice:
          'Deadline expired before all yeses! All-or-nothing rollback: Old terms stand (500 bags).',
        records: [
          ...state.records,
          makeRecord(
            'Decision',
            'Proposal deadline expired · Rolled back to Old terms stand (500 bags)',
            reqId,
            nextVersion
          ),
        ],
      };
    }

    case 'SAVE_RULE': {
      return {
        ...state,
        version: nextVersion,
        processedRequestIds: processed,
        savedRuleScope: cmd.scope,
        distributorStep: 'money',
        lastCommandNotice:
          cmd.scope === 'only_ramesh'
            ? 'Rule saved for Ramesh Constructions.'
            : 'Rule saved for All buyers.',
        records: [
          ...state.records,
          makeRecord(
            'Decision',
            `Late-change rule saved (${cmd.scope === 'only_ramesh' ? 'Only Ramesh' : 'All buyers'})`,
            reqId,
            nextVersion
          ),
        ],
      };
    }

    case 'RECORD_SITE_COUNT': {
      const receipt = computeReceiptBillable(
        cmd.receivedBags,
        cmd.tornBags,
        state.rate,
        state.tornPolicy
      );
      const isDisputed = receipt.billableBags !== cmd.driverClaimedBags;
      return {
        ...state,
        version: nextVersion,
        processedRequestIds: processed,
        siteReceivedBags: cmd.receivedBags,
        siteTornBags: cmd.tornBags,
        driverClaimedBags: cmd.driverClaimedBags,
        finalBillableBags: receipt.billableBags,
        finalBillableAmount: receipt.billableAmount,
        goodsState: isDisputed ? 'disputed' : 'received',
        moneyState: isDisputed ? 'disputed' : 'due',
        lastCommandNotice: isDisputed
          ? `Dispute flagged: Site counted ${receipt.billableBags} good (${cmd.tornBags} torn), driver claimed ${cmd.driverClaimedBags}. Billable: ${formatRupees(
              receipt.billableAmount
            )}.`
          : `Site count confirmed: ${receipt.billableBags} good bags = ${formatRupees(
              receipt.billableAmount
            )}.`,
        records: [
          ...state.records,
          makeRecord(
            'Observation',
            `Site count: ${cmd.receivedBags} received, ${cmd.tornBags} torn → ${receipt.billableBags} × ₹${state.rate} = ${formatRupees(
              receipt.billableAmount
            )} (Driver claim: ${cmd.driverClaimedBags})`,
            reqId,
            nextVersion
          ),
        ],
      };
    }

    case 'SETTLE_DISPUTE': {
      const receipt = computeReceiptBillable(
        state.siteReceivedBags,
        state.siteTornBags,
        state.rate,
        state.tornPolicy
      );
      return {
        ...state,
        version: nextVersion,
        processedRequestIds: processed,
        goodsState: 'received',
        moneyState: 'due',
        finalBillableBags: receipt.billableBags,
        finalBillableAmount: receipt.billableAmount,
        lastCommandNotice: `Settled at ${receipt.billableBags} bags = ${formatRupees(
          receipt.billableAmount
        )}.`,
        records: [
          ...state.records,
          makeRecord(
            'Decision',
            `Dispute settled at ${receipt.billableBags} bags (${formatRupees(receipt.billableAmount)})`,
            reqId,
            nextVersion
          ),
        ],
      };
    }

    case 'SEND_TO_TALLY': {
      return {
        ...state,
        version: nextVersion,
        processedRequestIds: processed,
        sentToTally: true,
        moneyState: state.moneyState === 'Not due' ? 'due' : state.moneyState,
        lastCommandNotice: 'Confirmed entries with proof marked Sent to Tally.',
        records: [
          ...state.records,
          makeRecord(
            'Obligation',
            `Accounts desk export: Order 214 (${formatRupees(state.finalBillableAmount)}) + Purchase 88 (${formatRupees(
              state.patilTotal
            )}) marked Sent to Tally`,
            reqId,
            nextVersion
          ),
        ],
      };
    }

    default:
      return state;
  }
};
