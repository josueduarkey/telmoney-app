export const queryKeys = {
  me: ['me'] as const,
  profileSettings: ['profile-settings'] as const,
  connectLater: (userId: string | null | undefined) => ['connect-later', userId] as const,
  preference: (name: string, userId: string | null | undefined) => ['preference', name, userId] as const,
  accounts: ['accounts'] as const,
  categories: ['categories'] as const,
  fixedPayments: ['fixed-payments'] as const,
  incomes: ['incomes'] as const,
  plan: ['plan'] as const,
  goals: ['goals'] as const,
  debts: ['debts'] as const,
  limits: ['limits'] as const,
  summary: (days: number) => ['summary', days] as const,
  summaryRoot: ['summary'] as const,
  movements: (filters: object = {}) => ['movements', filters] as const,
  movementsRoot: ['movements'] as const,
};

export const moneyKeys = [
  queryKeys.movementsRoot,
  queryKeys.accounts,
  queryKeys.fixedPayments,
  queryKeys.goals,
  queryKeys.debts,
  queryKeys.limits,
  queryKeys.summaryRoot,
  queryKeys.me,
];
