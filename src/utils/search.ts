import type { DraconiqueCard, FilterKey, LumineusesCard, TarotCard } from '../types';

export function normalizeText(input: string): string {
  return input
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[’'`-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

const SUIT_SYNONYMS: Record<string, string[]> = {
  batons: ['baton', 'batons', 'baguette', 'baguettes', 'wand', 'wands', 'feu'],
  deniers: ['denier', 'deniers', 'pentacle', 'pentacles', 'piece', 'pieces', 'terre'],
  epees: ['epee', 'epees', 'glaive', 'glaives', 'sword', 'swords', 'air'],
  coupes: ['coupe', 'coupes', 'calice', 'calices', 'cup', 'cups', 'eau'],
};

const RANK_SYNONYMS: Record<number, string[]> = {
  1: ['1', 'as', 'un', 'ace'],
  2: ['2', 'deux'],
  3: ['3', 'trois'],
  4: ['4', 'quatre'],
  5: ['5', 'cinq'],
  6: ['6', 'six'],
  7: ['7', 'sept'],
  8: ['8', 'huit'],
  9: ['9', 'neuf'],
  10: ['10', 'dix'],
  11: ['11', 'valet', 'page'],
  12: ['12', 'cavalier', 'chevalier', 'knight'],
  13: ['13', 'reine', 'dame', 'queen'],
  14: ['14', 'roi', 'king'],
};

const MAJOR_EXTRA_SYNONYMS: Record<number, string[]> = {
  0: ['0', 'mat', 'le mat'],
  1: ['1', 'bateleur', 'le bateleur'],
  2: ['2', 'papesse', 'la papesse'],
  5: ['5', 'hierophante'],
  10: ['10', 'roue'],
  13: ['13', 'arcane sans nom'],
  16: ['16', 'maison dieu'],
};

function buildCardSearchMeta(card: TarotCard) {
  const nameNorm = normalizeText(card.name);
  const subtitleNorm = card.subtitle ? normalizeText(card.subtitle) : '';
  const keywordsNorm = card.keywords.map(normalizeText).join(' ');
  const bodyNorm = normalizeText([...card.upright, card.reversed].join(' '));

  const aliasParts: string[] = [
    String(card.number),
    card.arcana === 'majeur'
      ? 'arcane majeur majeure majeurs majeures'
      : 'arcane mineur mineure mineurs mineures',
  ];

  if (card.roman) {
    aliasParts.push(card.roman.toLowerCase());
  }

  if (card.suit && SUIT_SYNONYMS[card.suit]) {
    aliasParts.push(...SUIT_SYNONYMS[card.suit]);
  }

  if (card.arcana === 'mineur' && RANK_SYNONYMS[card.number]) {
    aliasParts.push(...RANK_SYNONYMS[card.number]);
  }

  if (card.arcana === 'majeur' && MAJOR_EXTRA_SYNONYMS[card.number]) {
    aliasParts.push(...MAJOR_EXTRA_SYNONYMS[card.number]);
  }

  const aliasNorm = normalizeText(aliasParts.join(' '));
  return { nameNorm, subtitleNorm, keywordsNorm, bodyNorm, aliasNorm };
}

const metaCache = new WeakMap<TarotCard, ReturnType<typeof buildCardSearchMeta>>();

function getMeta(card: TarotCard) {
  let cached = metaCache.get(card);
  if (!cached) {
    cached = buildCardSearchMeta(card);
    metaCache.set(card, cached);
  }
  return cached;
}

export function filterAndSearchCards(
  cards: TarotCard[],
  filter: FilterKey,
  rawQuery: string
): TarotCard[] {
  const byFilter = cards.filter((card) => {
    if (filter === 'all') return true;
    if (filter === 'majeur') return card.arcana === 'majeur';
    return card.suit === filter;
  });

  const query = normalizeText(rawQuery);
  if (!query) return byFilter;

  const tokens = query.split(' ').filter(Boolean);

  const scored: Array<{ card: TarotCard; score: number }> = [];

  for (const card of byFilter) {
    const meta = getMeta(card);
    const searchableAll = `${meta.nameNorm} ${meta.aliasNorm} ${meta.subtitleNorm} ${meta.keywordsNorm} ${meta.bodyNorm}`;

    const allTokensMatch = tokens.every((token) => searchableAll.includes(token));
    if (!allTokensMatch) continue;

    let score = 0;
    if (meta.nameNorm === query) score += 200;
    else if (meta.nameNorm.startsWith(query)) score += 120;
    else if (meta.nameNorm.includes(query)) score += 90;

    for (const token of tokens) {
      if (meta.nameNorm.includes(token)) score += 45;
      else if (meta.aliasNorm.includes(token)) score += 30;
      else if (meta.subtitleNorm.includes(token)) score += 22;
      else if (meta.keywordsNorm.includes(token)) score += 18;
      else if (meta.bodyNorm.includes(token)) score += 5;
    }

    scored.push({ card, score });
  }

  scored.sort((a, b) => b.score - a.score);
  return scored.map((entry) => entry.card);
}

export function getShortBadge(card: TarotCard): string {
  if (card.arcana === 'majeur') {
    return card.roman ?? String(card.number);
  }
  switch (card.number) {
    case 1:
      return 'As';
    case 11:
      return 'Val';
    case 12:
      return 'Cav';
    case 13:
      return 'Rei';
    case 14:
      return 'Roi';
    default:
      return String(card.number);
  }
}

// Search for L'Oracle des Lumineuses
const lumCache = new WeakMap<
  LumineusesCard,
  { nameNorm: string; numStr: string; formuleNorm: string; bodyNorm: string }
>();

function getLumMeta(card: LumineusesCard) {
  let cached = lumCache.get(card);
  if (!cached) {
    cached = {
      nameNorm: normalizeText(card.name),
      numStr: String(card.number),
      formuleNorm: normalizeText(card.formule),
      bodyNorm: normalizeText(
        [...card.intro, ...card.force, ...card.faceCachee, ...card.equilibre].join(' ')
      ),
    };
    lumCache.set(card, cached);
  }
  return cached;
}

export function searchLumineusesCards(
  cards: LumineusesCard[],
  rawQuery: string
): LumineusesCard[] {
  const query = normalizeText(rawQuery);
  if (!query) return cards;

  const tokens = query.split(' ').filter(Boolean);
  const scored: Array<{ card: LumineusesCard; score: number }> = [];

  for (const card of cards) {
    const meta = getLumMeta(card);
    const all = `${meta.numStr} ${meta.nameNorm} ${meta.formuleNorm} ${meta.bodyNorm}`;
    if (!tokens.every((t) => all.includes(t))) continue;

    let score = 0;
    if (meta.numStr === query || meta.nameNorm === query) score += 200;
    else if (meta.nameNorm.startsWith(query)) score += 120;
    else if (meta.nameNorm.includes(query)) score += 90;

    for (const t of tokens) {
      if (meta.numStr === t) score += 80;
      else if (meta.nameNorm.includes(t)) score += 45;
      else if (meta.formuleNorm.includes(t)) score += 20;
      else if (meta.bodyNorm.includes(t)) score += 5;
    }

    scored.push({ card, score });
  }

  scored.sort((a, b) => b.score - a.score);
  return scored.map((s) => s.card);
}

// Search for L'Oracle Draconique
const draCache = new WeakMap<
  DraconiqueCard,
  { nameNorm: string; keywordsNorm: string; runeNorm: string; bodyNorm: string }
>();

function getDraMeta(card: DraconiqueCard) {
  let cached = draCache.get(card);
  if (!cached) {
    cached = {
      nameNorm: normalizeText(card.name),
      keywordsNorm: card.keywords.map(normalizeText).join(' '),
      runeNorm: normalizeText(`${card.runeName ?? ''} ${card.runeMeaning}`),
      bodyNorm: normalizeText(`${card.message} ${card.reversed}`),
    };
    draCache.set(card, cached);
  }
  return cached;
}

export function searchDraconiqueCards(
  cards: DraconiqueCard[],
  rawQuery: string
): DraconiqueCard[] {
  const query = normalizeText(rawQuery);
  if (!query) return cards;

  const tokens = query.split(' ').filter(Boolean);
  const scored: Array<{ card: DraconiqueCard; score: number }> = [];

  for (const card of cards) {
    const meta = getDraMeta(card);
    const all = `${card.number} ${meta.nameNorm} ${meta.keywordsNorm} ${meta.runeNorm} ${meta.bodyNorm}`;
    if (!tokens.every((t) => all.includes(t))) continue;

    let score = 0;
    if (meta.nameNorm === query) score += 200;
    else if (meta.nameNorm.startsWith(query)) score += 120;
    else if (meta.nameNorm.includes(query)) score += 90;

    for (const t of tokens) {
      if (meta.nameNorm.includes(t)) score += 45;
      else if (meta.runeNorm.includes(t)) score += 35;
      else if (meta.keywordsNorm.includes(t)) score += 28;
      else if (meta.bodyNorm.includes(t)) score += 6;
    }

    scored.push({ card, score });
  }

  scored.sort((a, b) => b.score - a.score);
  return scored.map((s) => s.card);
}
