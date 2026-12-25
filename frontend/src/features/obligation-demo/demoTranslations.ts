export type DemoLanguage = 'en' | 'hi' | 'mr';

export interface DemoTranslation {
  exitZord: string;
  reset: string;
  viewLabel: string;
  views: {
    distributor: string;
    buyer_link: string;
    driver_link: string;
    site_count: string;
    accounts_desk: string;
    records_inspector: string;
  };
  tabs: {
    next: string;
    today: string;
    money: string;
  };
  back: string;
  orderNo: string;
  businessName: string;
  timeStamp: string;
  fourThingsNeedYou: string;
  goingOut: string;
  newOrderVoice: string;
  bags: string;
  checkAndSend: string;
  maheshWants: string;
  maheshOwesText: string;
  paymentFirst: string;
  addAnyway: string;
  yourChoice: string;
  waiting: string;
  stuckOnOrder207: string;
  deshmukhCounted: string;
  settle: string;
  moneyTitle: string;
  rameshLateOn: string;
  askBeforeSending: string;
  call: string;
  tomorrowTitle: string;
  tomorrowSub: string;
  truck1Ramesh: string;
  truck2Joshi: string;
  savedSharingTruck: string;
  confirmTomorrow: string;
  tomorrowConfirmed: string;
  speakOrderOrChange: string;
  wantsBagsCorrect: string;
  goods: string;
  cementBags: string;
  rate: string;
  aBag: string;
  payment: string;
  daysAfterDelivery: string;
  totalBeforeGst: string;
  whatIfTorn: string;
  cutFromBill: string;
  sendNewBags: string;
  privateLinkDesc: string;
  rameshAlreadyOwes: string;
  daysLate: string;
  sendToRamesh: string;
  fixSomething: string;
  todaysDispatches: string;
  terms: string;
  goodsLabel: string;
  moneyLabel: string;
  markTruckLeft: string;
  rameshAsks400: string;
  voiceFromRamesh: string;
  rameshWantsInstead: string;
  looseBagsNote: string;
  fourOptionsSorted: string;
  waitingForReplies: string;
  sureshSaidYes: string;
  deadline: string;
  askingFor: string;
  youSaidYesAt: string;
  saidYesWhatsApp: string;
  waitingForSuresh: string;
  oneExtraStop: string;
  driverAccepted: string;
  notSeenYet: string;
  oldTermsStandTitle: string;
  allOrNothingRule: string;
  allOrNothingDesc: string;
  simulateExpiry: string;
  chooseSomethingElse: string;
  everyoneAgreedTitle: string;
  whyRameshChanged: string;
  lateChangesCost: string;
  makeItARule: string;
  onlyRamesh: string;
  onlyRameshDesc: string;
  allBuyers: string;
  allBuyersDesc: string;
  billableBags: string;
  priorOverdue: string;
  openFirstReport: string;
  firstReportTally: string;
  saleOrder: string;
  purchaseOrder: string;
  markSentToTally: string;
  sentToTallyDone: string;
  buyerLinkTitle: string;
  proposeQtyChange: string;
  proposeChangeBtn: string;
  acceptOrder: string;
  decline: string;
  driverLinkTitle: string;
  stopsAndCharge: string;
  stop1: string;
  extraStop: string;
  extraStopCharge: string;
  acceptStop: string;
  declineStop: string;
  siteCountTitle: string;
  countAt: string;
  bagsReceived: string;
  tornBags: string;
  driverClaimedGood: string;
  saveCount: string;
  settleDispute: string;
  accountsDeskTitle: string;
  confirmedEntries: string;
  proofHash: string;
  recordsInspectorTitle: string;
  appendOnlyLog: string;
  testDuplicateReq: string;
  reasonTags: string[];
  rerouteOptions: Record<
    'sell_suresh' | 'return_godown' | 'return_patil' | 'hold_buyer',
    { title: string; subtitle: string }
  >;
  sureshYesBtn: string;
  patilYesBtn: string;
  driverYesBtn: string;
  return100Bags: string;
  orderWord: string;
  purchaseWord: string;
  linkWord: string;
  godownWord: string;
  stateLabels: Record<string, string>;
}

