import React, { useEffect, useMemo, useRef, useState } from 'react';
import { App as CapacitorApp } from '@capacitor/app';
import { StatusBar, Style } from '@capacitor/status-bar';
import rawTarotCards from './data/tarotCards.json';
import rawLumineusesCards from './data/lumineusesCards.json';
import rawDraconiqueCards from './data/draconiqueCards.json';
import {
  DECK_META,
  DECK_ORDER,
  FILTER_ORDER,
  RUNE_GLYPHS,
  SECTION_ORDER,
  SUIT_META,
  type DeckId,
  type DraconiqueCard,
  type FilterKey,
  type LumineusesCard,
  type ReadingShortcut,
  type TarotCard,
} from './types';
import {
  filterAndSearchCards,
  getShortBadge,
  searchDraconiqueCards,
  searchLumineusesCards,
} from './utils/search';
import {
  BackIcon,
  BookmarkIcon,
  CatPawIcon,
  CelticBraid,
  CelestialOrbIcon,
  ChevronRightIcon,
  ClearIcon,
  CrescentMoonIcon,
  DeckIcon,
  LotusMandalaIcon,
  LumineusesFiligree,
  OuroborosIcon,
  SearchIcon,
  SpreadCardsIcon,
  Star8Icon,
  SuitIcon,
  TrashIcon,
} from './components/Icons';

const TAROT_CARDS = rawTarotCards as TarotCard[];
const LUMINEUSES_CARDS = rawLumineusesCards as LumineusesCard[];
const DRACONIQUE_CARDS = rawDraconiqueCards as DraconiqueCard[];

type FontSizePreset = 'normal' | 'large';

const STORAGE_FONT_KEY = 'grimoire_font_size';
const STORAGE_SHORTCUTS_KEY = 'grimoire_current_reading_v1';

function getTarotCardAccent(card: TarotCard): string {
  return card.arcana === 'majeur'
    ? SUIT_META.majeur.accent
    : SUIT_META[card.suit ?? 'batons'].accent;
}

function getTarotCategoryLabel(card: TarotCard): string {
  if (card.arcana === 'majeur') return 'Arcane Majeur';
  return `Arcane Mineur · ${SUIT_META[card.suit ?? 'batons'].label}`;
}

function getRuneGlyph(runeName: string | null): string {
  if (!runeName) return 'ᛟ';
  return RUNE_GLYPHS[runeName] ?? '◇';
}

function resolveShortcutLabel(shortcut: ReadingShortcut): {
  name: string;
  deckShort: string;
  accent: string;
} | null {
  if (shortcut.deckId === 'tarot') {
    const card = TAROT_CARDS.find((c) => c.id === shortcut.cardId);
    if (!card) return null;
    return {
      name: card.name,
      deckShort: DECK_META.tarot.shortTitle,
      accent: getTarotCardAccent(card),
    };
  }
  if (shortcut.deckId === 'lumineuses') {
    const card = LUMINEUSES_CARDS.find((c) => c.id === shortcut.cardId);
    if (!card) return null;
    return {
      name: `${card.number}. ${card.name}`,
      deckShort: DECK_META.lumineuses.shortTitle,
      accent: '#7EC8F2',
    };
  }
  const card = DRACONIQUE_CARDS.find((c) => c.id === shortcut.cardId);
  if (!card) return null;
  return {
    name: card.name,
    deckShort: DECK_META.draconique.shortTitle,
    accent: '#D6A44E',
  };
}

