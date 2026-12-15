/**
 * Keeps one idempotency key per identical write until it succeeds. Without this, tapping «Guardar» again after a lost
 * response sends a new key and the server writes it twice.
 */
export function createAttemptKeys(newKey: () => string) {
  const pending = new Map<string, string>();
  const signature = (vars: unknown) => JSON.stringify(vars) ?? '';

  return {
    keyFor(vars: unknown) {
      const id = signature(vars);
      const key = pending.get(id) ?? newKey();
      pending.set(id, key);
      return key;
    },
    done(vars: unknown) {
      pending.delete(signature(vars));
    },
  };
}
