type ImageAsset = number;

export type BankLogo = { source: ImageAsset; ratio: number };

const logos: Record<string, BankLogo> = {
  agricola: { source: require('../../../assets/banks/agricola.png'), ratio: 382 / 160 },
  azul: { source: require('../../../assets/banks/azul.png'), ratio: 561 / 160 },
  bac: { source: require('../../../assets/banks/bac.png'), ratio: 494 / 160 },
  cuscatlan: { source: require('../../../assets/banks/cuscatlan.png'), ratio: 1037 / 160 },
  davivienda: { source: require('../../../assets/banks/davivienda.png'), ratio: 1239 / 160 },
  fedecredito: { source: require('../../../assets/banks/fedecredito.png'), ratio: 585 / 160 },
  hipotecario: { source: require('../../../assets/banks/hipotecario.png'), ratio: 899 / 160 },
  multimoney: { source: require('../../../assets/banks/multimoney.png'), ratio: 447 / 160 },
  n1co: { source: require('../../../assets/banks/n1co.png'), ratio: 412 / 160 },
  promerica: { source: require('../../../assets/banks/promerica.png'), ratio: 270 / 160 },
};

const aliases: Record<string, string[]> = {
  agricola: ['agricola', 'bancoagricola', 'banco agricola'],
  cuscatlan: ['cuscatlan', 'banco cuscatlan', 'scotiabank', 'scotia'],
  bac: ['bac', 'credomatic', 'bac credomatic', 'banco de america central', 'banco america central'],
  davivienda: ['davivienda', 'banco davivienda'],
  hipotecario: ['hipotecario', 'banco hipotecario'],
  promerica: ['promerica', 'banco promerica'],
  azul: ['banco azul', 'azul'],
  fedecredito: ['fedecredito', 'caja de credito', 'fedecredito cajas'],
  n1co: ['n1co', 'nico', 'n1co card'],
  multimoney: ['multimoney', 'multi money'],
};

export const plain = (text: string) =>
  text
    .normalize('NFD')
    .replace(/\p{Mn}/gu, '')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();

const escape = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

export function bankOf(name: string | null | undefined): { slug: string; alias: string } | null {
  if (!name) return null;
  const text = plain(name);
  let best: { slug: string; alias: string } | null = null;
  for (const [slug, list] of Object.entries(aliases)) {
    for (const alias of list) {
      const found = new RegExp(`(?<![\\p{L}\\p{N}])${escape(alias)}(?![\\p{L}\\p{N}])`, 'u').test(text);
      if (found && (!best || alias.length > best.alias.length)) best = { slug, alias };
    }
  }
  return best;
}

export function bankLogo(name: string | null | undefined): BankLogo | null {
  const bank = bankOf(name);
  return bank ? logos[bank.slug] : null;
}

/** Whether the account name says nothing beyond the bank, so the logo can stand in for it. */
export function isJustTheBank(name: string): boolean {
  const bank = bankOf(name);
  return !!bank && aliases[bank.slug].includes(plain(name));
}
