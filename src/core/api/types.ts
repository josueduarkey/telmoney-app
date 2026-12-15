import type { components } from './schema';

type Schemas = components['schemas'];

export type Account = Schemas['CuentaVista'];
export type Movement = Schemas['MovimientoVista'];
export type MovementType = Schemas['NuevoMovimiento']['tipo'];
export type NewMovement = Schemas['NuevoMovimiento'];
export type Category = Schemas['Categoria'];
export type NewCategory = Schemas['NuevaCategoria'];
export type CategoryKind = NewCategory['tipo'];
export type CategoryChanges = Schemas['EdicionDeCategoria'];
export type FixedPayment = Schemas['FijoVista'];
export type NewFixed = Schemas['NuevoFijo'];
export type FixedPaymentChanges = Schemas['EdicionDeFijo'];
export type IncomeSource = Schemas['IngresoVista'];
export type Today = Schemas['Hoy'];
export type MovementChanges = Schemas['EdicionDeMovimiento'];
export type Goal = Schemas['MetaVista'];
export type NewGoal = Schemas['NuevaMeta'];
export type GoalChanges = Schemas['EdicionDeMeta'];
export type Debt = Schemas['DeudaVista'];
export type NewDebt = Schemas['NuevaDeuda'];
export type DebtChanges = Schemas['EdicionDeDeuda'];
export type Limit = Schemas['LimiteConGasto'];
export type NewLimit = Schemas['NuevoLimite'];
export type NewAccount = Schemas['NuevaCuenta'];
export type AccountChanges = Schemas['EdicionDeCuenta'];
export type NewIncome = Schemas['NuevoIngreso'];
