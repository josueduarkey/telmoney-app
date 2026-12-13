import { ApiError, errorMessage, isNotLinked, isUnauthorized } from '../errors';

describe('api errors', () => {
  it('detects the not linked response', () => {
    expect(isNotLinked(new ApiError(404, 'Conecta tu WhatsApp primero.'))).toBe(true);
    expect(isNotLinked(new ApiError(404, 'No existe.'))).toBe(false);
  });

  it('detects expired sessions', () => {
    expect(isUnauthorized(new ApiError(401, 'Sesión vencida.'))).toBe(true);
  });

  it('uses the server message or a connection hint', () => {
    expect(errorMessage(new ApiError(422, 'Monto inválido.', 'monto'))).toBe('Monto inválido.');
    expect(errorMessage(new TypeError('Network request failed'))).toBe('Revisa tu conexión e intenta de nuevo.');
  });
});
