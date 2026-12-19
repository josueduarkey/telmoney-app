import type { EntryDraft } from './hooks/useEntryForm';

let pending: EntryDraft | null = null;

/** Leaves a proposal for the entry sheet, which takes it once when it opens. */
export function leaveEntryDraft(draft: EntryDraft) {
  pending = draft;
}

export function takeEntryDraft() {
  const draft = pending;
  pending = null;
  return draft;
}
