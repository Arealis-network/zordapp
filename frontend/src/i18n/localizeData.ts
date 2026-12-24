import { Activity, Language, Order } from '../types/zord';

export const localizeExtractionStep = (index: number, lang: Language): string => {
  const steps: Record<Language, string[]> = {
    en: [
      'Reading order details & document...',
      'Matching buyer & supplier...',
      'Checking quantity, rate & delivery...',
      'Preparing your order...',
    ],
    hi: [
      'ऑर्डर विवरण और दस्तावेज़ पढ़ रहे हैं...',
      'खरीदार और सप्लायर का मिलान कर रहे हैं...',
      'मात्रा, दर और डिलीवरी जांच रहे हैं...',
      'आपका ऑर्डर तैयार कर रहे हैं...',
    ],
    mr: [
      'ऑर्डर तपशील आणि कागदपत्र वाचत आहोत...',
      'खरेदीदार व पुरवठादार जुळवत आहोत...',
      'प्रमाण, दर आणि डिलिव्हरी तपासत आहोत...',
      'तुमची ऑर्डर तयार करत आहोत...',
    ],
  };
  const list = steps[lang] || steps.en;
  return list[index] ?? list[0];
};

export const localizeUnit = (unit: string, lang: Language): string => {
  if (lang === 'en') return unit;
  const map: Record<Language, Record<string, string>> = {
    en: {},
    hi: { bags: 'बैग', bundles: 'बंडल', units: 'यूनिट' },
    mr: { bags: 'पिशव्या', bundles: 'बंडल', units: 'युनिट्स' },
  };
  return map[lang][unit.toLowerCase()] || unit;
};

export const localizeProduct = (product: string, lang: Language): string => {
  if (lang === 'en') return product;
  const map: Record<Language, Record<string, string>> = {
    en: {},
    hi: {
      'Cement bags': 'सीमेंट बैग',
      'TMT Steel bars (12mm)': 'TMT स्टील बार (12mm)',
      'TMT Steel bars': 'TMT स्टील बार',
      'River sand': 'नदी की रेत',
      'Fly ash bricks': 'फ्लाई ऐश ईंटें',
    },
    mr: {
      'Cement bags': 'सिमेंट पिशव्या',
      'TMT Steel bars (12mm)': 'TMT स्टील बार (12mm)',
      'TMT Steel bars': 'TMT स्टील बार',
      'River sand': 'नदीची वाळू',
      'Fly ash bricks': 'फ्लाय अॅश विटा',
    },
  };
  return map[lang][product] || product;
};

export const localizeDeliveryDate = (date: string, lang: Language): string => {
  if (lang === 'en') return date;
  const map: Record<Language, Record<string, string>> = {
    en: {},
    hi: {
      Friday: 'शुक्रवार',
      Monday: 'सोमवार',
      Tuesday: 'मंगलवार',
      Wednesday: 'बुधवार',
      Thursday: 'गुरुवार',
      Saturday: 'शनिवार',
      Sunday: 'रविवार',
      Tomorrow: 'कल',
      'Next Monday': 'अगला सोमवार',
    },
    mr: {
      Friday: 'शुक्रवार',
      Monday: 'सोमवार',
      Tuesday: 'मंगळवार',
      Wednesday: 'बुधवार',
      Thursday: 'गुरुवार',
      Saturday: 'शनिवार',
      Sunday: 'रविवार',
      Tomorrow: 'उद्या',
      'Next Monday': 'पुढील सोमवार',
    },
  };
  return map[lang][date] || date;
};

export const localizePaymentTerms = (terms: string, lang: Language): string => {
  if (lang === 'en') return terms;
  if (terms === 'Within 7 days of delivery') {
    return lang === 'hi' ? 'डिलीवरी के 7 दिनों के भीतर' : 'डिलिव्हरीनंतर 7 दिवसांच्या आत';
  }
  if (terms === '50% advance, balance on delivery') {
    return lang === 'hi' ? '50% एडवांस, बाकी डिलीवरी पर' : '50% आगाऊ, उर्वरित डिलिव्हरीवर';
  }
  return terms;
};

export const localizeTimeLabel = (time: string, lang: Language): string => {
  if (lang === 'en') return time;
  const map: Record<Language, Record<string, string>> = {
    en: {},
    hi: {
      'Just now': 'अभी',
      '2h ago': '2 घंटे पहले',
      Yesterday: 'कल',
      Mon: 'सोम',
    },
    mr: {
      'Just now': 'आत्ताच',
      '2h ago': '2 तासांपूर्वी',
      Yesterday: 'काल',
      Mon: 'सोम',
    },
  };
  return map[lang][time] || time;
};

