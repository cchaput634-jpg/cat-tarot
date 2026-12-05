import React from 'react';
import type { FilterKey } from '../types';

interface IconProps {
  className?: string;
  size?: number;
}

/** 8-pointed celestial star from the deck back & booklet headers */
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

/** Cat paw print from the booklet's "À L'ENVERS" section */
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
