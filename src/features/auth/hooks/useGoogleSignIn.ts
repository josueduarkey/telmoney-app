import { useSSO } from '@clerk/expo';
import * as Linking from 'expo-linking';
import { useState } from 'react';

import { clerkErrorMessage } from '../errors';

export function useGoogleSignIn() {
  const { startSSOFlow } = useSSO();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const signIn = async () => {
    setBusy(true);
    setError(null);
    try {
      const { createdSessionId, setActive } = await startSSOFlow({
        strategy: 'oauth_google',
        redirectUrl: Linking.createURL('/sso-callback'),
      });
      if (createdSessionId) await setActive?.({ session: createdSessionId });
    } catch (cause) {
      setError(clerkErrorMessage(cause));
    } finally {
      setBusy(false);
    }
  };

  return { signIn, busy, error };
}
