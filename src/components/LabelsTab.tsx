import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  Award,
  Check,
  Compass,
  Search,
  ShieldCheck,
} from 'lucide-react';
import {
  FOOD_LABELS,
  FoodLabelItem,
  FUZZY_ORIGINS,
  HONEY_SPICES_CHECKLIST,
  LabelCategory,
} from '../data/labels';
import { normalizeText } from '../utils/storage';

type FilterValue = 'tous' | LabelCategory;

const FILTERS: { id: FilterValue; label: string }[] = [
  { id: 'tous', label: 'Tous' },
  { id: 'officiel', label: 'Garanties officielles' },
  { id: 'exigeant', label: 'Très exigeants' },
  { id: 'marketing', label: 'Marketing à vérifier' },
];

function LabelEmblem({ item }: { item: FoodLabelItem }) {
  const isOfficial = item.category === 'officiel';
  const isStrict = item.category === 'exigeant';

  return (
    <div
      className="w-16 h-16 rounded-xl flex flex-col items-center justify-center text-center px-1 shrink-0 select-none"
      style={{
        backgroundColor: item.badgeColor,
        color: item.badgeTextColor,
      }}
      aria-hidden="true"
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="mb-0.5">
        {isOfficial ? (
          <path
            d="M12 3L4 6.5V12C4 16.8 7.4 20.6 12 22C16.6 20.6 20 16.8 20 12V6.5L12 3Z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        ) : isStrict ? (
          <path
            d="M12 2.5L14.8 8.3L21 9.2L16.5 13.6L17.6 19.8L12 16.8L6.4 19.8L7.5 13.6L3 9.2L9.2 8.3L12 2.5Z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        ) : (
          <path
            d="M12 4L21 19H3L12 4ZM12 10V13.5M12 16.5H12.01"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}
      </svg>
      <span className="text-[10px] font-bold leading-tight tracking-tight uppercase">
        {item.shortCode}
      </span>
    </div>
  );
}

export default function LabelsTab() {
  const [filter, setFilter] = useState<FilterValue>('tous');
  const [query, setQuery] = useState('');

  const filteredLabels = useMemo(() => {
    const q = normalizeText(query);
    return FOOD_LABELS.filter((item) => {
      if (filter !== 'tous' && item.category !== filter) return false;
      if (!q) return true;
      return (
        normalizeText(item.name).includes(q) ||
        normalizeText(item.guarantees).includes(q) ||
        normalizeText(item.shelfAdvice).includes(q)
      );
    });
  }, [filter, query]);

  function getTrustStyle(category: LabelCategory) {
    if (category === 'exigeant') {
      return {
        bg: 'var(--vp-ok-bg)',
        border: 'var(--vp-ok-border)',
        text: 'var(--vp-ok-text)',
        Icon: Award,
      };
    }
    if (category === 'officiel') {
      return {
        bg: 'var(--vp-accent-soft)',
        border: 'var(--vp-accent-border)',
        text: 'var(--vp-accent-text)',
        Icon: ShieldCheck,
      };
    }
    return {
      bg: 'var(--vp-warn-bg)',
      border: 'var(--vp-warn-border)',
      text: 'var(--vp-warn-text)',
      Icon: AlertTriangle,
    };
  }

  return (
    <section aria-labelledby="labels-heading" className="space-y-6">
      {/* Header & filters */}
      <div className="vp-card rounded-2xl p-4 sm:p-6 space-y-4">
        <div>
          <h2 id="labels-heading" className="text-xl sm:text-2xl font-bold">
            Tri-Labels &amp; origines floues
          </h2>
          <p className="text-base mt-1" style={{ color: 'var(--vp-text-muted)' }}>
            Distinguer en un coup d’œil les vraies garanties officielles des simples arguments
            commerciaux sur les emballages.
          </p>
        </div>

        {/* Filter buttons */}
        <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2" role="group" aria-label="Filtrer les labels">
          {FILTERS.map((f) => {
            const active = filter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                aria-pressed={active}
                className="min-h-[48px] px-3.5 py-2 rounded-xl text-sm sm:text-base font-semibold transition-colors text-center"
                style={
                  active
                    ? {
                        backgroundColor: 'var(--vp-accent)',
                        color: 'var(--vp-on-accent)',
                        border: '1.5px solid var(--vp-accent)',
                      }
                    : {
                        backgroundColor: 'var(--vp-surface-soft)',
                        color: 'var(--vp-text)',
                        border: '1.5px solid var(--vp-border)',
                      }
                }
              >
                {f.label}
              </button>
            );
          })}
        </div>

        {/* Search */}
        <div className="relative">
          <label htmlFor="label-search" className="sr-only">
            Rechercher un label ou une mention
          </label>
          <Search
            className="w-5 h-5 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            style={{ color: 'var(--vp-text-muted)' }}
            aria-hidden="true"
          />
          <input
            id="label-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Chercher un label (ex. AOP, Bio, Fermier, Sans sucre...)"
            className="vp-input w-full rounded-xl pl-11 pr-4"
          />
        </div>
      </div>

      {/* Labels list */}
      <div className="space-y-3">
        <p className="text-sm sm:text-base font-semibold" style={{ color: 'var(--vp-text-muted)' }}>
          {filteredLabels.length} fiche{filteredLabels.length > 1 ? 's' : ''} affichée
          {filteredLabels.length > 1 ? 's' : ''}
        </p>

        {filteredLabels.length === 0 ? (
          <div className="vp-card rounded-2xl p-6 text-center space-y-2">
            <p className="font-semibold text-base">Aucun label ne correspond à cette recherche.</p>
            <button
              type="button"
              onClick={() => {
                setFilter('tous');
                setQuery('');
              }}
              className="vp-btn-secondary px-5 rounded-xl mt-2"
            >
              Afficher tous les labels
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {filteredLabels.map((item) => {
              const trust = getTrustStyle(item.category);
              const TrustIcon = trust.Icon;
              return (
                <article key={item.id} className="vp-card rounded-2xl p-4 sm:p-5 space-y-4">
                  <div className="flex items-start gap-3.5">
                    <LabelEmblem item={item} />
                    <div className="min-w-0 flex-1 space-y-1.5">
                      <h3 className="text-lg font-bold leading-snug">{item.name}</h3>
                      <div
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-sm font-semibold max-w-full"
                        style={{
                          backgroundColor: trust.bg,
                          border: `1px solid ${trust.border}`,
                          color: trust.text,
                        }}
                      >
                        <TrustIcon className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>{item.trustLabel}</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2.5 text-base leading-relaxed">
                    <p>
                      <strong className="font-semibold">Ce qu’il garantit : </strong>
                      {item.guarantees}
                    </p>
                    <p style={{ color: 'var(--vp-text-muted)' }}>
                      <strong className="font-semibold" style={{ color: 'var(--vp-text)' }}>
                        Ses limites :{' '}
                      </strong>
                      {item.limits}
                    </p>
                    <div
                      className="rounded-xl p-3 text-sm sm:text-base"
                      style={{ backgroundColor: 'var(--vp-surface-soft)' }}
                    >
                      <strong className="font-semibold" style={{ color: 'var(--vp-accent-text)' }}>
                        En rayon :{' '}
                      </strong>
                      {item.shelfAdvice}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {/* Fuzzy origins decoder */}
      <div className="vp-card rounded-2xl p-4 sm:p-6 space-y-5">
        <div className="flex items-start gap-3">
          <Compass
            className="w-6 h-6 shrink-0 mt-1"
            style={{ color: 'var(--vp-accent-text)' }}
            aria-hidden="true"
          />
          <div>
            <h3 className="text-xl font-bold">Décodeur des origines floues</h3>
            <p className="text-base mt-1" style={{ color: 'var(--vp-text-muted)' }}>
              Miel, épices, tomates ou plats cuisinés : comment lire entre les lignes quand un
              drapeau ou une mention d’origine vous met le doute.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {FUZZY_ORIGINS.map((origin) => (
            <article
              key={origin.id}
              className="rounded-xl p-4 space-y-2"
              style={{
                backgroundColor: 'var(--vp-surface-soft)',
                border: '1px solid var(--vp-border)',
              }}
            >
              <h4 className="font-bold text-base leading-snug">{origin.phrase}</h4>
              <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--vp-text-muted)' }}>
                {origin.reality}
              </p>
              <p className="text-sm sm:text-base leading-relaxed">
                <strong style={{ color: 'var(--vp-accent-text)' }}>Bon réflexe : </strong>
                {origin.tip}
              </p>
            </article>
          ))}
        </div>

        {/* Practical honey & spices checklist */}
        <div
          className="rounded-xl p-4 sm:p-5 space-y-3"
          style={{
            backgroundColor: 'var(--vp-accent-soft)',
            border: '1px solid var(--vp-accent-border)',
          }}
        >
          <h4 className="text-base sm:text-lg font-bold" style={{ color: 'var(--vp-accent-text)' }}>
            Mini liste de vérification : vrai miel et bonnes épices
          </h4>
          <ul className="space-y-2.5">
            {HONEY_SPICES_CHECKLIST.map((line, index) => (
              <li key={index} className="flex items-start gap-2.5 text-sm sm:text-base leading-relaxed">
                <Check
                  className="w-5 h-5 shrink-0 mt-0.5"
                  style={{ color: 'var(--vp-accent-text)' }}
                  aria-hidden="true"
                />
                <span>{line}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
