import { useMemo, useState } from 'react';
import { Clock, Coins, Heart, Search, Utensils } from 'lucide-react';
import { SWAP_MOMENTS, SwapMoment, SWAPS_DB } from '../data/echanges';
import { normalizeText } from '../utils/storage';

interface EchangesTabProps {
  favoriteIds: string[];
  onToggleFavorite: (id: string, title: string) => void;
}

const MOMENT_LABELS: Record<SwapMoment, string> = {
  'petit-dejeuner': 'Petit-déjeuner',
  repas: 'Déjeuner / Dîner',
  gouter: 'Goûter',
  apero: 'Apéro',
};

export default function EchangesTab({
  favoriteIds,
  onToggleFavorite,
}: EchangesTabProps) {
  const [activeMoment, setActiveMoment] = useState<SwapMoment | 'tous' | 'favoris'>('tous');
  const [query, setQuery] = useState('');

  const filteredSwaps = useMemo(() => {
    const q = normalizeText(query);
    return SWAPS_DB.filter((item) => {
      if (activeMoment === 'favoris') {
        if (!favoriteIds.includes(item.id)) return false;
      } else if (activeMoment !== 'tous' && item.moment !== activeMoment) {
        return false;
      }
      if (!q) return true;
      return (
        normalizeText(item.craving).includes(q) ||
        normalizeText(item.issue).includes(q) ||
        item.alternatives.some((alt) => normalizeText(alt.title).includes(q))
      );
    });
  }, [activeMoment, query, favoriteIds]);

  return (
    <section aria-labelledby="echanges-heading" className="space-y-6">
      {/* Header & filters */}
      <div className="vp-card rounded-2xl p-4 sm:p-6 space-y-4">
        <div className="flex items-start gap-3">
          <Utensils
            className="w-6 h-6 shrink-0 mt-1"
            style={{ color: 'var(--vp-accent-text)' }}
            aria-hidden="true"
          />
          <div>
            <h2 id="echanges-heading" className="text-xl sm:text-2xl font-bold">
              Boîte à échanges sains
            </h2>
            <p className="text-base mt-1" style={{ color: 'var(--vp-text-muted)' }}>
              J’ai envie de… Trouvez 3 remplacements simples, rapides et accessibles à base
              d’aliments bruts, sans privation ni culpabilité.
            </p>
          </div>
        </div>

        {/* Moment filter bar */}
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrer par moment de la journée">
          {SWAP_MOMENTS.map((m) => {
            const active = activeMoment === m.id;
            const countSuffix =
              m.id === 'favoris' && favoriteIds.length > 0 ? ` (${favoriteIds.length})` : '';
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => setActiveMoment(m.id)}
                aria-pressed={active}
                className="min-h-[48px] px-3.5 py-2 rounded-xl text-sm sm:text-base font-semibold transition-colors inline-flex items-center gap-1.5"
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
                {m.id === 'favoris' && (
                  <Heart
                    className="w-4 h-4 shrink-0"
                    fill={active ? 'currentColor' : 'none'}
                    aria-hidden="true"
                  />
                )}
                <span>
                  {m.label}
                  {countSuffix}
                </span>
              </button>
            );
          })}
        </div>

        {/* Search */}
        <div className="relative">
          <label htmlFor="swap-search" className="sr-only">
            Chercher une envie alimentaire
          </label>
          <Search
            className="w-5 h-5 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            style={{ color: 'var(--vp-text-muted)' }}
            aria-hidden="true"
          />
          <input
            id="swap-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Ex. chocolat, biscuits, pizza, soda, chips..."
            className="vp-input w-full rounded-xl pl-11 pr-4"
          />
        </div>
      </div>

      {/* Results */}
      {filteredSwaps.length === 0 ? (
        <div className="vp-card rounded-2xl p-6 text-center space-y-3">
          {activeMoment === 'favoris' ? (
            <>
              <p className="text-lg font-semibold">Vous n’avez pas encore d’échange en favori.</p>
              <p className="text-base" style={{ color: 'var(--vp-text-muted)' }}>
                Appuyez sur le cœur « Garder en favori » sur les idées qui vous plaisent pour les
                retrouver ici en un instant.
              </p>
              <button
                type="button"
                onClick={() => setActiveMoment('tous')}
                className="vp-btn-primary px-5 rounded-xl mt-1"
              >
                Voir toutes les idées
              </button>
            </>
          ) : (
            <>
              <p className="text-lg font-semibold">Aucune idée trouvée pour « {query} ».</p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setActiveMoment('tous');
                }}
                className="vp-btn-secondary px-5 rounded-xl"
              >
                Tout afficher
              </button>
            </>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {filteredSwaps.map((item) => {
            const isFav = favoriteIds.includes(item.id);
            return (
              <article key={item.id} className="vp-card rounded-2xl p-4 sm:p-5 flex flex-col gap-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-sm font-medium" style={{ color: 'var(--vp-text-muted)' }}>
                      J’ai envie de · {MOMENT_LABELS[item.moment]}
                    </p>
                    <h3 className="text-lg sm:text-xl font-bold leading-snug mt-0.5">
                      {item.craving}
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={() => onToggleFavorite(item.id, item.craving)}
                    aria-pressed={isFav}
                    aria-label={
                      isFav
                        ? `Retirer ${item.craving} des favoris`
                        : `Garder ${item.craving} en favori`
                    }
                    className="min-h-[48px] px-3.5 rounded-xl inline-flex items-center gap-1.5 text-sm font-semibold shrink-0 transition-colors"
                    style={
                      isFav
                        ? {
                            backgroundColor: 'var(--vp-accent)',
                            color: 'var(--vp-on-accent)',
                          }
                        : {
                            backgroundColor: 'var(--vp-surface-soft)',
                            color: 'var(--vp-text)',
                            border: '1px solid var(--vp-border)',
                          }
                    }
                  >
                    <Heart
                      className="w-4 h-4 shrink-0"
                      fill={isFav ? 'currentColor' : 'none'}
                      aria-hidden="true"
                    />
                    <span className="hidden sm:inline">
                      {isFav ? 'En favori' : 'Garder en favori'}
                    </span>
                  </button>
                </div>

                <p className="text-base leading-relaxed" style={{ color: 'var(--vp-text-muted)' }}>
                  <strong className="font-semibold" style={{ color: 'var(--vp-text)' }}>
                    Pourquoi changer en douceur :{' '}
                  </strong>
                  {item.issue}
                </p>

                <div className="space-y-2.5 flex-1">
                  <p className="text-sm font-bold" style={{ color: 'var(--vp-accent-text)' }}>
                    3 remplacements simples et gourmands :
                  </p>
                  <ol className="space-y-2.5">
                    {item.alternatives.map((alt, idx) => (
                      <li
                        key={idx}
                        className="rounded-xl p-3.5 space-y-1.5"
                        style={{
                          backgroundColor: 'var(--vp-surface-soft)',
                          border: '1px solid var(--vp-border)',
                        }}
                      >
                        <p className="text-base font-semibold leading-snug">
                          {idx + 1}. {alt.title}
                        </p>
                        <div
                          className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm"
                          style={{ color: 'var(--vp-text-muted)' }}
                        >
                          <span className="inline-flex items-center gap-1">
                            <Clock className="w-4 h-4 shrink-0" aria-hidden="true" />
                            <span>{alt.prepTime}</span>
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <Coins className="w-4 h-4 shrink-0" aria-hidden="true" />
                            <span>{alt.budgetTip}</span>
                          </span>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