export default function App() {
  const [activeDeck, setActiveDeck] = useState<DeckId | null>(null);
  const [filter, setFilter] = useState<FilterKey>('all');
  const [query, setQuery] = useState('');
  const [selectedCardId, setSelectedCardId] = useState<string | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const [fontSize, setFontSize] = useState<FontSizePreset>(() => {
    try {
      return (
        (localStorage.getItem(STORAGE_FONT_KEY) as FontSizePreset) ||
        (localStorage.getItem('tarot_font_size') as FontSizePreset) ||
        'normal'
      );
    } catch {
      return 'normal';
    }
  });

  const [shortcuts, setShortcuts] = useState<ReadingShortcut[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_SHORTCUTS_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  const scrollPosRef = useRef(0);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const hasDock = shortcuts.length > 0;
  const themeDeck = activeDeck ?? 'tarot';

  // Persist font size
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_FONT_KEY, fontSize);
    } catch {
      // ignore storage errors
    }
  }, [fontSize]);

  // Persist current reading shortcuts
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_SHORTCUTS_KEY, JSON.stringify(shortcuts));
    } catch {
      // ignore storage errors
    }
  }, [shortcuts]);

  // Sync native Android status bar color with active deck DA
  useEffect(() => {
    const bgColor = activeDeck ? DECK_META[activeDeck].statusBarColor : '#121116';
    StatusBar.setStyle({ style: Style.Dark }).catch(() => {});
    StatusBar.setBackgroundColor({ color: bgColor }).catch(() => {});
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute('content', bgColor);
  }, [activeDeck]);

  // Filtered lists per deck
  const filteredTarot = useMemo(
    () => filterAndSearchCards(TAROT_CARDS, filter, query),
    [filter, query]
  );

  const groupedTarotSections = useMemo(() => {
    if (filter !== 'all' || query.trim().length > 0) return null;
    return SECTION_ORDER.map((sectionKey) => ({
      meta: SUIT_META[sectionKey],
      cards: filteredTarot.filter((card) =>
        sectionKey === 'majeur' ? card.arcana === 'majeur' : card.suit === sectionKey
      ),
    }));
  }, [filter, query, filteredTarot]);

  const filteredLumineuses = useMemo(
    () => searchLumineusesCards(LUMINEUSES_CARDS, query),
    [query]
  );

  const filteredDraconique = useMemo(
    () => searchDraconiqueCards(DRACONIQUE_CARDS, query),
    [query]
  );

  // Shortcut helpers
  const isPinned = (deckId: DeckId, cardId: string) =>
    shortcuts.some((s) => s.deckId === deckId && s.cardId === cardId);

  const toggleShortcut = (deckId: DeckId, cardId: string) => {
    setShortcuts((prev) => {
      const exists = prev.some((s) => s.deckId === deckId && s.cardId === cardId);
      if (exists) {
        return prev.filter((s) => !(s.deckId === deckId && s.cardId === cardId));
      }
      return [...prev, { deckId, cardId, addedAt: Date.now() }];
    });
  };

  const removeShortcut = (deckId: DeckId, cardId: string) => {
    setShortcuts((prev) => prev.filter((s) => !(s.deckId === deckId && s.cardId === cardId)));
  };

  const clearAllShortcuts = () => {
    setShortcuts([]);
    setDrawerOpen(false);
  };

  // Navigation helpers
  const handleSelectDeck = (deckId: DeckId) => {
    setActiveDeck(deckId);
    setSelectedCardId(null);
    setQuery('');
    setFilter('all');
    scrollPosRef.current = 0;
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const handleGoHome = () => {
    setActiveDeck(null);
    setSelectedCardId(null);
    setQuery('');
    setFilter('all');
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const handleOpenCard = (cardId: string) => {
    scrollPosRef.current = window.scrollY;
    setSelectedCardId(cardId);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const handleCloseCard = () => {
    setSelectedCardId(null);
    requestAnimationFrame(() => {
      window.scrollTo({ top: scrollPosRef.current, behavior: 'instant' as ScrollBehavior });
    });
  };

  const handleSwitchCard = (cardId: string) => {
    setSelectedCardId(cardId);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const handleJumpToShortcut = (shortcut: ReadingShortcut) => {
    setDrawerOpen(false);
    if (activeDeck !== shortcut.deckId) {
      setActiveDeck(shortcut.deckId);
      setQuery('');
      setFilter('all');
      scrollPosRef.current = 0;
    }
    setSelectedCardId(shortcut.cardId);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  // Android hardware Back button
  useEffect(() => {
    let removeListener: (() => void) | undefined;

    CapacitorApp.addListener('backButton', () => {
      if (drawerOpen) {
        setDrawerOpen(false);
      } else if (selectedCardId) {
        handleCloseCard();
      } else if (query.trim().length > 0) {
        setQuery('');
      } else if (activeDeck === 'tarot' && filter !== 'all') {
        setFilter('all');
      } else if (activeDeck !== null) {
        handleGoHome();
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
  }, [drawerOpen, selectedCardId, query, filter, activeDeck]);

  // Resolved shortcuts for dock & drawer
  const resolvedShortcuts = useMemo(
    () =>
      shortcuts
        .map((s) => {
          const meta = resolveShortcutLabel(s);
          return meta ? { shortcut: s, ...meta } : null;
        })
        .filter((item): item is NonNullable<typeof item> => item !== null),
    [shortcuts]
  );

  // Floating "Tirage en cours" dock & drawer
  const renderReadingDock = () => {
    if (resolvedShortcuts.length === 0) return null;

    return (
      <>
        <aside className="reading-dock" aria-label="Tirage en cours">
          <div className="reading-dock-inner">
            <div className="reading-dock-header">
              <button
                type="button"
                className="reading-dock-title-btn"
                onClick={() => setDrawerOpen(true)}
              >
                <SpreadCardsIcon size={15} />
                <span>Tirage en cours</span>
                <span className="reading-dock-badge">{resolvedShortcuts.length}</span>
              </button>

              <button
                type="button"
                className="reading-dock-manage"
                onClick={() => setDrawerOpen(true)}
              >
                Gérer
              </button>
            </div>

            <div className="reading-chips-row">
              {resolvedShortcuts.map(({ shortcut, name, accent }) => {
                const isCurrent =
                  activeDeck === shortcut.deckId && selectedCardId === shortcut.cardId;
                return (
                  <button
                    key={`${shortcut.deckId}:${shortcut.cardId}`}
                    type="button"
                    className={`reading-chip ${isCurrent ? 'active' : ''}`}
                    onClick={() => handleJumpToShortcut(shortcut)}
                  >
                    <span className="reading-chip-dot" style={{ background: accent }} />
                    <span className="reading-chip-text">{name}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </aside>

        {drawerOpen && (
          <div
            className="drawer-backdrop"
            role="dialog"
            aria-modal="true"
            aria-label="Cartes du tirage en cours"
            onClick={() => setDrawerOpen(false)}
          >
            <div className="drawer-sheet" onClick={(e) => e.stopPropagation()}>
              <div className="drawer-header">
                <h2 className="drawer-title">
                  <SpreadCardsIcon size={18} />
                  <span>Tirage en cours ({resolvedShortcuts.length})</span>
                </h2>
                <div className="drawer-actions">
                  <button
                    type="button"
                    className="drawer-clear-btn"
                    onClick={clearAllShortcuts}
                  >
                    <TrashIcon size={14} />
                    <span>Vider</span>
                  </button>
                  <button
                    type="button"
                    className="drawer-close-btn"
                    onClick={() => setDrawerOpen(false)}
                    aria-label="Fermer"
                  >
                    <ClearIcon size={16} />
                  </button>
                </div>
              </div>

              <div className="drawer-list">
                {resolvedShortcuts.map(({ shortcut, name, deckShort, accent }, idx) => (
                  <div key={`${shortcut.deckId}:${shortcut.cardId}`} className="drawer-item">
                    <button
                      type="button"
                      className="drawer-item-open"
                      onClick={() => handleJumpToShortcut(shortcut)}
                    >
                      <span
                        className="drawer-item-index"
                        style={{ borderColor: accent, color: accent }}
                      >
                        {idx + 1}
                      </span>
                      <div className="drawer-item-body">
                        <div className="drawer-item-name">{name}</div>
                        <div className="drawer-item-deck">{deckShort}</div>
                      </div>
                    </button>

                    <button
                      type="button"
                      className="drawer-item-remove"
                      onClick={() => removeShortcut(shortcut.deckId, shortcut.cardId)}
                      aria-label={`Retirer ${name} du tirage`}
                    >
                      <ClearIcon size={15} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </>
    );
  };

  // Common detail topbar
  const renderDetailTopbar = (deckId: DeckId, cardId: string) => {
    const pinned = isPinned(deckId, cardId);
    return (
      <header className="detail-topbar">
        <button type="button" className="back-btn" onClick={handleCloseCard}>
          <BackIcon size={18} />
          <span>Cartes</span>
        </button>

        <div className="detail-topbar-actions">
          <button
            type="button"
            className={`pin-detail-btn ${pinned ? 'pinned' : ''}`}
            onClick={() => toggleShortcut(deckId, cardId)}
            aria-pressed={pinned}
          >
            <BookmarkIcon size={15} filled={pinned} />
            <span>{pinned ? 'Dans le tirage' : '+ Tirage'}</span>
          </button>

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
    );
  };

  // Prev / Next footer nav
  const renderPrevNextNav = (
    prev: { id: string; label: string } | null,
    next: { id: string; label: string } | null
  ) => (
    <nav className="detail-footer-nav" aria-label="Navigation entre cartes">
      {prev ? (
        <button
          type="button"
          className="nav-card-btn"
          onClick={() => handleSwitchCard(prev.id)}
        >
          <span className="nav-card-dir">← Précédente</span>
          <span className="nav-card-label">{prev.label}</span>
        </button>
      ) : (
        <div style={{ flex: 1 }} />
      )}

      {next ? (
        <button
          type="button"
          className="nav-card-btn next"
          onClick={() => handleSwitchCard(next.id)}
        >
          <span className="nav-card-dir">Suivante →</span>
          <span className="nav-card-label">{next.label}</span>
        </button>
      ) : (
        <div style={{ flex: 1 }} />
      )}
    </nav>
  );

  // =========================================================
  // 1. HOME SCREEN (DECK SELECTOR)
  // =========================================================
  if (activeDeck === null) {
    return (
      <div className="theme-root" data-deck="tarot">
        <div className={`home-shell ${hasDock ? 'has-reading-dock' : ''}`}>
          <header className="home-hero">
            <div className="home-kicker">
              <Star8Icon size={12} />
              <span>Grimoire de Tirage</span>
              <Star8Icon size={12} />
            </div>
            <h1 className="home-title">Choisis ton jeu</h1>
            <p className="home-subtitle">
              Accède aux interprétations de tes jeux et épingle tes cartes dans le tirage en cours.
            </p>
          </header>

          <main className="deck-cards-stack">
            {DECK_ORDER.map((deckId) => {
              const meta = DECK_META[deckId];
              return (
                <button
                  key={deckId}
                  type="button"
                  className={`deck-card deck-card--${deckId}`}
                  onClick={() => handleSelectDeck(deckId)}
                >
                  <div className="deck-card-top">
                    <div className="deck-card-emblem">
                      <DeckIcon deck={deckId} size={23} />
                    </div>
                    <span className="deck-card-count">{meta.cardCount} cartes</span>
                  </div>

                  <div className="deck-card-body">
                    <h2 className="deck-card-title">{meta.title}</h2>
                    <p className="deck-card-subtitle">{meta.subtitle}</p>
                    <p className="deck-card-desc">{meta.description}</p>
                  </div>

                  <div className="deck-card-footer">
                    <span>Ouvrir le livret</span>
                    <ChevronRightIcon size={17} />
                  </div>
                </button>
              );
            })}
          </main>
        </div>

        {renderReadingDock()}
      </div>
    );
  }

  // =========================================================
  // 2. CARD DETAIL VIEWS
  // =========================================================
  if (selectedCardId) {
    const readingSizeStyle = {
      '--reading-size': fontSize === 'large' ? '1.18rem' : '1.03rem',
    } as React.CSSProperties;

    // 2A. Tarot des Chats Detail
    if (activeDeck === 'tarot') {
      const card = TAROT_CARDS.find((c) => c.id === selectedCardId);
      if (card) {
        const accent = getTarotCardAccent(card);
        const listForNav = filteredTarot.some((c) => c.id === card.id)
          ? filteredTarot
          : TAROT_CARDS;
        const idx = listForNav.findIndex((c) => c.id === card.id);
        const prev = idx > 0 ? { id: listForNav[idx - 1].id, label: listForNav[idx - 1].name } : null;
        const next =
          idx >= 0 && idx < listForNav.length - 1
            ? { id: listForNav[idx + 1].id, label: listForNav[idx + 1].name }
            : null;

        return (
          <div className="theme-root" data-deck="tarot">
            <div
              className={`detail-shell ${hasDock ? 'has-reading-dock' : ''}`}
              style={{ ...readingSizeStyle, '--detail-accent': accent } as React.CSSProperties}
            >
              {renderDetailTopbar('tarot', card.id)}

              <main className="detail-content">
                <section className="tarot-frame">
                  <div className="detail-category">
                    <SuitIcon
                      suit={card.arcana === 'majeur' ? 'majeur' : (card.suit ?? 'batons')}
                      size={14}
                    />
                    <span>{getTarotCategoryLabel(card)}</span>
                  </div>

                  {card.roman && <div className="detail-roman">{card.roman}</div>}
                  <h1 className="detail-name">{card.name}</h1>
                  {card.subtitle && <p className="detail-subtitle">{card.subtitle}</p>}

                  <div className="ornament-divider" aria-hidden="true">
                    <span />
                    <Star8Icon size={14} />
                    <span />
                  </div>

                  <div className="keywords-wrap">
                    {card.keywords.map((kw) => (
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
                    {card.upright.map((paragraph, i) => (
                      <p key={i} className="reading-text">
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
                  <p className="reading-text">{card.reversed}</p>
                </section>

                {renderPrevNextNav(prev, next)}
                <div className="booklet-page-note">Livret · page {card.page}</div>
              </main>
            </div>
            {renderReadingDock()}
          </div>
        );
      }
    }

    // 2B. L'Oracle des Lumineuses Detail
    if (activeDeck === 'lumineuses') {
      const card = LUMINEUSES_CARDS.find((c) => c.id === selectedCardId);
      if (card) {
        const listForNav = filteredLumineuses.some((c) => c.id === card.id)
          ? filteredLumineuses
          : LUMINEUSES_CARDS;
        const idx = listForNav.findIndex((c) => c.id === card.id);
        const prev =
          idx > 0
            ? {
                id: listForNav[idx - 1].id,
                label: `${listForNav[idx - 1].number}. ${listForNav[idx - 1].name}`,
              }
            : null;
        const next =
          idx >= 0 && idx < listForNav.length - 1
            ? {
                id: listForNav[idx + 1].id,
                label: `${listForNav[idx + 1].number}. ${listForNav[idx + 1].name}`,
              }
            : null;

        return (
          <div className="theme-root" data-deck="lumineuses">
            <div
              className={`detail-shell ${hasDock ? 'has-reading-dock' : ''}`}
              style={{ ...readingSizeStyle, '--detail-accent': '#DCA654' } as React.CSSProperties}
            >
              {renderDetailTopbar('lumineuses', card.id)}

              <main className="detail-content">
                <section className="tarot-frame">
                  <LumineusesFiligree className="frame-ornament-top" />
                  <div className="detail-category">
                    <LotusMandalaIcon size={15} />
                    <span>Archétype n° {card.number}</span>
                  </div>

                  <h1 className="detail-name">{card.name}</h1>

                  <div className="ornament-divider" aria-hidden="true">
                    <span />
                    <CelestialOrbIcon size={15} />
                    <span />
                  </div>
                </section>

                <section className="reading-section">
                  <h2 className="reading-label">
                    <LotusMandalaIcon size={15} />
                    <span>Portrait de l&apos;archétype</span>
                  </h2>
                  <div className="reading-paragraphs">
                    {card.intro.map((p, i) => (
                      <p key={i} className="reading-text">
                        {p}
                      </p>
                    ))}
                  </div>
                </section>

                <section className="reading-section">
                  <h2 className="reading-label">
                    <Star8Icon size={14} />
                    <span>Votre force</span>
                  </h2>
                  <div className="reading-paragraphs">
                    {card.force.map((p, i) => (
                      <p key={i} className="reading-text">
                        {p}
                      </p>
                    ))}
                  </div>
                </section>

                <section className="lum-shadow-section">
                  <h2 className="reading-label lum-shadow-label">
                    <CrescentMoonIcon size={15} />
                    <span>Votre face cachée</span>
                  </h2>
                  <div className="reading-paragraphs">
                    {card.faceCachee.map((p, i) => (
                      <p key={i} className="reading-text">
                        {p}
                      </p>
                    ))}
                  </div>
                </section>

                <section className="lum-balance-section">
                  <h2 className="reading-label lum-balance-label">
                    <CelestialOrbIcon size={15} />
                    <span>L&apos;équilibre</span>
                  </h2>
                  <div className="reading-paragraphs">
                    {card.equilibre.map((p, i) => (
                      <p key={i} className="reading-text">
                        {p}
                      </p>
                    ))}
                  </div>
                </section>

                <section className="lum-formula-section">
                  <h2 className="reading-label">
                    <Star8Icon size={13} />
                    <span>Formule alchimique</span>
                    <Star8Icon size={13} />
                  </h2>
                  <p className="lum-formula-quote">{card.formule}</p>
                </section>

                {renderPrevNextNav(prev, next)}
                <div className="booklet-page-note">
                  L&apos;Oracle des Lumineuses · {card.number} / {LUMINEUSES_CARDS.length}
                </div>
              </main>
            </div>
            {renderReadingDock()}
          </div>
        );
      }
    }

    // 2C. L'Oracle Draconique Detail
    if (activeDeck === 'draconique') {
      const card = DRACONIQUE_CARDS.find((c) => c.id === selectedCardId);
      if (card) {
        const listForNav = filteredDraconique.some((c) => c.id === card.id)
          ? filteredDraconique
          : DRACONIQUE_CARDS;
        const idx = listForNav.findIndex((c) => c.id === card.id);
        const prev = idx > 0 ? { id: listForNav[idx - 1].id, label: listForNav[idx - 1].name } : null;
        const next =
          idx >= 0 && idx < listForNav.length - 1
            ? { id: listForNav[idx + 1].id, label: listForNav[idx + 1].name }
            : null;

        return (
          <div className="theme-root" data-deck="draconique">
            <div
              className={`detail-shell ${hasDock ? 'has-reading-dock' : ''}`}
              style={{ ...readingSizeStyle, '--detail-accent': '#D6A44E' } as React.CSSProperties}
            >
              {renderDetailTopbar('draconique', card.id)}

              <main className="detail-content">
                <section className="tarot-frame">
                  <CelticBraid className="frame-ornament-top" />
                  <div className="detail-category">
                    <OuroborosIcon size={15} />
                    <span>Oracle Draconique · N° {card.number}</span>
                  </div>

                  <h1 className="detail-name">{card.name}</h1>

                  <div className="ornament-divider" aria-hidden="true">
                    <span />
                    <OuroborosIcon size={15} />
                    <span />
                  </div>

                  <div className="keywords-wrap">
                    {card.keywords.map((kw) => (
                      <span key={kw} className="keyword-pill">
                        {kw}
                      </span>
                    ))}
                  </div>
                </section>

                <section className="reading-section">
                  <h2 className="reading-label">
                    <OuroborosIcon size={15} />
                    <span>Message</span>
                  </h2>
                  <p className="reading-text">{card.message}</p>
                </section>

                <section className="rune-section">
                  <div className="rune-glyph-box" aria-hidden="true">
                    {getRuneGlyph(card.runeName)}
                  </div>
                  <div className="rune-body">
                    <div className="rune-title-row">
                      <span className="rune-kicker">Rune</span>
                      {card.runeName && <span className="rune-name">{card.runeName}</span>}
                    </div>
                    <p className="reading-text">{card.runeMeaning}</p>
                  </div>
                </section>

                <section className="reversed-section">
                  <h2 className="reversed-label">
                    <CrescentMoonIcon size={15} />
                    <span>Sens inversé</span>
                  </h2>
                  <p className="reading-text">{card.reversed}</p>
                </section>

                {renderPrevNextNav(prev, next)}
                <div className="booklet-page-note">
                  L&apos;Oracle Draconique · {card.number} / {DRACONIQUE_CARDS.length}
                </div>
              </main>
            </div>
            {renderReadingDock()}
          </div>
        );
      }
    }
  }

  // =========================================================
  // 3. DECK LIST & SEARCH VIEWS
  // =========================================================
  const deckMeta = DECK_META[activeDeck];
  const totalCount =
    activeDeck === 'tarot'
      ? TAROT_CARDS.length
      : activeDeck === 'lumineuses'
        ? LUMINEUSES_CARDS.length
        : DRACONIQUE_CARDS.length;

  const shownCount =
    activeDeck === 'tarot'
      ? filteredTarot.length
      : activeDeck === 'lumineuses'
        ? filteredLumineuses.length
        : filteredDraconique.length;

  const searchPlaceholder =
    activeDeck === 'tarot'
      ? 'Chercher une carte (ex: Mort, 6 épée, baguette…)'
      : activeDeck === 'lumineuses'
        ? 'Chercher un archétype (ex: 23, Lunaire, Alchimiste…)'
        : 'Chercher une créature, rune ou clé (ex: Algiz, Hydre…)';

  const renderTarotRow = (card: TarotCard) => {
    const accent = getTarotCardAccent(card);
    const metaText = card.subtitle ? card.subtitle : card.keywords.join(' · ');
    const pinned = isPinned('tarot', card.id);

    return (
      <div
        key={card.id}
        className={`card-row-wrap ${pinned ? 'pinned' : ''}`}
        style={{ '--row-accent': accent } as React.CSSProperties}
      >
        <button type="button" className="card-row-main" onClick={() => handleOpenCard(card.id)}>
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
        </button>

        <button
          type="button"
          className={`card-pin-btn ${pinned ? 'pinned' : ''}`}
          onClick={() => toggleShortcut('tarot', card.id)}
          aria-label={pinned ? `Retirer ${card.name} du tirage` : `Ajouter ${card.name} au tirage`}
          aria-pressed={pinned}
        >
          <BookmarkIcon size={17} filled={pinned} />
        </button>
      </div>
    );
  };

  const renderLumineusesRow = (card: LumineusesCard) => {
    const pinned = isPinned('lumineuses', card.id);
    return (
      <div
        key={card.id}
        className={`card-row-wrap ${pinned ? 'pinned' : ''}`}
        style={{ '--row-accent': '#DCA654' } as React.CSSProperties}
      >
        <button type="button" className="card-row-main" onClick={() => handleOpenCard(card.id)}>
          <div className="card-badge">
            <LotusMandalaIcon size={12} />
            <span className="card-badge-num">{card.number}</span>
          </div>

          <div className="card-row-body">
            <div className="card-row-name">{card.name}</div>
            <div className="card-row-meta">{card.formule}</div>
          </div>
        </button>

        <button
          type="button"
          className={`card-pin-btn ${pinned ? 'pinned' : ''}`}
          onClick={() => toggleShortcut('lumineuses', card.id)}
          aria-label={pinned ? `Retirer ${card.name} du tirage` : `Ajouter ${card.name} au tirage`}
          aria-pressed={pinned}
        >
          <BookmarkIcon size={17} filled={pinned} />
        </button>
      </div>
    );
  };

  const renderDraconiqueRow = (card: DraconiqueCard) => {
    const pinned = isPinned('draconique', card.id);
    const metaText = card.runeName
      ? `Rune ${card.runeName} · ${card.keywords.join(', ')}`
      : card.keywords.join(' · ');

    return (
      <div
        key={card.id}
        className={`card-row-wrap ${pinned ? 'pinned' : ''}`}
        style={{ '--row-accent': '#D6A44E' } as React.CSSProperties}
      >
        <button type="button" className="card-row-main" onClick={() => handleOpenCard(card.id)}>
          <div className="card-badge">
            <span className="card-badge-rune">{getRuneGlyph(card.runeName)}</span>
          </div>

          <div className="card-row-body">
            <div className="card-row-name">{card.name}</div>
            <div className="card-row-meta">{metaText}</div>
          </div>
        </button>

        <button
          type="button"
          className={`card-pin-btn ${pinned ? 'pinned' : ''}`}
          onClick={() => toggleShortcut('draconique', card.id)}
          aria-label={pinned ? `Retirer ${card.name} du tirage` : `Ajouter ${card.name} au tirage`}
          aria-pressed={pinned}
        >
          <BookmarkIcon size={17} filled={pinned} />
        </button>
      </div>
    );
  };

  return (
    <div className="theme-root" data-deck={themeDeck}>
      <div className={`app-shell ${hasDock ? 'has-reading-dock' : ''}`}>
        <header className="top-header">
          <div className="brand-row">
            <div className="brand-left">
              <button
                type="button"
                className="home-back-btn"
                onClick={handleGoHome}
                aria-label="Choisir un autre jeu"
              >
                <BackIcon size={19} />
              </button>
              <div className="brand-title-wrap">
                <DeckIcon deck={activeDeck} className="brand-star" size={19} />
                <h1 className="brand-title">{deckMeta.title}</h1>
              </div>
            </div>

            <span className="brand-count">
              {shownCount} / {totalCount}
            </span>
          </div>

          <div className={`search-box ${activeDeck !== 'tarot' ? 'no-filters' : ''}`}>
            <SearchIcon className="search-icon" size={17} />
            <input
              ref={searchInputRef}
              type="search"
              className="search-input"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={searchPlaceholder}
              aria-label="Rechercher une carte"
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

          {activeDeck === 'tarot' && (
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
          )}
        </header>

        <main className="list-container">
          {shownCount === 0 ? (
            <div className="empty-state">
              <DeckIcon deck={activeDeck} className="empty-state-star" size={34} />
              <p className="empty-state-title">Aucune carte trouvée</p>
              <p className="empty-state-hint">
                Essaie un autre mot-clé, un numéro ou un nom de carte.
              </p>
              <button
                type="button"
                className="reset-btn"
                onClick={() => {
                  setQuery('');
                  setFilter('all');
                }}
              >
                Afficher les {totalCount} cartes
              </button>
            </div>
          ) : activeDeck === 'tarot' ? (
            groupedTarotSections ? (
              groupedTarotSections.map(({ meta, cards }) => (
                <section key={meta.key} className="section-block">
                  <div
                    className="section-header"
                    style={{ '--section-accent': meta.accent } as React.CSSProperties}
                  >
                    <SuitIcon suit={meta.key} size={15} />
                    <h2 className="section-title">{meta.label}</h2>
                    <span className="section-line" />
                  </div>
                  <div className="cards-grid">{cards.map(renderTarotRow)}</div>
                </section>
              ))
            ) : (
              <div className="cards-grid">{filteredTarot.map(renderTarotRow)}</div>
            )
          ) : activeDeck === 'lumineuses' ? (
            <div className="cards-grid">{filteredLumineuses.map(renderLumineusesRow)}</div>
          ) : (
            <div className="cards-grid">{filteredDraconique.map(renderDraconiqueRow)}</div>
          )}
        </main>
      </div>

      {renderReadingDock()}
    </div>
  );
}
