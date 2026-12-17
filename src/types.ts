export type DeckId = 'tarot' | 'lumineuses' | 'draconique';

export type ArcanaType = 'majeur' | 'mineur';
export type SuitType = 'batons' | 'deniers' | 'epees' | 'coupes';
export type FilterKey = 'all' | 'majeur' | SuitType;

export interface TarotCard {
  id: string;
  arcana: ArcanaType;
  suit: SuitType | null;
  number: number;
  roman: string | null;
  rank: string | null;
  name: string;
  subtitle: string | null;
  keywords: string[];
  upright: string[];
  reversed: string;
  page: number;
}

export interface LumineusesCard {
  id: string;
  number: number;
  name: string;
  intro: string[];
  force: string[];
  faceCachee: string[];
  equilibre: string[];
  formule: string;
}

export interface DraconiqueCard {
  id: string;
  number: number;
  name: string;
  keywords: string[];
  message: string;
  runeName: string | null;
  runeMeaning: string;
  reversed: string;
}

export interface ReadingShortcut {
  deckId: DeckId;
  cardId: string;
  addedAt: number;
}

export interface DeckMeta {
  id: DeckId;
  title: string;
  shortTitle: string;
  subtitle: string;
  description: string;
  cardCount: number;
  statusBarColor: string;
  accent: string;
}

export const DECK_META: Record<DeckId, DeckMeta> = {
  tarot: {
    id: 'tarot',
    title: 'Tarot des Chats',
    shortTitle: 'Tarot',
    subtitle: '78 Arcanes · Majeurs & Mineurs',
    description: 'Grimoire complet des 78 lames, interprétations à l’endroit et à l’envers.',
    cardCount: 78,
    statusBarColor: '#121116',
    accent: '#C9B07A',
  },
  lumineuses: {
    id: 'lumineuses',
    title: 'L’Oracle des Lumineuses',
    shortTitle: 'Lumineuses',
    subtitle: '49 Archétypes · Voie alchimique',
    description: 'Force, face cachée, équilibre et formule alchimique de chaque archétype.',
    cardCount: 49,
    statusBarColor: '#0B1120',
    accent: '#DCA654',
  },
  draconique: {
    id: 'draconique',
    title: 'L’Oracle Draconique',
    shortTitle: 'Draconique',
    subtitle: '23 Cartes · Créatures & Runes',
    description: 'Clés, message, rune ancestrale associée et sens inversé.',
    cardCount: 23,
    statusBarColor: '#130F0B',
    accent: '#D6A44E',
  },
};

export const DECK_ORDER: DeckId[] = ['tarot', 'lumineuses', 'draconique'];

export interface SuitMeta {
  key: FilterKey;
  label: string;
  shortLabel: string;
  count: number;
  accent: string;
}

export const SUIT_META: Record<FilterKey, SuitMeta> = {
  all: {
    key: 'all',
    label: 'Toutes les cartes',
    shortLabel: 'Toutes',
    count: 78,
    accent: '#C9B07A',
  },
  majeur: {
    key: 'majeur',
    label: 'Arcanes Majeurs',
    shortLabel: 'Majeurs',
    count: 22,
    accent: '#C9B07A',
  },
  batons: {
    key: 'batons',
    label: 'Bâtons',
    shortLabel: 'Bâtons',
    count: 14,
    accent: '#C87D64',
  },
  deniers: {
    key: 'deniers',
    label: 'Deniers',
    shortLabel: 'Deniers',
    count: 14,
    accent: '#CCA868',
  },
  epees: {
    key: 'epees',
    label: 'Épées',
    shortLabel: 'Épées',
    count: 14,
    accent: '#7FA5A8',
  },
  coupes: {
    key: 'coupes',
    label: 'Coupes',
    shortLabel: 'Coupes',
    count: 14,
    accent: '#B9879B',
  },
};

export const FILTER_ORDER: FilterKey[] = [
  'all',
  'majeur',
  'batons',
  'deniers',
  'epees',
  'coupes',
];

export const SECTION_ORDER: Array<Exclude<FilterKey, 'all'>> = [
  'majeur',
  'batons',
  'deniers',
  'epees',
  'coupes',
];

export const RUNE_GLYPHS: Record<string, string> = {
  Algiz: 'ᛉ',
  Nauthiz: 'ᚾ',
  Eihwaz: 'ᛇ',
  Othala: 'ᛟ',
  Isa: 'ᛁ',
  Ingwaz: 'ᛜ',
  Hagalaz: 'ᚺ',
  Perthro: 'ᛈ',
  Ehwaz: 'ᛖ',
  Laguz: 'ᛚ',
  Uruz: 'ᚢ',
  Thurisaz: 'ᚦ',
  Sowilo: 'ᛊ',
  Kenaz: 'ᚲ',
  Ansuz: 'ᚨ',
  Raido: 'ᚱ',
  Gebo: 'ᚷ',
  Jera: 'ᛃ',
  Dagaz: 'ᛞ',
  Berkano: 'ᛒ',
  Wyrd: '◇',
};
