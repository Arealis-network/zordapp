import { Order } from '../types/zord';

const ORDERS_STORAGE_KEY = 'zord_orders_v1';

/**
 * Resolve the base URL for generated share links.
 * Prefers VITE_APP_BASE_URL when configured, otherwise uses the live browser origin.
 */
export const getAppBaseUrl = (): string => {
  const envUrl = (import.meta as unknown as { env?: Record<string, string> }).env?.VITE_APP_BASE_URL?.trim();
  if (envUrl) {
    return envUrl.replace(/\/+$/, '');
  }
  if (typeof window !== 'undefined' && window.location?.origin) {
    const cleanPath = window.location.pathname
      .replace(/\/index\.html$/i, '')
      .replace(/\/r\/.*$/i, '')
      .replace(/\/+$/, '');
    return `${window.location.origin}${cleanPath}`;
  }
  return 'https://zord.app';
};

/**
 * Encode a minimal Order tuple into a URL-safe Base64 string (UTF-8 safe)
 * to keep cross-device share links short.
 */
export const encodeOrderPayload = (order: Order): string => {
  try {
    const compact: (string | number)[] = [
      order.id,
      order.code,
      order.counterpartyId,
      order.counterpartyName,
      order.product,
      order.quantity,
      order.unit,
      order.rate,
      order.deliveryDate,
      order.paymentTerms,
    ];
    if (order.evidence[0]?.name) {
      compact.push(order.evidence[0].name);
    }
    const json = JSON.stringify(compact);
    const bytes = new TextEncoder().encode(json);
    let binary = '';
    for (let i = 0; i < bytes.length; i += 1) {
      binary += String.fromCharCode(bytes[i]);
    }
    return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  } catch {
    return '';
  }
};

/**
 * Decode an Order snapshot from the `?d=` query parameter (supports compact array and legacy object formats).
 */
export const decodeOrderPayload = (encoded: string, fallbackShareLink = ''): Order | null => {
  try {
    const padded = encoded.replace(/-/g, '+').replace(/_/g, '/');
    const padLength = (4 - (padded.length % 4)) % 4;
    const binary = atob(padded + '='.repeat(padLength));
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i += 1) {
      bytes[i] = binary.charCodeAt(i);
    }
    const json = new TextDecoder().decode(bytes);
    const parsed = JSON.parse(json) as unknown;

    if (Array.isArray(parsed) && parsed.length >= 10) {
      const [
        id,
        code,
        counterpartyId,
        cpName,
        product,
        quantity,
        unit,
        rate,
        deliveryDate,
        paymentTerms,
        evidenceName,
      ] = parsed as [string, string, string, string, string, number, string, number, string, string, string?];

      if (!id || !code || !product || typeof quantity !== 'number' || typeof rate !== 'number') {
        return null;
      }

      const counterpartyName = cpName || 'Counterparty';
      const total = quantity * rate;

      return {
        id,
        code,
        buyerName: 'Rahul Enterprises',
        counterpartyId,
        counterpartyName,
        product,
        quantity,
        unit: unit || 'bags',
        rate,
        total,
        deliveryDate,
        paymentTerms,
        version: 1,
        lockedVersion: 1,
        mutuallyAccepted: false,
        status: 'locked_pending_recipient',
        statusLabel: 'Version 1 locked · Awaiting confirmation',
        nextActionText: `Share link with ${counterpartyName} to confirm`,
        deliveredQty: 0,
        paidAmount: 0,
        pendingProposal: null,
        shareLink: fallbackShareLink,
        deliveries: [],
        payments: [],
        evidence: evidenceName
          ? [
              {
                id: 'ev-1',
                name: evidenceName,
                type: 'Source Document',
                uploadedBy: 'Rahul Enterprises',
                time: 'Just now',
              },
            ]
          : [],
        history: [
          {
            id: 'h-1',
            version: 1,
            title: 'Version 1 locked by Rahul Enterprises',
            time: 'Just now',
            immutable: true,
          },
        ],
        questions: [],
      };
    }

    const obj = parsed as Partial<Order>;
    if (
      !obj ||
      typeof obj.id !== 'string' ||
      typeof obj.code !== 'string' ||
      typeof obj.product !== 'string' ||
      typeof obj.quantity !== 'number' ||
      typeof obj.rate !== 'number'
    ) {
      return null;
    }
    return {
      ...(obj as Order),
      shareLink: obj.shareLink || fallbackShareLink,
    };
  } catch {
    return null;
  }
};

/**
 * Build a shareable `/?r=:token` URL using the active domain and subpath.
 * Using a query parameter avoids 404s on static hosts like GitHub Pages.
 */
export const buildShareUrl = (token: string, order?: Order): string => {
  const cleanToken = token.toLowerCase().replace(/^\/+|\/+$/g, '');
  const baseUrl = `${getAppBaseUrl()}/?r=${encodeURIComponent(cleanToken)}`;
  if (!order) return baseUrl;
  const encoded = encodeOrderPayload(order);
  return encoded ? `${baseUrl}&d=${encoded}` : baseUrl;
};

/**
 * Extract the share token from `?r=:token`, `#/r/:token`, or `/r/:token`.
 */
export const extractShareToken = (pathname: string, search = '', hash = ''): string | null => {
  const queryToken = new URLSearchParams(search).get('r')?.trim();
  if (queryToken) return queryToken.toLowerCase();

  if (hash.startsWith('#/r/')) {
    const hashToken = hash.slice(4).split(/[/?#]/)[0]?.trim();
    if (hashToken) return hashToken.toLowerCase();
  }

  const markerIndex = pathname.indexOf('/r/');
  if (markerIndex !== -1) {
    const pathToken = pathname.slice(markerIndex + 3).split('/')[0]?.trim();
    if (pathToken) return pathToken.toLowerCase();
  }

  return null;
};

/**
 * Match an order in memory by its share token or order code.
 */
export const findOrderByShareToken = (orders: Order[], token: string): Order | undefined => {
  const normalized = token.toLowerCase();
  return orders.find((o) => {
    if (o.code.toLowerCase() === normalized) return true;
    try {
      const parsed = new URL(o.shareLink, 'https://zord.app');
      if (parsed.searchParams.get('r')?.toLowerCase() === normalized) return true;
      const path = parsed.pathname.toLowerCase();
      return path === `/r/${normalized}` || path.endsWith(`/r/${normalized}`);
    } catch {
      return o.shareLink.toLowerCase().includes(normalized);
    }
  });
};

export const loadStoredOrders = (fallback: Order[]): Order[] => {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(ORDERS_STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? (parsed as Order[]) : fallback;
  } catch {
    return fallback;
  }
};

export const saveStoredOrders = (orders: Order[]): void => {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
  } catch {
    // Ignore quota or private-browsing storage errors
  }
};
