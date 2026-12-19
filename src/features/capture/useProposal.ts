import * as Haptics from 'expo-haptics';
import { router } from 'expo-router';

import { useActiveAccounts } from '@/features/accounts';
import { useCategories } from '@/features/categories';
import { leaveEntryDraft } from '@/features/entry';
import { useCreateMovement } from '@/features/movements';
import { categoryLabel } from '@/design';

import { toEntryDraft, toNewMovement, type Proposal } from './proposal';

/** Names for what the bot proposed, and the two ways out: save it as is, or open the entry sheet to fix it. */
export function useProposal(proposal: Proposal | null) {
  const categories = useCategories();
  const { accounts } = useActiveAccounts();
  const create = useCreateMovement();

  const category = categories.all.find((item) => item.id === proposal?.categoria_id);
  const account = accounts.find((item) => item.id === proposal?.cuenta_id);
  const body = proposal ? toNewMovement(proposal) : null;

  const save = async () => {
    if (!body) return;
    await create.run(body);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    router.back();
  };

  const fixByHand = () => {
    if (proposal) leaveEntryDraft(toEntryDraft(proposal));
    router.replace('/registro');
  };

  return {
    categoryName: category ? categoryLabel(category.nombre) : null,
    accountName: account?.nombre ?? null,
    canSave: !!body,
    save,
    saving: create.isPending,
    fixByHand,
  };
}
