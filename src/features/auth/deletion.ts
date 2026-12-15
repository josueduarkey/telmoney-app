/** The data is already gone and only the login is left; trying again finishes the job. */
export class AccessNotDeletedError extends Error {
  constructor(readonly reason: unknown) {
    super('Tus datos ya se borraron, pero falta borrar tu acceso. Intenta de nuevo.');
    this.name = 'AccessNotDeletedError';
  }
}

type Steps = { deleteData: () => Promise<unknown>; deleteAccess: () => Promise<unknown> };

/** Data first: without the login there is no session left to ask the server to erase anything. */
export async function eraseAccount({ deleteData, deleteAccess }: Steps) {
  await deleteData();
  try {
    await deleteAccess();
  } catch (reason) {
    throw new AccessNotDeletedError(reason);
  }
}
