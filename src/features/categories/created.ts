import { useSyncExternalStore } from 'react';

let createdId: number | null = null;
const listeners = new Set<() => void>();

const emit = () => listeners.forEach((listener) => listener());

/** Remembers a category created from the entry form, so the form can pick it when it comes back. */
export function rememberCreatedCategory(id: number) {
  createdId = id;
  emit();
}

export function forgetCreatedCategory() {
  createdId = null;
  emit();
}

export function useCreatedCategory() {
  return useSyncExternalStore(
    (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    () => createdId,
  );
}
