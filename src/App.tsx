import React, { useEffect, useMemo, useRef, useState } from 'react';
import { App as CapacitorApp } from '@capacitor/app';
import { StatusBar, Style } from '@capacitor/status-bar';
import rawCards from './data/tarotCards.json';
import {
  FILTER_ORDER,
  SECTION_ORDER,
  SUIT_META,
  type FilterKey,
  type TarotCard,
} from './types';
import { filterAndSearchCards, getShortBadge } from './utils/search';
import {
  BackIcon,
  CatPawIcon,
  ChevronRightIcon,
  ClearIcon,
  SearchIcon,
  Star8Icon,
  SuitIcon,
} from './components/Icons';

const ALL_CARDS = rawCards as TarotCard[];

type FontSizePreset = 'normal' | 'large';

function getCardAccent(card: TarotCard): string {
  return card.arcana === 'majeur'
    ? SUIT_META.majeur.accent
    : SUIT_META[card.suit ?? 'batons'].accent;
}

function getCardCategoryLabel(card: TarotCard): string {
  if (card.arcana === 'majeur') return 'Arcane Majeur';
  return `Arcane Mineur · ${SUIT_META[card.suit ?? 'batons'].label}`;
}

export default function App() {
  const [filter, setFilter] = useState<FilterKey>('all');
  const [query, setQuery] = useState('');
  const [selectedCardId, setSelectedCardId] = useState<string | null>(null);
  const [fontSize, setFontSize] = useState<FontSizePreset>(() => {
    try {
      return (localStorage.getItem('tarot_font_size') as FontSizePreset) || 'normal';
    } catch {
      return 'normal';
    }
  });

  const scrollPosRef = useRef(0);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const selectedCard = useMemo(
    () => (selectedCardId ? ALL_CARDS.find((c) => c.id === selectedCardId) ?? null : null),
    [selectedCardId]
  );

  const filteredCards = useMemo(
    () => filterAndSearchCards(ALL_CARDS, filter, query),
    [filter, query]
  );

  const groupedSections = useMemo(() => {
    if (filter !== 'all' || query.trim().length > 0) {
      return null;
    }
    return SECTION_ORDER.map((sectionKey) => ({
      meta: SUIT_META[sectionKey],
      cards: filteredCards.filter((card) =>
        sectionKey === 'majeur' ? card.arcana === 'majeur' : card.suit === sectionKey
      ),
    }));
  }, [filter, query, filteredCards]);

  // Configure native Android status bar once when running inside Capacitor
  useEffect(() => {
    StatusBar.setStyle({ style: Style.Dark }).catch(() => {});
    StatusBar.setBackgroundColor({ color: '#121116' }).catch(() => {});
  }, []);

  // Persist font size choice
  useEffect(() => {
    try {
      localStorage.setItem('tarot_font_size', fontSize);
    } catch {
      // ignore storage errors
    }
  }, [fontSize]);

  // Handle Android hardware Back button
  useEffect(() => {
    let removeListener: (() => void) | undefined;

    CapacitorApp.addListener('backButton', () => {
      if (selectedCardId) {
        handleCloseCard();
      } else if (query.trim().length > 0) {
        setQuery('');
      } else if (filter !== 'all') {
        setFilter('all');
      } else {
        CapacitorApp.exitApp();
      }
    })
      .then((handle) => {
        removeListener = () => {
          handle.remove();
        };
      })
      .catch(() => {});

    return () => {
      if (removeListener) removeListener();
    };
  }, [selectedCardId, query, filter]);

  const handleOpenCard = (card: TarotCard) => {
    scrollPosRef.current = window.scrollY;
    setSelectedCardId(card.id);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const handleCloseCard = () => {
    setSelectedCardId(null);
    requestAnimationFrame(() => {
      window.scrollTo({ top: scrollPosRef.current, behavior: 'instant' as ScrollBehavior });
    });
  };

  const handleSwitchCard = (card: TarotCard) => {
    setSelectedCardId(card.id);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  // Detail View
  if (selectedCard) {
    const accent = getCardAccent(selectedCard);
    const listForNav = filteredCards.some((c) => c.id === selectedCard.id)
      ? filteredCards
      : ALL_CARDS;
    const currentIndex = listForNav.findIndex((c) => c.id === selectedCard.id);
    const prevCard = currentIndex > 0 ? listForNav[currentIndex - 1] : null;
    const nextCard =
      currentIndex >= 0 && currentIndex < listForNav.length - 1
        ? listForNav[currentIndex + 1]
        : null;

    return (
      <div
        className="detail-shell"
        style={
          {
            '--detail-accent': accent,
            '--reading-size': fontSize === 'large' ? '1.18rem' : '1.03rem',
          } as React.CSSProperties
        }
      >
        <header className="detail-topbar">
          <button type="button" className="back-btn" onClick={handleCloseCard}>
            <BackIcon size={18} />
            <span>Cartes</span>
          </button>

          <div className="detail-topbar-actions">
            <button
              type="button"
              className={`font-btn ${fontSize === 'normal' ? 'active' : ''}`}
              onClick={() => setFontSize('normal')}
              aria-label="Taille de texte normale"
            >
              A
            </button>
            <button
              type="button"
              className={`font-btn ${fontSize === 'large' ? 'active' : ''}`}
              onClick={() => setFontSize('large')}
              aria-label="Grande taille de texte"
            >
              A+
            </button>
          </div>
        </header>

        <main className="detail-content">
          <section className="tarot-frame">
            <div className="detail-category">
              <SuitIcon
                suit={selectedCard.arcana === 'majeur' ? 'majeur' : (selectedCard.suit ?? 'batons')}
                size={14}
              />
              <span>{getCardCategoryLabel(selectedCard)}</span>
            </div>

            {selectedCard.roman && <div className="detail-roman">{selectedCard.roman}</div>}

            <h1 className="detail-name">{selectedCard.name}</h1>

            {selectedCard.subtitle && <p className="detail-subtitle">{selectedCard.subtitle}</p>}

            <div className="ornament-divider" aria-hidden="true">
              <span />
              <Star8Icon size={14} />
              <span />
            </div>

            <div className="keywords-wrap">
              {selectedCard.keywords.map((kw) => (
                <span key={kw} className="keyword-pill">
                  {kw}
                </span>
              ))}
            </div>
          </section>

          <section className="reading-section">
            <h2 className="reading-label">
              <Star8Icon size={14} />
              <span>Interprétation à l&apos;endroit</span>
            </h2>
            <div className="reading-paragraphs">
              {selectedCard.upright.map((paragraph, index) => (
                <p key={index} className="reading-text">
                  {paragraph}
                </p>
              ))}
            </div>
          </section>

          <section className="reversed-section">
            <h2 className="reversed-label">
              <CatPawIcon size={16} />
              <span>À l&apos;envers</span>
            </h2>
            <p className="reading-text">{selectedCard.reversed}</p>
          </section>

          <nav className="detail-footer-nav" aria-label="Navigation entre cartes">
            {prevCard ? (
              <button
                type="button"
                className="nav-card-btn"
                onClick={() => handleSwitchCard(prevCard)}
              >
                <span className="nav-card-dir">← Précédente</span>
                <span className="nav-card-label">{prevCard.name}</span>
              </button>
            ) : (
              <div style={{ flex: 1 }} />
            )}

            {nextCard ? (
              <button
                type="button"
                className="nav-card-btn next"
                onClick={() => handleSwitchCard(nextCard)}
              >
                <span className="nav-card-dir">Suivante →</span>
                <span className="nav-card-label">{nextCard.name}</span>
              </button>
            ) : (
              <div style={{ flex: 1 }} />
            )}
          </nav>

          <div className="booklet-page-note">Livret · page {selectedCard.page}</div>
        </main>
      </div>
    );
  }

  // Main List & Search View
  const renderCardRow = (card: TarotCard) => {
    const accent = getCardAccent(card);
    const metaText = card.subtitle ? card.subtitle : card.keywords.join(' · ');

    return (
      <button
        key={card.id}
        type="button"
        className="card-row"
        style={{ '--row-accent': accent } as React.CSSProperties}
        onClick={() => handleOpenCard(card)}
      >
        <div className="card-badge">
          <SuitIcon
            suit={card.arcana === 'majeur' ? 'majeur' : (card.suit ?? 'batons')}
            size={12}
          />
          <span className="card-badge-num">{getShortBadge(card)}</span>
        </div>

        <div className="card-row-body">
          <div className="card-row-name">{card.name}</div>
          <div className="card-row-meta">{metaText}</div>
        </div>

        <ChevronRightIcon className="card-row-chevron" size={18} />
      </button>
    );
  };

  return (
    <div className="app-shell">
      <header className="top-header">
        <div className="brand-row">
          <div className="brand-title-wrap">
            <Star8Icon className="brand-star" size={20} />
            <h1 className="brand-title">Tarot des Chats</h1>
          </div>
          <span className="brand-count">
            {filteredCards.length} / {ALL_CARDS.length}
          </span>
        </div>

        <div className="search-box">
          <SearchIcon className="search-icon" size={17} />
          <input
            ref={searchInputRef}
            type="search"
            className="search-input"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Chercher une carte (ex: Mort, 6 épée, baguette…)"
            aria-label="Rechercher une carte de tarot"
            autoComplete="off"
            autoCorrect="off"
            spellCheck={false}
          />
          {query && (
            <button
              type="button"
              className="search-clear"
              onClick={() => {
                setQuery('');
                searchInputRef.current?.focus();
              }}
              aria-label="Effacer la recherche"
            >
              <ClearIcon size={16} />
            </button>
          )}
        </div>

        <div className="filter-bar" role="tablist" aria-label="Filtrer par catégorie">
          {FILTER_ORDER.map((key) => {
            const meta = SUIT_META[key];
            const isActive = filter === key;
            return (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`filter-chip ${isActive ? 'active' : ''}`}
                style={{ '--chip-accent': meta.accent } as React.CSSProperties}
                onClick={() => setFilter(key)}
              >
                <SuitIcon suit={key} size={14} />
                <span>{meta.shortLabel}</span>
                <span className="filter-chip-count">{meta.count}</span>
              </button>
            );
          })}
        </div>
      </header>

      <main className="list-container">
        {filteredCards.length === 0 ? (
          <div className="empty-state">
            <Star8Icon className="empty-state-star" size={34} />
            <p className="empty-state-title">Aucune carte trouvée</p>
            <p className="empty-state-hint">
              Essaie un nom (ex. « Lune », « Pendu »), une suite (« Coupe », « Bâton », « Denier »,
              « Épée ») ou un mot-clé.
            </p>
            <button
              type="button"
              className="reset-btn"
              onClick={() => {
                setQuery('');
                setFilter('all');
              }}
            >
              Afficher les 78 cartes
            </button>
          </div>
        ) : groupedSections ? (
          groupedSections.map(({ meta, cards }) => (
            <section key={meta.key} className="section-block">
              <div
                className="section-header"
                style={{ '--section-accent': meta.accent } as React.CSSProperties}
              >
                <SuitIcon suit={meta.key} size={15} />
                <h2 className="section-title">{meta.label}</h2>
                <span className="section-line" />
              </div>
              <div className="cards-grid">{cards.map(renderCardRow)}</div>
            </section>
          ))
        ) : (
          <div className="cards-grid">{filteredCards.map(renderCardRow)}</div>
        )}
      </main>
    </div>
  );
}
