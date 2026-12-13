export class ApiError extends Error {
  constructor(
    readonly status: number,
    message: string,
    readonly field?: string,
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

const NOT_LINKED = 'Conecta tu WhatsApp primero.';

export const isApiError = (error: unknown): error is ApiError => error instanceof ApiError;

export const isNotLinked = (error: unknown) => isApiError(error) && error.status === 404 && error.message === NOT_LINKED;

export const isUnauthorized = (error: unknown) => isApiError(error) && error.status === 401;

export function errorMessage(error: unknown) {
  if (isApiError(error)) return error.message;
  return 'Revisa tu conexión e intenta de nuevo.';
}
