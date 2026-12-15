import Cookies from 'js-cookie';
import { useEffect, useState } from 'react';
import { useBlux } from '@bluxcc/react';

import { Pages } from '@/constants/pages';
import authRequest from '@/services/authRequest';
import { readBluxSessionToken } from '@/utils/bluxAuth';
import { MODAL_CLOSE_DURATION_MS } from '@/constants/values';
import { ErrorMsg, HttpStatusCode } from '@/constants/types';

type UseBluxWagentAuthOptions = {
  remember?: boolean;
};

const persistToken = (token: string, remember: boolean) => {
  const cookieOptions = {
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax' as const,
  };

  if (remember) {
    Cookies.set('token', token, { ...cookieOptions, expires: 365 });
    return;
  }

  Cookies.set('token', token, cookieOptions);
};

const messageFrom = (error: unknown) => {
  if (typeof error === 'string' && error.trim()) {
    return error.replace(/^BLUX:\s*/, '');
  }

  if (error instanceof Error && error.message) {
    return error.message.replace(/^BLUX:\s*/, '');
  }

  const data = (error as { data?: { error?: { message?: string } } } | undefined)?.data;
  if (data?.error?.message) {
    return data.error.message;
  }

  return ErrorMsg.AUTH_FAILED;
};

const useBluxWagentAuth = ({ remember = true }: UseBluxWagentAuthOptions = {}) => {
  const { login, isReady, isAuthenticated, user } = useBlux();
  const [isBusy, setIsBusy] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    if (!isOpen) return;

    const timer = setTimeout(() => setIsOpen(false), MODAL_CLOSE_DURATION_MS);
    return () => clearTimeout(timer);
  }, [isOpen]);

  const handleCloseModal = () => {
    setIsOpen(false);
  };

  const authenticate = async () => {
    if (!isReady || isBusy) {
      return;
    }

    setIsBusy(true);

    try {
      const sessionUser = isAuthenticated && user?.address ? user : await login();
      const bluxToken = readBluxSessionToken();

      if (!bluxToken) {
        throw new Error('Blux did not return a session. Try signing in again.');
      }

      const connectedWalletAddress =
        sessionUser.authMethod === 'wallet' ? sessionUser.address : undefined;

      const { data, response: apiResponse } = await authRequest(bluxToken, connectedWalletAddress);
      const token = (data.result as { token?: string } | undefined)?.token;

      if (!token || apiResponse.status !== HttpStatusCode.OK) {
        throw new Error(ErrorMsg.AUTH_FAILED);
      }

      persistToken(token, remember);
      // A document navigation makes middleware check the new session cookie.
      window.location.replace(Pages.DASHBOARD);
    } catch (error: unknown) {
      const status = (error as { response?: { status?: number } } | undefined)?.response?.status;
      let message =
        error instanceof TypeError
          ? 'Could not reach Wagent. Please try again.'
          : messageFrom(error);

      if (status === HttpStatusCode.BadRequest) {
        message = ErrorMsg.INVALID_CREDENTIALS;
      } else if (
        status === HttpStatusCode.BadGateway ||
        status === HttpStatusCode.ServiceUnavailable
      ) {
        message = ErrorMsg.BLUX_UNAVAILABLE;
      } else if (status === HttpStatusCode.InternalServerError) {
        message = ErrorMsg.SERVER_ERROR;
      } else if (!message || message === ErrorMsg.AUTH_FAILED) {
        message = status === HttpStatusCode.Unauthorized ? ErrorMsg.WALLET_NOT_VERIFIED : message;
      }

      setErrorMessage(message);
      setIsOpen(true);
      setIsBusy(false);
    }
  };

  return {
    authenticate,
    isReady,
    isBusy,
    isOpen,
    errorMessage,
    handleCloseModal,
  };
};

export default useBluxWagentAuth;
