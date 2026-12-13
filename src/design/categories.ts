import type { AndroidSymbol, SFSymbol } from 'expo-symbols';

export type Tone = { solid: string; tint: string; text: string };

export type CategoryStyle = Tone & { symbol: SFSymbol; material: AndroidSymbol };

const tones = {
  orange: { solid: '#E8772E', tint: '#FDF0E7', text: '#A84A0E' },
  cyan: { solid: '#0891B2', tint: '#E2F3F8', text: '#06637A' },
  blue: { solid: '#3B6FE0', tint: '#EAF0FD', text: '#2448A8' },
  yellow: { solid: '#D9A406', tint: '#FBF4DC', text: '#7A5C00' },
  violet: { solid: '#7C5CE0', tint: '#F1EDFD', text: '#5435B8' },
  red: { solid: '#E5484D', tint: '#FDECEC', text: '#B42328' },
  pink: { solid: '#D6409F', tint: '#FBEAF4', text: '#A1206F' },
  green: { solid: '#0E9F6E', tint: '#E3F5EE', text: '#067A52' },
  slate: { solid: '#4F6B8A', tint: '#EBF0F5', text: '#34506E' },
  gray: { solid: '#6B726F', tint: '#F0F1F0', text: '#3B413E' },
} satisfies Record<string, Tone>;

type Rule = { match: RegExp; tone: Tone; symbol: SFSymbol; material: AndroidSymbol };

const rules: Rule[] = [
  { match: /comida|restaur|almuerzo|cena|pupus/, tone: tones.orange, symbol: 'fork.knife', material: 'restaurant' },
  { match: /super|mercado|despensa/, tone: tones.cyan, symbol: 'cart', material: 'shopping_cart' },
  { match: /transporte|gasolina|bus|uber|taxi/, tone: tones.blue, symbol: 'bus', material: 'directions_bus' },
  { match: /servicio|luz|agua|internet|telefono/, tone: tones.yellow, symbol: 'bolt', material: 'bolt' },
  { match: /ocio|entreten|cine|salida/, tone: tones.violet, symbol: 'film', material: 'movie' },
  { match: /salud|farmacia|medic/, tone: tones.red, symbol: 'cross.case', material: 'medical_services' },
  { match: /suscrip|fijo/, tone: tones.pink, symbol: 'arrow.triangle.2.circlepath', material: 'autorenew' },
  { match: /salario|sueldo|ingreso|remesa|venta|regalo/, tone: tones.green, symbol: 'banknote', material: 'payments' },
  { match: /transfer/, tone: tones.slate, symbol: 'arrow.left.arrow.right', material: 'swap_horiz' },
];

const fallback: Rule = { match: /.*/, tone: tones.gray, symbol: 'shippingbox', material: 'inventory_2' };

const normalize = (value: string) =>
  value.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

export function categoryStyle(name: string | null | undefined): CategoryStyle {
  const key = normalize(name ?? '');
  const rule = rules.find((r) => r.match.test(key)) ?? fallback;
  return { ...rule.tone, symbol: rule.symbol, material: rule.material };
}

export { tones };
