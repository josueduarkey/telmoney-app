import { useUser } from '@clerk/expo';
import { useEffect, useState } from 'react';

import { clerkErrorCode, clerkErrorMessage } from '@/features/auth';
import { toE164 } from '@/lib/phone';

type Step = 'number' | 'code';

/** Seconds before another SMS can be asked for. */
const RESEND_AFTER = 30;

const messages: Record<string, string> = {
  form_identifier_exists: 'Ese número ya está en otra cuenta de Telmoney.',
  form_param_format_invalid: 'Ese número no parece válido. Revisa los dígitos.',
  form_code_incorrect: 'Ese código no es correcto.',
  verification_expired: 'El código venció. Pide otro.',
  verification_failed: 'Demasiados intentos. Pide otro código.',
  too_many_requests: 'Pediste muchos códigos seguidos. Espera un momento.',
  session_reverification_required: 'Por seguridad, cierra sesión, vuelve a entrar y confirma tu celular.',
};

const describe = (cause: unknown) => messages[clerkErrorCode(cause) ?? ''] ?? clerkErrorMessage(cause);

/** Adds a phone to the Clerk account and confirms it with the code Clerk sends by SMS. */
export function usePhoneVerification() {
  const { user } = useUser();
  const [step, setStep] = useState<Step>('number');
  const [number, setNumber] = useState('');
  const [code, setCode] = useState('');
  const [phoneId, setPhoneId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [wait, setWait] = useState(0);

  useEffect(() => {
    if (wait <= 0) return;
    const timer = setTimeout(() => setWait((left) => left - 1), 1000);
    return () => clearTimeout(timer);
  }, [wait]);

  const run = async (task: () => Promise<void>) => {
    setBusy(true);
    setError(null);
    try {
      await task();
    } catch (cause) {
      setError(describe(cause));
    } finally {
      setBusy(false);
    }
  };

  const phoneOf = (id: string | null) => user?.phoneNumbers.find((phone) => phone.id === id);

  const sendCode = () =>
    run(async () => {
      if (!user) return;
      const e164 = toE164(number);
      if (!e164) {
        setError('Escribe tu número de 8 dígitos, o el código de país con + si no es de El Salvador.');
        return;
      }
      // A number added before and never confirmed is reused, so trying again does not fail as taken.
      const phone = user.phoneNumbers.find((item) => item.phoneNumber === e164) ?? (await user.createPhoneNumber({ phoneNumber: e164 }));
      await phone.prepareVerification();
      setPhoneId(phone.id);
      setCode('');
      setStep('code');
      setWait(RESEND_AFTER);
    });

  const resend = () =>
    run(async () => {
      const phone = phoneOf(phoneId);
      if (!phone) return setStep('number');
      await phone.prepareVerification();
      setWait(RESEND_AFTER);
    });

  const confirm = () =>
    run(async () => {
      const phone = phoneOf(phoneId);
      if (!user || !phone) return setStep('number');
      if (code.trim().length < 6) {
        setError('El código tiene 6 dígitos.');
        return;
      }
      const result = await phone.attemptVerification({ code: code.trim() });
      if (result.verification.status !== 'verified') {
        setError('Ese código no es correcto.');
        return;
      }
      if (!user.primaryPhoneNumberId) await user.update({ primaryPhoneNumberId: result.id });
      await user.reload();
    });

  const changeNumber = () => {
    setStep('number');
    setCode('');
    setError(null);
  };

  return { step, number, setNumber, code, setCode, error, busy, wait, sendCode, resend, confirm, changeNumber, e164: toE164(number) };
}
