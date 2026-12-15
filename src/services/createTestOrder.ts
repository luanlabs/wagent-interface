import { API_URL } from '@/config/env';
import { Pages } from '@/constants/pages';
import { IApiRes } from '@/constants/types';
import { TestOrder } from '@/types/orders/TestOrder';

const createTestOrder = async (apiKey: string): Promise<TestOrder> => {
  const unitAmount = 10_000_000;
  const count = 2;
  const fallbackMessage = 'Could not create a test order. Please try again.';

  const response = await fetch(`${API_URL.replace(/\/$/, '')}/orders`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', apikey: apiKey },
    body: JSON.stringify({
      amount: String(unitAmount * count),
      currency: 'usd',
      redirectUrl: new URL(Pages.DASHBOARD, window.location.origin).href,
      products: [{ name: 'Test Product', count, amount: String(unitAmount) }],
    }),
  });

  const data: IApiRes<TestOrder> = await response.json().catch(() => {
    throw new Error(fallbackMessage);
  });

  if (!response.ok || !data?.result?.url) {
    throw new Error(typeof data?.message === 'string' ? data.message : fallbackMessage);
  }

  return data.result;
};

export default createTestOrder;
