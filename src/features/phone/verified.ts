import type { useUser } from '@clerk/expo';

export type ClerkUser = ReturnType<typeof useUser>['user'];

/**
 * Telmoney needs a number it can trust. Turning this off lets people skip the step: Apple asks that personal data not be
 * required unless the app needs it to work (guideline 5.1.1(v)).
 */
export const PHONE_REQUIRED = true;

export const verifiedPhone = (user: ClerkUser) =>
  user?.phoneNumbers.find((phone) => phone.verification?.status === 'verified') ?? null;
