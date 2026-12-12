import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  CalendarDays,
  CheckCircle2,
  Eye,
  Flame,
  HeartPulse,
  PackageCheck,
  Search,
  ShieldAlert,
  Wind,
} from 'lucide-react';
import {
  evaluateExpiry,
  EXPIRY_FOODS,
  ExpiryFoodItem,
  FOOD_CATEGORIES,
  FoodCategory,
  VerdictLevel,
} from '../data/perime';
import { normalizeText, todayIso } from '../utils/storage';

const VERDICT_STYLE: Record<
  VerdictLevel,
  {
    bg: string;
    border: string;
    text: string;
    Icon: typeof CheckCircle2;
  }
> = {
  bon: {
    bg: 'var(--vp-ok-bg)',
    border: 'var(--vp-ok-border)',
    text: 'var(--vp-ok-text)',
    Icon: CheckCircle2,
  },
  cuire: {
    bg: 'var(--vp-warn-bg)',
    border: 'var(--vp-warn-border)',
    text: 'var(--vp-warn-text)',
    Icon: Flame,
  },
  jeter: {
    bg: 'var(--vp-danger-bg)',
    border: 'var(--vp-danger-border)',
    text: 'var(--vp-danger-text)',
    Icon: ShieldAlert,
  },
};

function daysBetweenTodayAndIso(iso: string): number {
  const parts = iso.split('-').map(Number);
  if (parts.length !== 3 || parts.some(isNaN)) return 0;
  const now = new Date();
  const todayUtc = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  const targetUtc = Date.UTC(parts[0], parts[1] - 1, parts[2]);
  return Math.round((todayUtc - targetUtc) / (1000 * 60 * 60 * 24));
}