export const DEMO_TRANSLATIONS: Record<DemoLanguage, DemoTranslation> = {
  en: {
    exitZord: 'Zord',
    reset: 'Reset',
    viewLabel: 'View',
    views: {
      distributor: 'Distributor',
      buyer_link: 'Buyer link',
      driver_link: 'Driver link',
      site_count: 'Site count',
      accounts_desk: 'Accounts desk',
      records_inspector: 'Records',
    },
    tabs: {
      next: 'Next',
      today: 'Today',
      money: 'Money',
    },
    back: 'Back',
    orderNo: 'No.',
    businessName: 'Kulkarni Building Supplies',
    timeStamp: 'Mon, 6:45 pm',
    fourThingsNeedYou: '4 things need you',
    goingOut: 'Going out',
    newOrderVoice: 'New order from your voice note',
    bags: 'bags',
    checkAndSend: 'Check and send',
    maheshWants: 'Mahesh Infra also wants 100 bags',
    maheshOwesText: 'He owes ₹96,000, 12 days late. You would also be 58 bags short.',
    paymentFirst: 'Payment first',
    addAnyway: 'Add anyway',
    yourChoice: 'Your choice. Zord won’t stop you.',
    waiting: 'Waiting',
    stuckOnOrder207: 'stuck on order 207',
    deshmukhCounted: 'You sent 200 bags. Deshmukh’s site counted 195.',
    settle: 'Settle',
    moneyTitle: 'Money',
    rameshLateOn: 'Ramesh is late on',
    askBeforeSending: 'days. Ask before you send him 500 more bags.',
    call: 'Call',
    tomorrowTitle: 'Tomorrow: 778 bags, 2 trucks',
    tomorrowSub: '478 from your godown, 300 from Patil. Nothing is short.',
    truck1Ramesh: 'Truck 1: Ramesh',
    truck2Joshi: 'Truck 2: Joshi 128, Deshmukh 150',
    savedSharingTruck: 'saved by sharing truck 2',
    confirmTomorrow: 'Confirm tomorrow',
    tomorrowConfirmed: 'Tomorrow confirmed ✓',
    speakOrderOrChange: 'Speak an order or a change',
    wantsBagsCorrect: 'wants {bags} bags. Correct?',
    goods: 'Goods',
    cementBags: 'bags, cement',
    rate: 'Rate',
    aBag: 'a bag',
    payment: 'Payment',
    daysAfterDelivery: 'days after delivery',
    totalBeforeGst: 'Total, before GST',
    whatIfTorn: 'You didn’t say: what if bags arrive torn?',
    cutFromBill: 'Cut from bill',
    sendNewBags: 'Send new bags',
    privateLinkDesc: 'Ramesh can’t see this.',
    rameshAlreadyOwes: 'Ramesh already owes',
    daysLate: 'days late.',
    sendToRamesh: 'Send to Ramesh',
    fixSomething: 'Fix something',
    todaysDispatches: 'Today’s dispatches',
    terms: 'Terms',
    goodsLabel: 'Goods',
    moneyLabel: 'Money',
    markTruckLeft: 'Mark truck left',
    rameshAsks400: 'Ramesh asks for 400',
    voiceFromRamesh: 'Voice from Ramesh mid-transit:',
    rameshWantsInstead: 'Ramesh wants {proposed} bags instead of {ordered}',
    looseBagsNote: '{loose} loose bags on the truck. Order #{code} stays at {ordered} bags until everyone says yes.',
    fourOptionsSorted: '4 options sorted by money kept',
    waitingForReplies: 'Waiting for replies',
    sureshSaidYes: 'Suresh said yes. Waiting for the driver',
    deadline: 'Deadline',
    askingFor: 'Asking for',
    youSaidYesAt: 'You said yes at 2:27 pm',
    saidYesWhatsApp: 'Said yes on WhatsApp at 2:31 pm',
    waitingForSuresh: 'Waiting for Suresh',
    oneExtraStop: 'One extra stop',
    driverAccepted: 'Driver accepted',
    notSeenYet: 'Not seen yet, sent 3 minutes ago',
    oldTermsStandTitle: 'Old terms stand — Order 214 remains 500 bags',
    allOrNothingRule: 'All-or-nothing rule',
    allOrNothingDesc: 'If the driver or buyer says no or deadline expires, Order 214 stays at 500 bags and your other options open again.',
    simulateExpiry: 'Simulate deadline expiry (rollback to 500)',
    chooseSomethingElse: 'Choose something else',
    everyoneAgreedTitle: 'Everyone agreed. New terms apply',
    whyRameshChanged: 'Why did Ramesh change?',
    lateChangesCost: '3 late changes in 30 days cost ₹4,500',
    makeItARule: 'Make it a rule',
    onlyRamesh: 'Only Ramesh Constructions',
    onlyRameshDesc: 'Apply cutoff & extra freight recovery only to Ramesh.',
    allBuyers: 'All buyers',
    allBuyersDesc: 'Warn on mid-transit drops and auto-compute freight recovery.',
    billableBags: 'billable bags',
    priorOverdue: 'Ramesh prior overdue',
    openFirstReport: 'Open First report (Tally)',
    firstReportTally: 'First report (Tally)',
    saleOrder: 'Sale · Order',
    purchaseOrder: 'Purchase · #88',
    markSentToTally: 'Mark sent to Tally',
    sentToTallyDone: 'Sent to Tally ✓',
    buyerLinkTitle: 'Buyer Link',
    proposeQtyChange: 'Propose quantity change (bags)',
    proposeChangeBtn: 'Propose change',
    acceptOrder: 'Accept order',
    decline: 'Decline',
    driverLinkTitle: 'Driver Link',
    stopsAndCharge: 'Stops & extra charge',
    stop1: 'Stop 1',
    extraStop: 'Extra stop',
    extraStopCharge: 'Extra stop charge',
    acceptStop: 'Accept stop',
    declineStop: 'Decline stop',
    siteCountTitle: 'Site Count',
    countAt: 'Count at',
    bagsReceived: 'Bags received',
    tornBags: 'Torn bags',
    driverClaimedGood: 'Driver claimed good bags',
    saveCount: 'Save count',
    settleDispute: 'Settle dispute',
    accountsDeskTitle: 'Accounts Desk',
    confirmedEntries: 'Confirmed entries with proof',
    proofHash: 'Proof hash',
    recordsInspectorTitle: 'Records Inspector',
    appendOnlyLog: 'Append-only Log',
    testDuplicateReq: 'Test duplicate req',
    reasonTags: ['Site space full', 'Rain / unloading delay', 'Cashflow tight', 'Driver late'],
    rerouteOptions: {
      sell_suresh: {
        title: 'Sell 100 bags to Suresh Buildcon',
        subtitle: '100 bags @ ₹380 = ₹38,000 · ₹800 extra stop · +₹2,200 kept after ₹35,000 cost & freight',
      },
      return_godown: {
        title: 'Bring 100 bags back to godown',
        subtitle: 'Unloaded back to your stock · -₹1,200 return freight',
      },
      return_patil: {
        title: 'Return 100 bags to Patil Traders',
        subtitle: 'Needs Patil Traders + Santosh Transport yes · -₹2,500 freight',
      },
      hold_buyer: {
        title: 'Hold Ramesh to 500 bags',
        subtitle: 'Old terms stand · ₹0 extra freight',
      },
    },
    sureshYesBtn: 'Suresh Yes',
    patilYesBtn: 'Patil Yes',
    driverYesBtn: 'Driver Yes',
    return100Bags: 'Return 100 bags',
    orderWord: 'Order',
    purchaseWord: 'Purchase',
    linkWord: 'Link',
    godownWord: 'godown',
    stateLabels: {
      Draft: 'Draft',
      offered: 'offered',
      agreed: 'agreed',
      'change waiting': 'change waiting',
      'Not sent': 'Not sent',
      'on the way': 'on the way',
      'part received': 'part received',
      received: 'received',
      disputed: 'disputed',
      'Not due': 'Not due',
      due: 'due',
      'part paid': 'part paid',
      paid: 'paid',
    },
  },
  hi: {
    exitZord: 'Zord',
    reset: 'रीसेट',
    viewLabel: 'व्यू',
    views: {
      distributor: 'डिस्ट्रीब्यूटर',
      buyer_link: 'खरीदार लिंक',
      driver_link: 'ड्राइवर लिंक',
      site_count: 'साइट गिनती',
      accounts_desk: 'अकाउंट्स डेस्क',
      records_inspector: 'रिकॉर्ड्स',
    },
    tabs: {
      next: 'आगे',
      today: 'आज',
      money: 'पैसे',
    },
    back: 'वापस',
    orderNo: 'नं.',
    businessName: 'कुलकर्णी बिल्डिंग सप्लाइज',
    timeStamp: 'सोम, शाम 6:45',
    fourThingsNeedYou: '4 काम आपके लिए हैं',
    goingOut: 'बाहर जाने वाले',
    newOrderVoice: 'आपके वॉइस नोट से नया ऑर्डर',
    bags: 'बोरी',
    checkAndSend: 'जांचें और भेजें',
    maheshWants: 'महेश इन्फ्रा को भी 100 बोरी चाहिए',
    maheshOwesText: 'उन पर ₹96,000 बाकी हैं, 12 दिन देरी। आपके पास 58 बोरी कम भी पड़ेंगी।',
    paymentFirst: 'पहले भुगतान',
    addAnyway: 'फिर भी जोड़ें',
    yourChoice: 'आपकी मर्जी। Zord आपको रोकेगा नहीं।',
    waiting: 'प्रतीक्षा',
    stuckOnOrder207: 'ऑर्डर 207 पर अटके हैं',
    deshmukhCounted: 'आपने 200 बोरी भेजीं। देशमुख की साइट पर 195 गिनी गईं।',
    settle: 'निपटाएं',
    moneyTitle: 'पैसे',
    rameshLateOn: 'रमेश की देरी:',
    askBeforeSending: 'दिन। 500 और बोरी भेजने से पहले पूछ लें।',
    call: 'कॉल करें',
    tomorrowTitle: 'कल: 778 बोरी, 2 ट्रक',
    tomorrowSub: '478 आपके गोदाम से, 300 पाटिल से। कुछ कम नहीं है।',
    truck1Ramesh: 'ट्रक 1: रमेश',
    truck2Joshi: 'ट्रक 2: जोशी 128, देशमुख 150',
    savedSharingTruck: 'ट्रक 2 शेयर करने से बचे',
    confirmTomorrow: 'कल की पुष्टि करें',
    tomorrowConfirmed: 'कल की पुष्टि हो गई ✓',
    speakOrderOrChange: 'ऑर्डर या बदलाव बोलकर बताएं',
    wantsBagsCorrect: 'को {bags} बोरी चाहिए। सही है?',
    goods: 'सामान',
    cementBags: 'बोरी, सीमेंट',
    rate: 'दर',
    aBag: 'प्रति बोरी',
    payment: 'भुगतान',
    daysAfterDelivery: 'दिन डिलीवरी के बाद',
    totalBeforeGst: 'कुल राशि (GST से पहले)',
    whatIfTorn: 'आपने नहीं कहा: अगर बोरी फटी निकली तो?',
    cutFromBill: 'बिल से काटें',
    sendNewBags: 'नई बोरी भेजें',
    privateLinkDesc: 'रमेश इसे नहीं देख सकता।',
    rameshAlreadyOwes: 'रमेश पर पहले से बाकी:',
    daysLate: 'दिन देरी।',
    sendToRamesh: 'रमेश को भेजें',
    fixSomething: 'कुछ सुधारें',
    todaysDispatches: 'आज की डिस्पैच',
    terms: 'शर्तें',
    goodsLabel: 'सामान',
    moneyLabel: 'पैसे',
    markTruckLeft: 'ट्रक रवाना करें',
    rameshAsks400: 'रमेश ने 400 मांगे',
    voiceFromRamesh: 'रास्ते में रमेश का वॉइस नोट:',
    rameshWantsInstead: 'रमेश को {ordered} की जगह {proposed} बोरी चाहिए',
    looseBagsNote: 'ट्रक में {loose} खुली बोरी। जब तक सब हां न कहें, ऑर्डर #{code} {ordered} बोरी पर रहेगा।',
    fourOptionsSorted: 'पैसे बचने के हिसाब से 4 विकल्प',
    waitingForReplies: 'जवाब का इंतज़ार',
    sureshSaidYes: 'सुरेश ने हां कहा। ड्राइवर का इंतज़ार',
    deadline: 'समय सीमा',
    askingFor: 'मांग रहे हैं',
    youSaidYesAt: 'आपने दोपहर 2:27 पर हां कहा',
    saidYesWhatsApp: 'दोपहर 2:31 पर WhatsApp पर हां कहा',
    waitingForSuresh: 'सुरेश का इंतज़ार',
    oneExtraStop: 'एक अतिरिक्त स्टॉप',
    driverAccepted: 'ड्राइवर ने स्वीकार किया',
    notSeenYet: 'अभी देखा नहीं, 3 मिनट पहले भेजा',
    oldTermsStandTitle: 'पुरानी शर्तें लागू — ऑर्डर 214 500 बोरी पर रहेगा',
    allOrNothingRule: 'सबकी सहमति नियम',
    allOrNothingDesc: 'अगर ड्राइवर या खरीदार मना करें या समय समाप्त हो, तो ऑर्डर 214 500 बोरी पर रहेगा।',
    simulateExpiry: 'समय सीमा समाप्त करें (500 पर वापस)',
    chooseSomethingElse: 'दूसरा विकल्प चुनें',
    everyoneAgreedTitle: 'सब सहमत हो गए। नई शर्तें लागू',
    whyRameshChanged: 'रमेश ने बदलाव क्यों किया?',
    lateChangesCost: '30 दिनों में 3 देर से बदलावों से ₹4,500 का नुकसान हुआ',
    makeItARule: 'इसे नियम बनाएं',
    onlyRamesh: 'सिर्फ़ रमेश कंस्ट्रक्शन्स',
    onlyRameshDesc: 'कटऑफ़ और अतिरिक्त भाड़ा वसूली सिर्फ़ रमेश पर लागू करें।',
    allBuyers: 'सभी खरीदार',
    allBuyersDesc: 'रास्ते में कमी पर चेतावनी और भाड़ा वसूली अपने आप जोड़ें।',
    billableBags: 'बिल योग्य बोरी',
    priorOverdue: 'रमेश का पुराना बकाया',
    openFirstReport: 'पहली रिपोर्ट खोलें (Tally)',
    firstReportTally: 'पहली रिपोर्ट (Tally)',
    saleOrder: 'बिक्री · ऑर्डर',
    purchaseOrder: 'खरीद · #88',
    markSentToTally: 'Tally में भेजा चिह्नित करें',
    sentToTallyDone: 'Tally में भेजा गया ✓',
    buyerLinkTitle: 'खरीदार लिंक',
    proposeQtyChange: 'मात्रा बदलाव का प्रस्ताव (बोरी)',
    proposeChangeBtn: 'बदलाव प्रस्तावित करें',
    acceptOrder: 'ऑर्डर स्वीकार करें',
    decline: 'अस्वीकार करें',
    driverLinkTitle: 'ड्राइवर लिंक',
    stopsAndCharge: 'स्टॉप और अतिरिक्त भाड़ा',
    stop1: 'स्टॉप 1',
    extraStop: 'अतिरिक्त स्टॉप',
    extraStopCharge: 'अतिरिक्त स्टॉप भाड़ा',
    acceptStop: 'स्टॉप स्वीकार करें',
    declineStop: 'अस्वीकार करें',
    siteCountTitle: 'साइट गिनती',
    countAt: 'गिनती:',
    bagsReceived: 'प्राप्त बोरी',
    tornBags: 'फटी बोरी',
    driverClaimedGood: 'ड्राइवर द्वारा बताई सही बोरी',
    saveCount: 'गिनती सहेजें',
    settleDispute: 'विवाद निपटाएं',
    accountsDeskTitle: 'अकाउंट्स डेस्क',
    confirmedEntries: 'प्रमाण सहित पक्की प्रविष्टियां',
    proofHash: 'प्रमाण हैश',
    recordsInspectorTitle: 'रिकॉर्ड्स इंस्पेक्टर',
    appendOnlyLog: 'अपेंड-ओनली लॉग',
    testDuplicateReq: 'डुप्लिकेट अनुरोध जांचें',
    reasonTags: ['साइट पर जगह कम', 'बारिश / उतारने में देरी', 'नकदी की कमी', 'ड्राइवर देरी'],
    rerouteOptions: {
      sell_suresh: {
        title: 'सुरेश बिल्डकॉन को 100 बोरी बेचें',
        subtitle: '100 बोरी @ ₹380 = ₹38,000 · ₹800 अतिरिक्त स्टॉप · ₹35,000 लागत व भाड़े के बाद +₹2,200 बचे',
      },
      return_godown: {
        title: '100 बोरी गोदाम वापस लाएं',
        subtitle: 'आपके स्टॉक में वापस · -₹1,200 वापसी भाड़ा',
      },
      return_patil: {
        title: 'पाटिल ट्रेडर्स को 100 बोरी लौटाएं',
        subtitle: 'पाटिल ट्रेडर्स + संतोष ट्रांसपोर्ट की हां ज़रूरी · -₹2,500 भाड़ा',
      },
      hold_buyer: {
        title: 'रमेश को 500 बोरी पर रखें',
        subtitle: 'पुरानी शर्तें लागू · ₹0 अतिरिक्त भाड़ा',
      },
    },
    sureshYesBtn: 'सुरेश हां',
    patilYesBtn: 'पाटिल हां',
    driverYesBtn: 'ड्राइवर हां',
    return100Bags: '100 बोरी वापस',
    orderWord: 'ऑर्डर',
    purchaseWord: 'खरीद',
    linkWord: 'लिंक',
    godownWord: 'गोदाम',
    stateLabels: {
      Draft: 'ड्राफ्ट',
      offered: 'भेजा गया',
      agreed: 'स्वीकृत',
      'change waiting': 'बदलाव प्रतीक्षित',
      'Not sent': 'नहीं भेजा',
      'on the way': 'रास्ते में',
      'part received': 'आंशिक प्राप्त',
      received: 'प्राप्त',
      disputed: 'विवादित',
      'Not due': 'देय नहीं',
      due: 'देय',
      'part paid': 'आंशिक भुगतान',
      paid: 'भुगतान पूरा',
    },
  },
  mr: {
    exitZord: 'Zord',
    reset: 'रीसेट',
    viewLabel: 'दृश्य',
    views: {
      distributor: 'वितरक',
      buyer_link: 'खरेदीदार लिंक',
      driver_link: 'ड्रायव्हर लिंक',
      site_count: 'साइट मोजणी',
      accounts_desk: 'अकाउंट्स डेस्क',
      records_inspector: 'नोंदी',
    },
    tabs: {
      next: 'पुढे',
      today: 'आज',
      money: 'पैसे',
    },
    back: 'मागे',
    orderNo: 'क्र.',
    businessName: 'कुलकर्णी बिल्डिंग सप्लाइज',
    timeStamp: 'सोम, सायं. 6:45',
    fourThingsNeedYou: '4 कामे तुमच्यासाठी आहेत',
    goingOut: 'बाहेर जाणारे',
    newOrderVoice: 'तुमच्या व्हॉइस नोटवरून नवीन ऑर्डर',
    bags: 'पिशव्या',
    checkAndSend: 'तपासा आणि पाठवा',
    maheshWants: 'महेश इन्फ्रालाही 100 पिशव्या हव्या आहेत',
    maheshOwesText: 'त्यांच्याकडे ₹96,000 थकबाकी, 12 दिवस उशीर. तुमच्याकडे 58 पिशव्या कमीही पडतील.',
    paymentFirst: 'आधी पेमेंट',
    addAnyway: 'तरीही जोडा',
    yourChoice: 'तुमची निवड. Zord तुम्हाला थांबवणार नाही.',
    waiting: 'प्रतीक्षा',
    stuckOnOrder207: 'ऑर्डर 207 वर अडकले आहेत',
    deshmukhCounted: 'तुम्ही 200 पिशव्या पाठवल्या. देशमुखांच्या साइटवर 195 मोजल्या गेल्या.',
    settle: 'निकाली काढा',
    moneyTitle: 'पैसे',
    rameshLateOn: 'रमेशचा उशीर:',
    askBeforeSending: 'दिवस. आणखी 500 पिशव्या पाठवण्यापूर्वी विचारा.',
    call: 'कॉल करा',
    tomorrowTitle: 'उद्या: 778 पिशव्या, 2 ट्रक',
    tomorrowSub: '478 तुमच्या गोदामातून, 300 पाटीलकडून. काहीही कमी नाही.',
    truck1Ramesh: 'ट्रक 1: रमेश',
    truck2Joshi: 'ट्रक 2: जोशी 128, देशमुख 150',
    savedSharingTruck: 'ट्रक 2 शेअर करून वाचवले',
    confirmTomorrow: 'उद्याची खात्री करा',
    tomorrowConfirmed: 'उद्याची खात्री झाली ✓',
    speakOrderOrChange: 'ऑर्डर किंवा बदल बोलून सांगा',
    wantsBagsCorrect: 'ला {bags} पिशव्या हव्या आहेत. बरोबर का?',
    goods: 'माल',
    cementBags: 'पिशव्या, सिमेंट',
    rate: 'दर',
    aBag: 'प्रति पिशवी',
    payment: 'पेमेंट',
    daysAfterDelivery: 'दिवस डिलिव्हरीनंतर',
    totalBeforeGst: 'एकूण रक्कम (GST आधी)',
    whatIfTorn: 'तुम्ही सांगितले नाही: पिशव्या फाटलेल्या आल्या तर?',
    cutFromBill: 'बिलातून कापा',
    sendNewBags: 'नवीन पिशव्या पाठवा',
    privateLinkDesc: 'रमेशला हे दिसणार नाही.',
    rameshAlreadyOwes: 'रमेशकडे आधीच थकबाकी:',
    daysLate: 'दिवस उशीर.',
    sendToRamesh: 'रमेशला पाठवा',
    fixSomething: 'काहीतरी बदला',
    todaysDispatches: 'आजची पाठवणूक',
    terms: 'अटी',
    goodsLabel: 'माल',
    moneyLabel: 'पैसे',
    markTruckLeft: 'ट्रक रवाना करा',
    rameshAsks400: 'रमेशने 400 मागितल्या',
    voiceFromRamesh: 'रस्त्यात रमेशचा व्हॉइस मेसेज:',
    rameshWantsInstead: 'रमेशला {ordered} ऐवजी {proposed} पिशव्या हव्या आहेत',
    looseBagsNote: 'ट्रकमध्ये {loose} सुट्या पिशव्या. सर्वांनी होकार देईपर्यंत ऑर्डर #{code} {ordered} पिशव्यांवरच राहील.',
    fourOptionsSorted: 'वाचणाऱ्या पैशांनुसार 4 पर्याय',
    waitingForReplies: 'उत्तरांची प्रतीक्षा',
    sureshSaidYes: 'सुरेशने हो म्हटले. ड्रायव्हरची प्रतीक्षा',
    deadline: 'मुदत',
    askingFor: 'मागणी',
    youSaidYesAt: 'तुम्ही दुपारी 2:27 ला हो म्हटले',
    saidYesWhatsApp: 'दुपारी 2:31 ला WhatsApp वर हो म्हटले',
    waitingForSuresh: 'सुरेशची प्रतीक्षा',
    oneExtraStop: 'एक जादा थांबा',
    driverAccepted: 'ड्रायव्हरने मान्य केले',
    notSeenYet: 'अजून पाहिले नाही, 3 मिनिटांपूर्वी पाठवले',
    oldTermsStandTitle: 'जुन्या अटी कायम — ऑर्डर 214 500 पिशव्यांवरच राहील',
    allOrNothingRule: 'सर्वांच्या संमतीचा नियम',
    allOrNothingDesc: 'ड्रायव्हर किंवा खरेदीदाराने नकार दिल्यास किंवा मुदत संपल्यास ऑर्डर 214 500 पिशव्यांवर राहील.',
    simulateExpiry: 'मुदत संपल्याचे दाखवा (500 वर परत)',
    chooseSomethingElse: 'दुसरा पर्याय निवडा',
    everyoneAgreedTitle: 'सर्वांनी मान्य केले. नवीन अटी लागू',
    whyRameshChanged: 'रमेशने बदल का केला?',
    lateChangesCost: '30 दिवसांत 3 उशिरा बदलांमुळे ₹4,500 नुकसान झाले',
    makeItARule: 'याचा नियम करा',
    onlyRamesh: 'फक्त रमेश कन्स्ट्रक्शन्स',
    onlyRameshDesc: 'वेळेची मर्यादा आणि जादा भाडे वसुली फक्त रमेशला लागू करा.',
    allBuyers: 'सर्व खरेदीदार',
    allBuyersDesc: 'रस्त्यातील बदलावर सूचना द्या आणि जादा भाडे आपोआप जोडा.',
    billableBags: 'बिल करण्यायोग्य पिशव्या',
    priorOverdue: 'रमेशची जुनी थकबाकी',
    openFirstReport: 'पहिला रिपोर्ट उघडा (Tally)',
    firstReportTally: 'पहिला रिपोर्ट (Tally)',
    saleOrder: 'विक्री · ऑर्डर',
    purchaseOrder: 'खरेदी · #88',
    markSentToTally: 'Tally ला पाठवले म्हणून नोंदवा',
    sentToTallyDone: 'Tally ला पाठवले ✓',
    buyerLinkTitle: 'खरेदीदार लिंक',
    proposeQtyChange: 'प्रमाण बदलाचा प्रस्ताव (पिशव्या)',
    proposeChangeBtn: 'बदल सुचवा',
    acceptOrder: 'ऑर्डर मान्य करा',
    decline: 'नाकारा',
    driverLinkTitle: 'ड्रायव्हर लिंक',
    stopsAndCharge: 'थांबे आणि जादा भाडे',
    stop1: 'थांबा 1',
    extraStop: 'जादा थांबा',
    extraStopCharge: 'जादा थांबा भाडे',
    acceptStop: 'थांबा मान्य करा',
    declineStop: 'नाकारा',
    siteCountTitle: 'साइट मोजणी',
    countAt: 'मोजणी:',
    bagsReceived: 'मिळालेल्या पिशव्या',
    tornBags: 'फाटलेल्या पिशव्या',
    driverClaimedGood: 'ड्रायव्हरने सांगितलेल्या चांगल्या पिशव्या',
    saveCount: 'मोजणी जतन करा',
    settleDispute: 'वाद निकाली काढा',
    accountsDeskTitle: 'अकाउंट्स डेस्क',
    confirmedEntries: 'पुराव्यासह पक्क्या नोंदी',
    proofHash: 'पुरावा हॅश',
    recordsInspectorTitle: 'नोंदी तपासणी',
    appendOnlyLog: 'अपेंड-ओन्ली लॉग',
    testDuplicateReq: 'डुप्लिकेट विनंती तपासा',
    reasonTags: ['साइटवर जागा नाही', 'पाऊस / उतरवण्यास उशीर', 'रोख रक्कम कमी', 'ड्रायव्हर उशीर'],
    rerouteOptions: {
      sell_suresh: {
        title: 'सुरेश बिल्डकॉनला 100 पिशव्या विका',
        subtitle: '100 पिशव्या @ ₹380 = ₹38,000 · ₹800 जादा थांबा · ₹35,000 खर्च व भाड्यांनंतर +₹2,200 वाचले',
      },
      return_godown: {
        title: '100 पिशव्या गोदामात परत आणा',
        subtitle: 'तुमच्या साठ्यात परत · -₹1,200 परतीचे भाडे',
      },
      return_patil: {
        title: 'पाटील ट्रेडर्सला 100 पिशव्या परत करा',
        subtitle: 'पाटील ट्रेडर्स + संतोष ट्रान्सपोर्टचा होकार हवा · -₹2,500 भाडे',
      },
      hold_buyer: {
        title: 'रमेशला 500 पिशव्यांवरच ठेवा',
        subtitle: 'जुन्या अटी कायम · ₹0 जादा भाडे',
      },
    },
    sureshYesBtn: 'सुरेश हो',
    patilYesBtn: 'पाटील हो',
    driverYesBtn: 'ड्रायव्हर हो',
    return100Bags: '100 पिशव्या परत',
    orderWord: 'ऑर्डर',
    purchaseWord: 'खरेदी',
    linkWord: 'लिंक',
    godownWord: 'गोदाम',
    stateLabels: {
      Draft: 'मसुदा',
      offered: 'पाठवले',
      agreed: 'मान्य',
      'change waiting': 'बदल प्रतीक्षेत',
      'Not sent': 'पाठवले नाही',
      'on the way': 'रस्त्यात',
      'part received': 'अंशतः मिळाले',
      received: 'मिळाले',
      disputed: 'वादग्रस्त',
      'Not due': 'येणे नाही',
      due: 'येणे बाकी',
      'part paid': 'अंशतः भरले',
      paid: 'पूर्ण भरले',
    },
  },
};
