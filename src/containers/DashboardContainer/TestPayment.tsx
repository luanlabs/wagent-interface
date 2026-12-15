import { useState } from 'react';
import toast from 'react-hot-toast';

import CButton from '@/components/CButton';
import type { IUserInfo } from '@/constants/types';
import createTestOrder from '@/services/createTestOrder';

const TestPayment = ({ apiKey, tokens }: Pick<IUserInfo, 'apiKey' | 'tokens'>): React.JSX.Element => {
  const [isLoading, setIsLoading] = useState(false);
  const hasActiveToken = tokens.some(Boolean);

  return (
    <CButton
      className="mb-[15px] sm:w-auto sm:px-4"
      type="button"
      variant="confirm"
      text="Create Test Payment"
      disabled={!apiKey || !hasActiveToken || isLoading}
      onClick={async (): Promise<void> => {
        setIsLoading(true);

        try {
          const order = await createTestOrder(apiKey);

          window.location.assign(order.url);
        } catch (cause) {
          toast.error(
            cause instanceof Error
              ? cause.message
              : 'Could not create a test order. Please try again.',
          );

          setIsLoading(false);
        }
      }}
    />
  );
};

export default TestPayment;