export default function PerimeTab() {
  const [category, setCategory] = useState<'tous' | FoodCategory>('tous');
  const [query, setQuery] = useState('');
  const [selectedFoodId, setSelectedFoodId] = useState<string>(EXPIRY_FOODS[0].id);

  // Allow choosing either a calendar date OR direct days past
  const [inputMode, setInputMode] = useState<'jours' | 'date'>('jours');
  const [daysPastInput, setDaysPastInput] = useState<string>('3');
  const [dateInput, setDateInput] = useState<string>(todayIso);

  const filteredFoods = useMemo(() => {
    const q = normalizeText(query);
    return EXPIRY_FOODS.filter((item) => {
      if (category !== 'tous' && item.category !== category) return false;
      if (!q) return true;
      return normalizeText(item.name).includes(q);
    });
  }, [category, query]);

  const selectedFood: ExpiryFoodItem = useMemo(() => {
    return (
      EXPIRY_FOODS.find((f) => f.id === selectedFoodId) || EXPIRY_FOODS[0]
    );
  }, [selectedFoodId]);

  const effectiveDaysPast = useMemo(() => {
    if (inputMode === 'date') {
      return daysBetweenTodayAndIso(dateInput);
    }
    const num = parseInt(daysPastInput, 10);
    return isNaN(num) ? 0 : num;
  }, [inputMode, dateInput, daysPastInput]);

  const verdict = useMemo(
    () => evaluateExpiry(selectedFood, effectiveDaysPast),
    [selectedFood, effectiveDaysPast]
  );

  const missingInput =
    inputMode === 'date' ? !dateInput : !/^\d+$/.test(daysPastInput.trim());

  const verdictVisual = VERDICT_STYLE[verdict.level];
  const VerdictIcon = verdictVisual.Icon;

  return (
    <section aria-labelledby="perime-heading" className="space-y-6">
      {/* DLC vs DDM reminder */}
      <div className="vp-card rounded-2xl p-4 sm:p-6 space-y-4">
        <div>
          <h2 id="perime-heading" className="text-xl sm:text-2xl font-bold">
            Vrai ou faux périmé ?
          </h2>
          <p className="text-base mt-1" style={{ color: 'var(--vp-text-muted)' }}>
            Évitez de jeter des aliments encore sains tout en écartant les vrais risques sanitaires.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          <div
            className="rounded-xl p-4 space-y-1.5"
            style={{
              backgroundColor: 'var(--vp-danger-bg)',
              border: '1px solid var(--vp-danger-border)',
            }}
          >
            <div className="flex items-center gap-2 font-bold text-base" style={{ color: 'var(--vp-danger-text)' }}>
              <ShieldAlert className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span>DLC : « À consommer jusqu’au… »</span>
            </div>
            <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--vp-text)' }}>
              Date limite stricte sur les produits très frais (viandes, poissons, charcuteries,
              plats traiteur). Ne prenez pas de risque après cette date.
            </p>
          </div>

          <div
            className="rounded-xl p-4 space-y-1.5"
            style={{
              backgroundColor: 'var(--vp-ok-bg)',
              border: '1px solid var(--vp-ok-border)',
            }}
          >
            <div className="flex items-center gap-2 font-bold text-base" style={{ color: 'var(--vp-ok-text)' }}>
              <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span>DDM : « À consommer de préférence avant le… »</span>
            </div>
            <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--vp-text)' }}>
              Simple repère de goût ou de texture (pâtes, conserves, lait UHT, chocolat, miel). Pas
              de danger après la date si l’emballage est intact.
            </p>
          </div>
        </div>
      </div>

      {/* Main checker grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left column: Food selector */}
        <div className="lg:col-span-5 vp-card rounded-2xl p-4 sm:p-5 space-y-4">
          <h3 className="text-lg font-bold">1. Choisissez l’aliment</h3>

          <div className="relative">
            <label htmlFor="perime-search" className="sr-only">
              Rechercher un aliment
            </label>
            <Search
              className="w-5 h-5 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              style={{ color: 'var(--vp-text-muted)' }}
              aria-hidden="true"
            />
            <input
              id="perime-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Ex. yaourt, œufs, jambon, lait..."
              className="vp-input w-full rounded-xl pl-11 pr-4"
            />
          </div>

          {/* Category filter buttons */}
          <div className="flex flex-wrap gap-2" role="group" aria-label="Catégories d'aliments">
            <button
              type="button"
              onClick={() => setCategory('tous')}
              aria-pressed={category === 'tous'}
              className="min-h-[48px] px-3.5 rounded-xl text-sm font-semibold transition-colors"
              style={
                category === 'tous'
                  ? { backgroundColor: 'var(--vp-accent)', color: 'var(--vp-on-accent)' }
                  : {
                      backgroundColor: 'var(--vp-surface-soft)',
                      color: 'var(--vp-text)',
                      border: '1px solid var(--vp-border)',
                    }
              }
            >
              Tous ({EXPIRY_FOODS.length})
            </button>
            {FOOD_CATEGORIES.map((cat) => {
              const active = category === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setCategory(cat.id)}
                  aria-pressed={active}
                  className="min-h-[48px] px-3.5 rounded-xl text-sm font-semibold transition-colors"
                  style={
                    active
                      ? { backgroundColor: 'var(--vp-accent)', color: 'var(--vp-on-accent)' }
                      : {
                          backgroundColor: 'var(--vp-surface-soft)',
                          color: 'var(--vp-text)',
                          border: '1px solid var(--vp-border)',
                        }
                  }
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          {/* Food list */}
          <div
            className="max-h-[340px] overflow-y-auto space-y-1.5 pr-1"
            role="group"
            aria-label="Liste des aliments"
          >
            {filteredFoods.length === 0 ? (
              <p className="text-base py-4 text-center" style={{ color: 'var(--vp-text-muted)' }}>
                Aucun aliment trouvé pour « {query} ».
              </p>
            ) : (
              filteredFoods.map((food) => {
                const isSelected = food.id === selectedFood.id;
                return (
                  <button
                    key={food.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSelectedFoodId(food.id)}
                    className="w-full min-h-[48px] px-3.5 py-2.5 rounded-xl text-left flex flex-wrap items-center justify-between gap-2 transition-colors"
                    style={
                      isSelected
                        ? {
                            backgroundColor: 'var(--vp-accent)',
                            color: 'var(--vp-on-accent)',
                          }
                        : {
                            backgroundColor: 'var(--vp-surface-soft)',
                            color: 'var(--vp-text)',
                          }
                    }
                  >
                    <span className="font-semibold text-base leading-snug">{food.name}</span>
                    <span
                      className="text-xs font-bold shrink-0 opacity-90"
                      style={isSelected ? undefined : { color: 'var(--vp-text-muted)' }}
                    >
                      {food.dateType}
                    </span>
                  </button>
                );
              })
            )}
          </div>
        </div>

        {/* Right column: Date & Verdict */}
        <div className="lg:col-span-7 space-y-4">
          <div className="vp-card rounded-2xl p-4 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-lg sm:text-xl font-bold">
                2. Vérifier : {selectedFood.name}
              </h3>
              <span className="text-sm font-semibold" style={{ color: 'var(--vp-text-muted)' }}>
                Mention habituelle : {selectedFood.dateType}
              </span>
            </div>

            {/* Mode toggle */}
            <div
              className="grid grid-cols-2 gap-2 p-1 rounded-xl"
              style={{ backgroundColor: 'var(--vp-surface-soft)' }}
            >
              <button
                type="button"
                onClick={() => setInputMode('jours')}
                className="min-h-[48px] rounded-lg px-3 text-sm sm:text-base font-semibold transition-colors"
                style={
                  inputMode === 'jours'
                    ? { backgroundColor: 'var(--vp-accent)', color: 'var(--vp-on-accent)' }
                    : { color: 'var(--vp-text)' }
                }
              >
                Nombre de jours dépassés
              </button>
              <button
                type="button"
                onClick={() => setInputMode('date')}
                className="min-h-[48px] rounded-lg px-3 text-sm sm:text-base font-semibold transition-colors inline-flex items-center justify-center gap-1.5"
                style={
                  inputMode === 'date'
                    ? { backgroundColor: 'var(--vp-accent)', color: 'var(--vp-on-accent)' }
                    : { color: 'var(--vp-text)' }
                }
              >
                <CalendarDays className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Date du paquet</span>
              </button>
            </div>

            {inputMode === 'jours' ? (
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-3">
                  <label htmlFor="days-past-num" className="text-base font-semibold">
                    Dépassé de combien de jours ?
                  </label>
                  <input
                    id="days-past-num"
                    type="number"
                    min={0}
                    max={3650}
                    value={daysPastInput}
                    onChange={(e) => setDaysPastInput(e.target.value)}
                    className="vp-input w-28 rounded-xl px-3.5 text-center font-bold tabular-nums"
                  />
                  <span className="text-base" style={{ color: 'var(--vp-text-muted)' }}>
                    jour(s)
                  </span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {[
                    { label: 'Aujourd’hui (0)', val: '0' },
                    { label: '+2 jours', val: '2' },
                    { label: '+7 jours', val: '7' },
                    { label: '+15 jours', val: '15' },
                    { label: '+1 mois', val: '30' },
                    { label: '+3 mois', val: '90' },
                  ].map((preset) => (
                    <button
                      key={preset.val}
                      type="button"
                      onClick={() => setDaysPastInput(preset.val)}
                      className="min-h-[48px] px-3.5 rounded-xl text-sm font-semibold transition-colors"
                      style={
                        daysPastInput === preset.val
                          ? {
                              backgroundColor: 'var(--vp-accent-soft)',
                              border: '1.5px solid var(--vp-accent)',
                              color: 'var(--vp-accent-text)',
                            }
                          : {
                              backgroundColor: 'var(--vp-surface-soft)',
                              border: '1px solid var(--vp-border)',
                              color: 'var(--vp-text)',
                            }
                      }
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div>
                <label htmlFor="package-date" className="block text-base font-semibold mb-1.5">
                  Date indiquée sur l’emballage
                </label>
                <input
                  id="package-date"
                  type="date"
                  value={dateInput}
                  onChange={(e) => setDateInput(e.target.value)}
                  className="vp-input w-full sm:max-w-xs rounded-xl px-3.5"
                />
              </div>
            )}

            {/* Verdict banner */}
            {missingInput ? (
              <p className="text-base font-semibold" role="status">
                Indiquez la date du paquet ou le nombre de jours pour obtenir le verdict.
              </p>
            ) : (
            <div
              className="rounded-2xl p-4 sm:p-5 space-y-2.5"
              aria-live="polite"
              style={{
                backgroundColor: verdictVisual.bg,
                border: `1.5px solid ${verdictVisual.border}`,
              }}
            >
              <div className="flex items-start gap-3">
                <VerdictIcon
                  className="w-7 h-7 shrink-0 mt-0.5"
                  style={{ color: verdictVisual.text }}
                  aria-hidden="true"
                />
                <div className="space-y-1">
                  <p className="text-lg sm:text-xl font-bold leading-snug" style={{ color: verdictVisual.text }}>
                    {verdict.title}
                  </p>
                  <p className="text-base leading-relaxed" style={{ color: 'var(--vp-text)' }}>
                    {verdict.summary}
                  </p>
                </div>
              </div>
            </div>
            )}

            {/* Specific food guidance */}
            <div className="space-y-2.5 text-base leading-relaxed pt-1">
              <p>
                <strong className="font-semibold">À savoir sur cet aliment : </strong>
                {selectedFood.explanation}
              </p>
              <p style={{ color: 'var(--vp-text-muted)' }}>
                <strong className="font-semibold" style={{ color: 'var(--vp-text)' }}>
                  Conservation :{' '}
                </strong>
                {selectedFood.storageTip}
              </p>
              <div
                className="rounded-xl p-3.5 text-sm sm:text-base"
                style={{ backgroundColor: 'var(--vp-surface-soft)' }}
              >
                <strong className="font-semibold" style={{ color: 'var(--vp-danger-text)' }}>
                  Signes qui imposent de jeter :{' '}
                </strong>
                {selectedFood.warningSigns}
              </div>
            </div>
          </div>

          {/* Always-visible 3 common-sense checks */}
          <div className="vp-card rounded-2xl p-4 sm:p-5 space-y-4">
            <h3 className="text-lg font-bold">Les 3 gestes de bon sens avant de manger</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="vp-card-soft rounded-xl p-3.5 space-y-1">
                <div className="flex items-center gap-2 font-bold text-base">
                  <Eye className="w-5 h-5 shrink-0" style={{ color: 'var(--vp-accent-text)' }} aria-hidden="true" />
                  <span>1. Regarder</span>
                </div>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--vp-text-muted)' }}>
                  Aucune moisissure, changement de couleur suspect ou aspect visqueux.
                </p>
              </div>
              <div className="vp-card-soft rounded-xl p-3.5 space-y-1">
                <div className="flex items-center gap-2 font-bold text-base">
                  <Wind className="w-5 h-5 shrink-0" style={{ color: 'var(--vp-accent-text)' }} aria-hidden="true" />
                  <span>2. Sentir</span>
                </div>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--vp-text-muted)' }}>
                  Pas d’odeur aigre, rance, soufrée ou inhabituelle à l’ouverture.
                </p>
              </div>
              <div className="vp-card-soft rounded-xl p-3.5 space-y-1">
                <div className="flex items-center gap-2 font-bold text-base">
                  <PackageCheck className="w-5 h-5 shrink-0" style={{ color: 'var(--vp-accent-text)' }} aria-hidden="true" />
                  <span>3. Emballage</span>
                </div>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--vp-text-muted)' }}>
                  Couvercle, opercule ou boîte jamais gonflé, bombé, fendu ni percé.
                </p>
              </div>
            </div>

            <div
              className="rounded-xl p-3.5 flex items-start gap-3 text-sm sm:text-base"
              style={{
                backgroundColor: 'var(--vp-warn-bg)',
                border: '1px solid var(--vp-warn-border)',
              }}
            >
              <HeartPulse
                className="w-5 h-5 shrink-0 mt-0.5"
                style={{ color: 'var(--vp-warn-text)' }}
                aria-hidden="true"
              />
              <p className="leading-relaxed">
                <strong style={{ color: 'var(--vp-warn-text)' }}>Prudence renforcée : </strong>
                pour les femmes enceintes, les jeunes enfants, les personnes âgées ou fragilisées,
                ne consommez jamais de produit frais après sa date, même de 24 heures. En cas de
                moindre doute, jetez.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
