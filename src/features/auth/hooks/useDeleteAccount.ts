import { useAuth, useSession, useUser } from '@clerk/expo';
import { useState } from 'react';

import { errorMessage, isApiError } from '@/core/api/errors';

import { deleteServerData } from '../api';
import { AccessNotDeletedError, eraseAccount } from '../deletion';
import { clerkErrorCode, clerkErrorMessage } from '../errors';

const REVERIFY = 'session_reverification_required';

const codeErrors: Record<string, string> = {
  form_code_incorrect: 'Ese código no es correcto.',
  verification_expired: 'El código venció. Pide otro.',
  verification_failed: 'Demasiados intentos. Pide otro código.',
};

const describe = (cause: unknown) => {
  if (cause instanceof AccessNotDeletedError) return cause.message;
  if (isApiError(cause)) return errorMessage(cause);
  return codeErrors[clerkErrorCode(cause) ?? ''] ?? clerkErrorMessage(cause);
};

/**
 * Clerk only deletes a login that was verified in the last minutes, so the code goes first: nothing is erased until the
 * person has proved it is them.
 */
export function useDeleteAccount() {
  const { signOut } = useAuth();
  const { session } = useSession();
  const { user } = useUser();
  const [step, setStep] = useState<'explain' | 'code'>('explain');
  const [verified, setVerified] = useState(false);
  const [sentTo, setSentTo] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const run = async (task: () => Promise<boolean>) => {
    setBusy(true);
    setError(null);
    try {
      return await task();
    } catch (cause) {
      const reason = cause instanceof AccessNotDeletedError ? cause.reason : cause;
      if (clerkErrorCode(reason) === REVERIFY) setVerified(false);
      setError(describe(cause));
      return false;
    } finally {
      setBusy(false);
    }
  };

  const fail = (message: string) => {
    setError(message);
    return false;
  };

  const sendCode = () =>
    run(async () => {
      if (!session || !user?.deleteSelfEnabled) return fail('Por ahora no se puede borrar la cuenta desde la app.');
      const verification = await session.startVerification({ level: 'first_factor' });
      const email = verification.supportedFirstFactors?.find((factor) => factor.strategy === 'email_code');
      if (email?.strategy !== 'email_code') return fail('Tu cuenta no tiene un correo al que mandarte el código.');
      await session.prepareFirstFactorVerification({ strategy: 'email_code', emailAddressId: email.emailAddressId });
      setVerified(false);
      setSentTo(email.safeIdentifier);
      setStep('code');
      return true;
    });

  const verify = (code: string) =>
    run(async () => {
      if (verified) return true;
      if (!session) return fail('Tu sesión venció. Vuelve a entrar.');
      const verification = await session.attemptFirstFactorVerification({ strategy: 'email_code', code });
      if (verification.status !== 'complete') return fail('Tu cuenta tiene verificación en dos pasos. Por ahora no se puede borrar desde la app.');
      setVerified(true);
      return true;
    });

  const erase = () =>
    run(async () => {
      if (!user) return fail('Tu sesión venció. Vuelve a entrar.');
      await eraseAccount({ deleteData: deleteServerData, deleteAccess: () => user.delete() });
      // The login no longer exists, so a failure here only means the session is already closed.
      await signOut().catch(() => undefined);
      return true;
    });

  return { step, sentTo, verified, busy, error, sendCode, verify, erase };
}
