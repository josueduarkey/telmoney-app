import type { IconName } from './Icon';

const icon = (ios: IconName['ios'], android: IconName['android']): IconName => ({ ios, android });

export const icons = {
  home: icon('house', 'home'),
  list: icon('list.bullet', 'list'),
  wallet: icon('wallet.bifold', 'account_balance_wallet'),
  person: icon('person.crop.circle', 'account_circle'),
  plus: icon('plus', 'add'),
  close: icon('xmark', 'close'),
  back: icon('chevron.left', 'chevron_left'),
  chevron: icon('chevron.right', 'chevron_right'),
  search: icon('magnifyingglass', 'search'),
  filter: icon('line.3.horizontal.decrease', 'filter_list'),
  delete: icon('delete.left', 'backspace'),
  check: icon('checkmark', 'check'),
  calendar: icon('calendar', 'calendar_month'),
  mail: icon('envelope', 'mail'),
  lock: icon('lock', 'lock'),
  chat: icon('bubble.left', 'chat_bubble'),
  cash: icon('banknote', 'payments'),
  bank: icon('building.columns', 'account_balance'),
  card: icon('creditcard', 'credit_card'),
  pencil: icon('pencil', 'edit'),
  income: icon('arrow.down', 'south'),
  expense: icon('arrow.up', 'north'),
  transfer: icon('arrow.left.arrow.right', 'swap_horiz'),
  warning: icon('exclamationmark.circle', 'error'),
  signOut: icon('rectangle.portrait.and.arrow.right', 'logout'),
} satisfies Record<string, IconName>;
