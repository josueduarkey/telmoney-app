const domains: Record<string, string> = {
  'apple music': 'music.apple.com',
  'apple tv': 'tv.apple.com',
  'apple one': 'apple.com',
  'amazon prime': 'primevideo.com',
  'prime video': 'primevideo.com',
  'youtube premium': 'youtube.com',
  'google one': 'one.google.com',
  'microsoft 365': 'microsoft.com',
  'office 365': 'microsoft.com',
  'hbo max': 'max.com',
  'disney plus': 'disneyplus.com',
  'star plus': 'starplus.com',
  'claro video': 'clarovideo.com',
  'chat gpt': 'chatgpt.com',
  chatgpt: 'chatgpt.com',
  openai: 'openai.com',
  claude: 'claude.ai',
  anthropic: 'anthropic.com',
  spotify: 'spotify.com',
  netflix: 'netflix.com',
  disney: 'disneyplus.com',
  disneyplus: 'disneyplus.com',
  youtube: 'youtube.com',
  icloud: 'icloud.com',
  hbo: 'hbo.com',
  max: 'max.com',
  prime: 'primevideo.com',
  paramount: 'paramountplus.com',
  crunchyroll: 'crunchyroll.com',
  deezer: 'deezer.com',
  tidal: 'tidal.com',
  canva: 'canva.com',
  notion: 'notion.so',
  dropbox: 'dropbox.com',
  zoom: 'zoom.us',
  github: 'github.com',
  adobe: 'adobe.com',
  duolingo: 'duolingo.com',
  playstation: 'playstation.com',
  xbox: 'xbox.com',
  nintendo: 'nintendo.com',
  gemini: 'gemini.google.com',
  copilot: 'copilot.microsoft.com',
  midjourney: 'midjourney.com',
  perplexity: 'perplexity.ai',
  cursor: 'cursor.com',
  microsoft: 'microsoft.com',
};

const aliases = Object.keys(domains).sort((a, b) => b.length - a.length);

const fold = (value: string) =>
  value
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/\+/g, ' plus ')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();

function mentions(name: string, alias: string) {
  if (alias.length > 4) return name.includes(alias);
  return new RegExp(`(?:^| )${alias}(?: |$)`).test(name);
}

export function subscriptionDomain(name: string) {
  const folded = fold(name);
  const alias = aliases.find((candidate) => mentions(folded, candidate));
  return alias ? domains[alias] : null;
}
