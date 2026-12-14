import { router, useRootNavigationState, type Href } from 'expo-router';
import { useEffect, useRef, useState } from 'react';

type NavState = { routes: { name: string; state?: NavState }[] };

function containsRoute(state: NavState | undefined, name: string): boolean {
  if (!state) return false;
  return state.routes.some((route) => route.name === name || route.name.endsWith(`/${name}`) || containsRoute(route.state, name));
}

export function useOpenOnce() {
  const root = useRootNavigationState();
  const pending = useRef<string | null>(null);
  const seen = useRef(false);
  const [disabled, setDisabled] = useState(false);

  useEffect(() => {
    if (!pending.current) return;
    const present = containsRoute(root as NavState | undefined, pending.current);
    if (present) seen.current = true;
    if (seen.current && !present) {
      pending.current = null;
      seen.current = false;
      setDisabled(false);
    }
  }, [root]);

  const open = (href: Href, name: string) => {
    if (pending.current) return false;
    pending.current = name;
    seen.current = false;
    setDisabled(true);
    router.push(href);
    return true;
  };

  return { open, disabled };
}
