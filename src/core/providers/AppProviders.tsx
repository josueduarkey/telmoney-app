import { ClerkProvider } from '@clerk/expo';
import { tokenCache } from '@clerk/expo/token-cache';
import { QueryClientProvider } from '@tanstack/react-query';
import type { ReactNode } from 'react';

import { AuthBridge } from '../auth/AuthBridge';
import { env } from '../config/env';
import { queryClient } from '../query/client';

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <ClerkProvider publishableKey={env.clerkPublishableKey} tokenCache={tokenCache}>
      <QueryClientProvider client={queryClient}>
        <AuthBridge />
        {children}
      </QueryClientProvider>
    </ClerkProvider>
  );
}
