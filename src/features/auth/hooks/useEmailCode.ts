import { useSignIn, useSignUp } from '@clerk/expo';
import { useState } from 'react';

import { clerkErrorMessage, isUnknownIdentifier } from '../errors';

type Step = 'email' | 'code';
type Flow = 'sign-in' | 'sign-up';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function useEmailCode() {
  const { signIn } = useSignIn();
  const { signUp } = useSignUp();
  const [step, setStep] = useState<Step>('email');
  const [flow, setFlow] = useState<Flow>('sign-in');
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const run = async (task: () => Promise<void>) => {
    setBusy(true);
    setError(null);
    try {
      await task();
    } finally {
      setBusy(false);
    }
  };

  const sendCode = () =>
    run(async () => {
      const emailAddress = email.trim().toLowerCase();
      if (!EMAIL.test(emailAddress)) {
        setError('Escribe un correo válido, como nombre@correo.com.');
        return;
      }
      const attempt = await signIn.emailCode.sendCode({ emailAddress });
      if (!attempt.error) {
        setFlow('sign-in');
        setStep('code');
        return;
      }
      if (!isUnknownIdentifier(attempt.error)) {
        setError(clerkErrorMessage(attempt.error));
        return;
      }
      const created = await signUp.create({ emailAddress });
      const sent = created.error ?? (await signUp.verifications.sendEmailCode()).error;
      if (sent) {
        setError(clerkErrorMessage(sent));
        return;
      }
      setFlow('sign-up');
      setStep('code');
    });

  const verify = (code: string) =>
    run(async () => {
      const result =
        flow === 'sign-in'
          ? (await signIn.emailCode.verifyCode({ code })).error ?? (await signIn.finalize()).error
          : (await signUp.verifications.verifyEmailCode({ code })).error ?? (await signUp.finalize()).error;
      if (result) setError(clerkErrorMessage(result));
    });

  const restart = () => {
    setStep('email');
    setError(null);
  };

  return { step, email, setEmail, error, busy, sendCode, verify, restart };
}
