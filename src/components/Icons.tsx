import React from 'react';
import type { DeckId, FilterKey } from '../types';

interface IconProps {
  className?: string;
  size?: number;
}

/** 8-pointed celestial star from the Tarot des Chats deck back & booklet headers */
export const Star8Icon: React.FC<IconProps> = ({ className, size = 18 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M12 1.5L13.9 8.2L19.4 4.6L15.8 10.1L22.5 12L15.8 13.9L19.4 19.4L13.9 15.8L12 22.5L10.1 15.8L4.6 19.4L8.2 13.9L1.5 12L8.2 10.1L4.6 4.6L10.1 8.2L12 1.5Z" />
  </svg>
);

/** Cat paw print from the Tarot booklet's "À L'ENVERS" section */
export const CatPawIcon: React.FC<IconProps> = ({ className, size = 18 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <ellipse cx="6.2" cy="10.2" rx="1.9" ry="2.5" transform="rotate(-18 6.2 10.2)" />
    <ellipse cx="10.1" cy="6.9" rx="1.9" ry="2.6" transform="rotate(-6 10.1 6.9)" />
    <ellipse cx="14.2" cy="6.9" rx="1.9" ry="2.6" transform="rotate(6 14.2 6.9)" />
    <ellipse cx="17.9" cy="10.2" rx="1.9" ry="2.5" transform="rotate(18 17.9 10.2)" />
    <path d="M12 11.2c-2.6 0-5.1 2.2-5.1 4.9 0 1.8 1.2 3.1 2.9 3.1 1 0 1.5-.4 2.2-.4s1.2.4 2.2.4c1.7 0 2.9-1.3 2.9-3.1 0-2.7-2.5-4.9-5.1-4.9Z" />
  </svg>
);

/** Luminous Lotus / Mandala emblem inspired by L'Oracle des Lumineuses card back */
export const LotusMandalaIcon: React.FC<IconProps> = ({ className, size = 20 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M12 3.2C9.8 6.2 9.4 9.5 12 12.6C14.6 9.5 14.2 6.2 12 3.2Z" />
    <path d="M12 12.6C8.8 10.2 5.6 9.9 3.4 11.8C5.3 14.6 8.6 15.3 12 12.6Z" />
    <path d="M12 12.6C15.2 10.2 18.4 9.9 20.6 11.8C18.7 14.6 15.4 15.3 12 12.6Z" />
    <path d="M7.2 14.8C5.8 16.4 5.8 18.6 7.5 19.6C9.4 18.9 10.9 17.3 12 15.3" />
    <path d="M16.8 14.8C18.2 16.4 18.2 18.6 16.5 19.6C14.6 18.9 13.1 17.3 12 15.3" />
    <circle cx="12" cy="18.6" r="1.4" fill="currentColor" stroke="none" />
  </svg>
);

/** Luminous Yin-Yang celestial orb from the center of L'Oracle des Lumineuses card back */
export const CelestialOrbIcon: React.FC<IconProps> = ({ className, size = 18 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <circle cx="12" cy="12" r="8.5" />
    <path d="M12 3.5a4.25 4.25 0 0 1 0 8.5 4.25 4.25 0 0 0 0 8.5" />
    <circle cx="12" cy="7.75" r="1.2" fill="currentColor" stroke="none" />
    <circle cx="12" cy="16.25" r="1.2" />
  </svg>
);

/** Ouroboros Dragon ring inspired by L'Oracle Draconique card back */
export const OuroborosIcon: React.FC<IconProps> = ({ className, size = 20 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.65"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M12 3.6a8.4 8.4 0 1 1-5.6 2.15" />
    <path d="M8.8 3.2L12.6 3.5L10.3 6.5" />
    <path d="M12.6 3.5l2.2-1.2M13.2 5.4l2.1.2" />
    <path d="M19.8 10.5l1.6-1M20 14.5l1.4 1M16.5 19.2l.8 1.5M7.5 19.2l-.8 1.5M4 14.5l-1.4 1" />
    <circle cx="12" cy="12" r="2.1" strokeOpacity="0.6" />
  </svg>
);

/** Decorative filigree arch for L'Oracle des Lumineuses detail header */
export const LumineusesFiligree: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    viewBox="0 0 260 28"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.15"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M10 6 C35 6, 48 16, 68 16 C88 16, 102 6, 130 22 C158 6, 172 16, 192 16 C212 16, 225 6, 250 6" />
    <path d="M36 6 C50 11, 58 11, 72 6" opacity="0.65" />
    <path d="M188 6 C202 11, 210 11, 224 6" opacity="0.65" />
    <path d="M106 8 C116 14, 122 14, 130 6 C138 14, 144 14, 154 8" opacity="0.8" />
    <circle cx="130" cy="24.5" r="1.8" fill="currentColor" stroke="none" />
  </svg>
);

/** Decorative Celtic braid band for L'Oracle Draconique detail header */
export const CelticBraid: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    viewBox="0 0 260 18"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.4"
    strokeLinecap="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M6 12 C18 2, 30 2, 42 12 C54 22, 66 22, 78 12 C90 2, 102 2, 114 12 C126 22, 138 22, 150 12 C162 2, 174 2, 186 12 C198 22, 210 22, 222 12 C234 2, 246 2, 254 12" />
    <path
      d="M6 6 C18 16, 30 16, 42 6 C54 -4, 66 -4, 78 6 C90 16, 102 16, 114 6 C126 -4, 138 -4, 150 6 C162 16, 174 16, 186 6 C198 -4, 210 -4, 222 6 C234 16, 246 16, 254 6"
      opacity="0.72"
    />
  </svg>
);

export const CrescentMoonIcon: React.FC<IconProps> = ({ className, size = 18 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.7"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M20.5 14.5A8.5 8.5 0 1 1 9.5 3.5a6.8 6.8 0 0 0 11 11Z" />
  </svg>
);

export const WandIcon: React.FC<IconProps> = ({ className, size = 16 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M5 19L16 8" />
    <path d="M16 4v2M20 8h-2M19 5l-1.2 1.2M13 5l1 1M19 11l-1-1" />
  </svg>
);

export const PentacleIcon: React.FC<IconProps> = ({ className, size = 16 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.7"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <circle cx="12" cy="12" r="9" />
    <path d="M12 4.2l2.3 13.7L5.6 9.5h12.8l-8.7 8.4L12 4.2Z" />
  </svg>
);

export const SwordIcon: React.FC<IconProps> = ({ className, size = 16 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M19 4l-3 1-8 8-3 3 2 2 3-3 8-8 1-3Z" />
    <path d="M7.5 11.5l5 5" />
    <path d="M4.5 19.5l2-2" />
  </svg>
);

export const CupIcon: React.FC<IconProps> = ({ className, size = 16 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M6 4h12v4a6 6 0 0 1-12 0V4Z" />
    <path d="M12 14v6" />
    <path d="M8 20h8" />
  </svg>
);

export const SearchIcon: React.FC<IconProps> = ({ className, size = 18 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.9"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <circle cx="11" cy="11" r="7" />
    <path d="M20 20l-3.8-3.8" />
  </svg>
);

export const ClearIcon: React.FC<IconProps> = ({ className, size = 16 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M18 6L6 18M6 6l12 12" />
  </svg>
);

export const BackIcon: React.FC<IconProps> = ({ className, size = 20 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M15 18l-6-6 6-6" />
  </svg>
);

export const ChevronRightIcon: React.FC<IconProps> = ({ className, size = 18 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M9 18l6-6-6-6" />
  </svg>
);

export const BookmarkIcon: React.FC<IconProps & { filled?: boolean }> = ({
  className,
  size = 17,
  filled = false,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill={filled ? 'currentColor' : 'none'}
    stroke="currentColor"
    strokeWidth="1.85"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M6 4.5A2.5 2.5 0 0 1 8.5 2h7A2.5 2.5 0 0 1 18 4.5V21l-6-3.8L6 21V4.5Z" />
  </svg>
);

export const SpreadCardsIcon: React.FC<IconProps> = ({ className, size = 18 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.7"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <rect x="7" y="3.5" width="10" height="15" rx="2" />
    <path d="M5 7.5l-2.2 1.2a1.8 1.8 0 0 0-.8 2.4l3.8 8.3" />
    <path d="M19 7.5l2.2 1.2a1.8 1.8 0 0 1 .8 2.4l-3.8 8.3" />
  </svg>
);

export const TrashIcon: React.FC<IconProps> = ({ className, size = 15 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M4 7h16M10 11v6M14 11v6M6 7l1 13a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-13M9 7V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3" />
  </svg>
);

export const DeckIcon: React.FC<{ deck: DeckId; size?: number; className?: string }> = ({
  deck,
  size = 20,
  className,
}) => {
  switch (deck) {
    case 'lumineuses':
      return <LotusMandalaIcon size={size} className={className} />;
    case 'draconique':
      return <OuroborosIcon size={size} className={className} />;
    default:
      return <Star8Icon size={size} className={className} />;
  }
};

export const SuitIcon: React.FC<{ suit: FilterKey; size?: number; className?: string }> = ({
  suit,
  size = 15,
  className,
}) => {
  switch (suit) {
    case 'batons':
      return <WandIcon size={size} className={className} />;
    case 'deniers':
      return <PentacleIcon size={size} className={className} />;
    case 'epees':
      return <SwordIcon size={size} className={className} />;
    case 'coupes':
      return <CupIcon size={size} className={className} />;
    case 'majeur':
      return <Star8Icon size={size} className={className} />;
    default:
      return <CrescentMoonIcon size={size} className={className} />;
  }
};
