type TokenGetter = () => Promise<string | null>;

let getter: TokenGetter = async () => null;

export function registerTokenGetter(next: TokenGetter) {
  getter = next;
}

export const getSessionToken = () => getter();
