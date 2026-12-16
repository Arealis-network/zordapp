import type { Counterparty, DraftOrder, Order } from '../types/zord';

const API_BASE_URL =
  (import.meta as unknown as { env?: Record<string, string> }).env?.VITE_API_BASE_URL ||
  'http://localhost:8080/api/v1';

export interface ApiResponse<T> {
  data: T;
  ok: boolean;
  status: number;
}

/**
 * Placeholder typed HTTP client ready for future Go backend integration.
 * Currently unused by the interactive prototype state in ZordContext.
 */
class ZordApiClient {
  private readonly baseUrl: string;

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl;
  }

  private async request<T>(path: string, init?: RequestInit): Promise<ApiResponse<T>> {
    const response = await fetch(`${this.baseUrl}${path}`, {
      headers: {
        'Content-Type': 'application/json',
        ...init?.headers,
      },
      ...init,
    });

    if (!response.ok) {
      throw new Error(`API request failed (${response.status}): ${path}`);
    }

    const data = (await response.json()) as T;
    return { data, ok: response.ok, status: response.status };
  }

  getOrders(): Promise<ApiResponse<Order[]>> {
    return this.request<Order[]>('/orders');
  }

  createOrder(draft: DraftOrder): Promise<ApiResponse<Order>> {
    return this.request<Order>('/orders', {
      method: 'POST',
      body: JSON.stringify(draft),
    });
  }

  getSharedOrderByToken(shareToken: string): Promise<ApiResponse<Order>> {
    return this.request<Order>(`/r/${encodeURIComponent(shareToken)}`);
  }

  requestRecipientOtp(shareToken: string, phone: string): Promise<ApiResponse<{ sent: boolean }>> {
    return this.request<{ sent: boolean }>(`/r/${encodeURIComponent(shareToken)}/otp`, {
      method: 'POST',
      body: JSON.stringify({ phone }),
    });
  }

  verifyRecipientOtp(shareToken: string, phone: string, code: string): Promise<ApiResponse<{ verified: boolean }>> {
    return this.request<{ verified: boolean }>(`/r/${encodeURIComponent(shareToken)}/verify`, {
      method: 'POST',
      body: JSON.stringify({ phone, code }),
    });
  }

  getCounterparties(): Promise<ApiResponse<Counterparty[]>> {
    return this.request<Counterparty[]>('/counterparties');
  }
}

export const apiClient = new ZordApiClient(API_BASE_URL);
