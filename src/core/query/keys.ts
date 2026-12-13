export const queryKeys = {
  me: ['me'] as const,
  accounts: ['accounts'] as const,
  categories: ['categories'] as const,
  fixedPayments: ['fixed-payments'] as const,
  incomes: ['incomes'] as const,
  plan: ['plan'] as const,
  movements: (filters: object = {}) => ['movements', filters] as const,
  movementsRoot: ['movements'] as const,
};
