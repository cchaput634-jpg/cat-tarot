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
