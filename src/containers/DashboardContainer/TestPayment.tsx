import { useState } from 'react';

import CCard from '@/components/CCard';
import CModal from '@/components/CModal';
import CButton from '@/components/CButton';
import { IUserInfo } from '@/constants/types';
import { TestOrder } from '@/types/orders/TestOrder';
import createTestOrder from '@/services/createTestOrder';

const TestPayment = ({ apiKey, tokens }: Pick<IUserInfo, 'apiKey' | 'tokens'>): React.JSX.Element => {
  const [order, setOrder] = useState<TestOrder | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const hasXlm = tokens.some((token) => token?.symbol.toLowerCase() === 'xlm');

  return (
    <CCard className="mb-[15px] px-4 py-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-medium text-darkBlue">Test Payment</h2>
          <p className="text-sm text-cadetBlue">
            Test Product · 2 × $1.00 · $2.00 subtotal · Pay with XLM
          </p>
        </div>
        <CButton
          className="sm:w-auto sm:px-4"
          type="button"
          variant="confirm"
          text={isLoading ? 'Creating Test Order…' : 'Create Test Payment'}
          onClick={async (): Promise<void> => {
            setIsLoading(true);
            setError('');

            try {
              setOrder(await createTestOrder(apiKey));
            } catch (cause) {
              setError(
                cause instanceof Error ? cause.message : 'Could not create a test order. Please try again.',
              );
            } finally {
              setIsLoading(false);
            }
          }}
          disabled={!apiKey || !hasXlm || isLoading || Boolean(order)}
        />
      </div>
      {!hasXlm && (
        <p className="mt-3 text-sm text-cadetBlue">Enable XLM in Settings to create a test payment.</p>
      )}
      {error && (
        <p role="alert" className="mt-3 text-sm text-red-700">
          {error}
        </p>
      )}
      {order && (
        <CModal title="Test Order Created" isOpen onClose={(): void => setOrder(null)}>
          <div role="dialog" aria-modal="true" aria-label="Test Order Created" className="space-y-4">
            <p className="text-cadetBlue">
              Your test order is ready. Select XLM at checkout to pay. Standard fees apply.
            </p>
            <div className="flex flex-wrap gap-2">
              <CButton
                className="flex-1"
                type="button"
                variant="outline"
                text="Close"
                onClick={(): void => setOrder(null)}
              />
              <a
                href={order.url}
                className="flex-1 whitespace-nowrap rounded-lg bg-darkGreen px-4 py-2 text-center text-white transition hover:bg-darkGreen/90"
              >
                Go to Payment
              </a>
            </div>
          </div>
        </CModal>
      )}
    </CCard>
  );
};

export default TestPayment;
