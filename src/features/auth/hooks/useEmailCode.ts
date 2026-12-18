import { useSignIn, useSignUp } from '@clerk/expo';
import { useState } from 'react';

import { clerkErrorMessage, isUnknownIdentifier } from '../errors';

type Step = 'email' | 'password' | 'code';
type Flow = 'sign-in' | 'sign-up';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MIN_PASSWORD = 8;

const pendingSignIn: Record<string, string> = {
  needs_second_factor: 'Tu cuenta tiene verificación en dos pasos. Inicia sesión en telmoney.app para completarla.',
  needs_client_trust: 'Clerk pide confirmar este dispositivo. Revisa tu correo e intenta de nuevo.',
  needs_new_password: 'Tienes que cambiar tu contraseña en telmoney.app antes de entrar.',
};

export function useEmailCode() {
  const { signIn } = useSignIn();
  const { signUp } = useSignUp();
  const [step, setStep] = useState<Step>('email');
  const [flow, setFlow] = useState<Flow>('sign-in');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const run = async (task: () => Promise<void>) => {
    setBusy(true);
    setError(null);
    try {
      await task();
    } catch (cause) {
      setError(clerkErrorMessage(cause));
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
      setFlow('sign-up');
      setStep('password');
    });

  const createAccount = () =>
    run(async () => {
      if (password.length < MIN_PASSWORD) {
        setError(`La contraseña necesita al menos ${MIN_PASSWORD} caracteres.`);
        return;
      }
      const created = await signUp.create({ emailAddress: email.trim().toLowerCase(), password });
      const failed = created.error ?? (await signUp.verifications.sendEmailCode()).error;
      if (failed) {
        setError(clerkErrorMessage(failed));
        return;
      }
      setStep('code');
    });

  const verify = (code: string) =>
    run(async () => {
      if (flow === 'sign-in') {
        const verified = await signIn.emailCode.verifyCode({ code });
        if (verified.error) return setError(clerkErrorMessage(verified.error));
        if (signIn.status !== 'complete') {
          return setError(pendingSignIn[signIn.status] ?? 'No pudimos terminar de iniciar sesión.');
        }
        const done = await signIn.finalize();
        if (done.error) setError(clerkErrorMessage(done.error));
        return;
      }
      const verified = await signUp.verifications.verifyEmailCode({ code });
      if (verified.error) return setError(clerkErrorMessage(verified.error));
      if (signUp.status !== 'complete') {
        return setError(`Falta completar tu cuenta: ${signUp.missingFields.join(', ') || 'datos pendientes'}.`);
      }
      const done = await signUp.finalize();
      if (done.error) setError(clerkErrorMessage(done.error));
    });

  const restart = () => {
    setStep('email');
    setPassword('');
    setError(null);
  };

  return { step, flow, email, setEmail, password, setPassword, error, busy, sendCode, createAccount, verify, restart };
}
