export const formatINR = (amount: number | string | null | undefined): string =>
  '₹' + Number(amount || 0).toLocaleString('en-IN');

export interface ParsedQuickOrder {
  product: string;
  quantity: number;
  rate: number;
  deliveryDate: string;
}

export const parseQuickOrderText = (text: string): ParsedQuickOrder => {
  const trimmed = (text || '').trim();
  if (!trimmed) {
    return {
      product: 'Cement bags',
      quantity: 100,
      rate: 350,
      deliveryDate: 'Friday',
    };
  }
  const qtyMatch = trimmed.match(/(\d+)\s*(bags|bag|units|tons|kg|boxes|bundles)?/i);
  const rateMatch = trimmed.match(/(?:₹|rs\.?|inr|@|at)\s*(\d+)/i);
  let delivery = 'Friday';
  if (/monday/i.test(trimmed)) delivery = 'Monday';
  else if (/tuesday/i.test(trimmed)) delivery = 'Tuesday';
  else if (/wednesday/i.test(trimmed)) delivery = 'Wednesday';
  else if (/thursday/i.test(trimmed)) delivery = 'Thursday';
  else if (/friday/i.test(trimmed)) delivery = 'Friday';
  else if (/saturday/i.test(trimmed)) delivery = 'Saturday';
  else if (/sunday/i.test(trimmed)) delivery = 'Sunday';
  else if (/tomorrow/i.test(trimmed)) delivery = 'Tomorrow';

  let product = 'Cement bags';
  if (/steel|tmt/i.test(trimmed)) product = 'TMT Steel bars';
  else if (/sand/i.test(trimmed)) product = 'River sand';
  else if (/brick/i.test(trimmed)) product = 'Fly ash bricks';
  else if (/cement/i.test(trimmed)) product = 'Cement bags';

  const quantity = qtyMatch ? Math.max(1, parseInt(qtyMatch[1], 10)) : 100;
  const rate = rateMatch ? Math.max(1, parseInt(rateMatch[1], 10)) : 350;

  return { product, quantity, rate, deliveryDate: delivery };
};
