import type { components } from './schema';

type Schemas = components['schemas'];

export type Account = Schemas['CuentaVista'];
export type Movement = Schemas['MovimientoVista'];
export type MovementType = Schemas['NuevoMovimiento']['tipo'];
export type NewMovement = Schemas['NuevoMovimiento'];
export type Category = Schemas['Categoria'];
export type FixedPayment = Schemas['FijoVista'];
export type IncomeSource = Schemas['IngresoVista'];
export type Today = Schemas['Hoy'];