export const localizeNextAction = (order: Order, lang: Language): string => {
  if (lang === 'en') return order.nextActionText;
  const u = localizeUnit(order.unit, lang);
  if (order.status === 'change_proposed' && order.pendingProposal) {
    return lang === 'hi'
      ? `प्रस्तावित मात्रा बदलाव की समीक्षा करें (${order.pendingProposal.oldValue} → ${order.pendingProposal.newValue} ${u})`
      : `प्रस्तावित प्रमाण बदलाचे पुनरावलोकन करा (${order.pendingProposal.oldValue} → ${order.pendingProposal.newValue} ${u})`;
  }
  if (order.status === 'locked_pending_recipient') {
    return lang === 'hi'
      ? `पुष्टि के लिए ${order.counterpartyName} के साथ लिंक साझा करें`
      : `पुष्टीसाठी ${order.counterpartyName} सोबत लिंक शेअर करा`;
  }
  if (order.status === 'in_delivery') {
    return lang === 'hi'
      ? 'बाकी डिलीवरी की पुष्टि के लिए सप्लायर का इंतज़ार है।'
      : 'उरलेल्या डिलिव्हरीच्या पुष्टीसाठी पुरवठादाराची प्रतीक्षा आहे.';
  }
  if (order.status === 'completed') {
    return lang === 'hi' ? 'ऑर्डर पूरा हो गया।' : 'ऑर्डर पूर्ण झाली.';
  }
  return lang === 'hi'
    ? 'दोनों पक्षों द्वारा स्वीकृत। डिलीवरी अपडेट के लिए तैयार।'
    : 'दोन्ही पक्षांनी मान्य केले. डिलिव्हरी अपडेटसाठी तयार.';
};

export const localizeActivity = (
  act: Activity,
  lang: Language
): { title: string; subtitle: string; time: string } => {
  if (lang === 'en') return { title: act.title, subtitle: act.subtitle, time: act.time };

  if (act.id === 'act-1') {
    return lang === 'hi'
      ? {
          title: 'Shree Steel & Infra द्वारा बदलाव का प्रस्ताव',
          subtitle: 'मात्रा 50 → 45 बंडल · देखने के लिए टैप करें',
          time: localizeTimeLabel(act.time, lang),
        }
      : {
          title: 'Shree Steel & Infra कडून बदलाचा प्रस्ताव',
          subtitle: 'प्रमाण 50 → 45 बंडल · पाहण्यासाठी टॅप करा',
          time: localizeTimeLabel(act.time, lang),
        };
  }
  if (act.id === 'act-2') {
    return lang === 'hi'
      ? {
          title: 'ABC Traders द्वारा 60 बैग डिलीवर किए गए',
          subtitle: '40 बैग बाकी · डिलीवरी के बाद ₹14,000 बकाया',
          time: localizeTimeLabel(act.time, lang),
        }
      : {
          title: 'ABC Traders कडून 60 पिशव्या डिलिव्हर',
          subtitle: '40 पिशव्या शिल्लक · डिलिव्हरीनंतर ₹14,000 थकबाकी',
          time: localizeTimeLabel(act.time, lang),
        };
  }
  if (act.id === 'act-3') {
    return lang === 'hi'
      ? {
          title: 'दोनों व्यापारों द्वारा स्वीकृत',
          subtitle: '100 सीमेंट बैग @ ₹350 · ZRD-104',
          time: localizeTimeLabel(act.time, lang),
        }
      : {
          title: 'दोन्ही व्यवसायांनी मान्य केले',
          subtitle: '100 सिमेंट पिशव्या @ ₹350 · ZRD-104',
          time: localizeTimeLabel(act.time, lang),
        };
  }
  return {
    title: act.title,
    subtitle: act.subtitle,
    time: localizeTimeLabel(act.time, lang),
  };
};

export const localizeHistoryTitle = (title: string, lang: Language): string => {
  if (lang === 'en') return title;
  if (title.includes('Order created by')) {
    return lang === 'hi'
      ? 'Rahul Enterprises द्वारा ऑर्डर बनाया गया'
      : 'Rahul Enterprises ने ऑर्डर तयार केली';
  }
  if (title.includes('Confirmed by both')) {
    return lang === 'hi' ? 'दोनों व्यापारों द्वारा स्वीकृत' : 'दोन्ही व्यवसायांनी मान्य केले';
  }
  if (title.startsWith('60 bags delivered')) {
    return lang === 'hi'
      ? '60 बैग डिलीवर · ₹21,000 भुगतान'
      : '60 पिशव्या डिलिव्हर · ₹21,000 भरले';
  }
  if (title.startsWith('Change proposed:')) {
    return lang === 'hi'
      ? title.replace('Change proposed:', 'बदलाव का प्रस्ताव:').replace('bundles', 'बंडल').replace('bags', 'बैग')
      : title.replace('Change proposed:', 'बदलाचा प्रस्ताव:').replace('bundles', 'बंडल').replace('bags', 'पिशव्या');
  }
  return title;
};
