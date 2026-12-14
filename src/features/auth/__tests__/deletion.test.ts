import { AccessNotDeletedError, eraseAccount } from '../deletion';

describe('eraseAccount', () => {
  it('erases the data before the login', async () => {
    const order: string[] = [];
    await eraseAccount({ deleteData: async () => order.push('data'), deleteAccess: async () => order.push('access') });
    expect(order).toEqual(['data', 'access']);
  });

  it('keeps the login when the data could not be erased', async () => {
    const deleteAccess = jest.fn();
    const offline = new Error('offline');
    await expect(eraseAccount({ deleteData: () => Promise.reject(offline), deleteAccess })).rejects.toBe(offline);
    expect(deleteAccess).not.toHaveBeenCalled();
  });

  it('says so when only the login is left', async () => {
    const attempt = eraseAccount({ deleteData: async () => undefined, deleteAccess: () => Promise.reject(new Error('clerk')) });
    await expect(attempt).rejects.toBeInstanceOf(AccessNotDeletedError);
  });
});
