import { isClerkAPIResponseError } from '@clerk/expo';

const NOT_FOUND = 'form_identifier_not_found';

export function clerkErrorCode(error: unknown) {
  return isClerkAPIResponseError(error) ? error.errors[0]?.code : undefined;
}

export const isUnknownIdentifier = (error: unknown) => clerkErrorCode(error) === NOT_FOUND;

export function clerkErrorMessage(error: unknown) {
  if (isClerkAPIResponseError(error)) {
    const first = error.errors[0];
    return first?.longMessage ?? first?.message ?? 'No pudimos continuar.';
  }
  return 'No pudimos continuar. Revisa tu conexión.';
}
