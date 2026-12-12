import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  BookmarkPlus,
  CheckCircle2,
  Scale,
  Trash2,
  TrendingDown,
  TrendingUp,
} from 'lucide-react';
import {
  formatDateFr,
  formatEuro,
  normalizeText,
  parseNumberFr,
  todayIso,
  PriceLogEntry,
} from '../utils/storage';

type UnitOption = 'g' | 'kg' | 'ml' | 'L' | 'unite';
type PromoOption = 'normal' | 'lot2' | '2plus1' | 'minus50second';

interface ProductFormState {
  price: string;
  quantity: string;
  unit: UnitOption;
  promo: PromoOption;
}

interface ComputedProduct {
  effectivePrice: number;
  effectiveQuantityInBase: number; // in kg, L, or pieces
  rawTotalQtyInUnit: number;
  unitPrice: number;
  baseUnitLabel: 'kg' | 'L' | 'pièce';
  dimension: 'weight' | 'volume' | 'count';
}

interface VraiPrixTabProps {
  priceLog: PriceLogEntry[];
  onAddEntry: (entry: PriceLogEntry) => void;
  onDeleteEntry: (id: string) => void;
}

const PROMO_LABELS: { id: PromoOption; label: string; hint: string }[] = [
  { id: 'normal', label: '1 acheté (prix normal)', hint: 'Prix et poids d’un seul paquet' },
  { id: 'lot2', label: 'Lot de 2', hint: 'Prix du lot pour 2 fois ce poids' },
  { id: '2plus1', label: '2 + 1 offert', hint: 'Prix d’un paquet × 2 pour 3 paquets' },
  { id: 'minus50second', label: '-50 % sur le 2e', hint: 'Prix d’un paquet × 1,5 pour 2 paquets' },
];

function computeProduct(state: ProductFormState): ComputedProduct | null {
  const price = parseNumberFr(state.price);
  const qty = parseNumberFr(state.quantity);
  if (isNaN(price) || price <= 0 || isNaN(qty) || qty <= 0) return null;

  let effectivePrice = price;
  let qtyMultiplier = 1;

  if (state.promo === 'lot2') {
    effectivePrice = price;
    qtyMultiplier = 2;
  } else if (state.promo === '2plus1') {
    effectivePrice = price * 2;
    qtyMultiplier = 3;
  } else if (state.promo === 'minus50second') {
    effectivePrice = price * 1.5;
    qtyMultiplier = 2;
  }

  const rawTotalQtyInUnit = qty * qtyMultiplier;

  let effectiveQuantityInBase = rawTotalQtyInUnit;
  let baseUnitLabel: 'kg' | 'L' | 'pièce' = 'kg';
  let dimension: 'weight' | 'volume' | 'count' = 'weight';

  if (state.unit === 'g') {
    effectiveQuantityInBase = rawTotalQtyInUnit / 1000;
    baseUnitLabel = 'kg';
    dimension = 'weight';
  } else if (state.unit === 'kg') {
    effectiveQuantityInBase = rawTotalQtyInUnit;
    baseUnitLabel = 'kg';
    dimension = 'weight';
  } else if (state.unit === 'ml') {
    effectiveQuantityInBase = rawTotalQtyInUnit / 1000;
    baseUnitLabel = 'L';
    dimension = 'volume';
  } else if (state.unit === 'L') {
    effectiveQuantityInBase = rawTotalQtyInUnit;
    baseUnitLabel = 'L';
    dimension = 'volume';
  } else {
    effectiveQuantityInBase = rawTotalQtyInUnit;
    baseUnitLabel = 'pièce';
    dimension = 'count';
  }

  if (effectiveQuantityInBase <= 0) return null;

  return {
    effectivePrice,
    effectiveQuantityInBase,
    rawTotalQtyInUnit,
    unitPrice: effectivePrice / effectiveQuantityInBase,
    baseUnitLabel,
    dimension,
  };
}

function toGramsOrMl(quantity: number, unit: UnitOption): number | null {
  if (unit === 'g') return quantity;
  if (unit === 'kg') return quantity * 1000;
  if (unit === 'ml') return quantity;
  if (unit === 'L') return quantity * 1000;
  return quantity;
}

export default function VraiPrixTab({
  priceLog,
  onAddEntry,
  onDeleteEntry,
}: VraiPrixTabProps) {
  const [prodA, setProdA] = useState<ProductFormState>({
    price: '',
    quantity: '',
    unit: 'g',
    promo: 'normal',
  });

  const [prodB, setProdB] = useState<ProductFormState>({
    price: '',
    quantity: '',
    unit: 'g',
    promo: 'normal',
  });

  // Save to notebook form
  const [saveOpen, setSaveOpen] = useState(false);
  const [saveSource, setSaveSource] = useState<'A' | 'B'>('A');
  const [productName, setProductName] = useState('');
  const [note, setNote] = useState('');
  const [saveDate, setSaveDate] = useState(todayIso);
  const [formError, setFormError] = useState<string | null>(null);

  const calcA = useMemo(() => computeProduct(prodA), [prodA]);
  const calcB = useMemo(() => computeProduct(prodB), [prodB]);

  const comparison = useMemo(() => {
    if (!calcA || !calcB) return null;
    if (calcA.dimension !== calcB.dimension) {
      return { compatible: false as const };
    }
    const diff = Math.abs(calcA.unitPrice - calcB.unitPrice);
    if (diff < 0.005) {
      return {
        compatible: true as const,
        tie: true as const,
        baseUnitLabel: calcA.baseUnitLabel,
      };
    }
    const winner: 'A' | 'B' = calcA.unitPrice < calcB.unitPrice ? 'A' : 'B';
    const loserPrice = winner === 'A' ? calcB.unitPrice : calcA.unitPrice;
    const pctSaved = (diff / loserPrice) * 100;
    return {
      compatible: true as const,
      tie: false as const,
      winner,
      savingsPerBase: diff,
      pctSaved,
      baseUnitLabel: calcA.baseUnitLabel,
    };
  }, [calcA, calcB]);

  function openSaveForm(source: 'A' | 'B') {
    setSaveSource(source);
    setSaveOpen(true);
    setFormError(null);
  }

  function handleSaveToNotebook(e: React.FormEvent) {
    e.preventDefault();
    const state = saveSource === 'A' ? prodA : prodB;
    const calc = saveSource === 'A' ? calcA : calcB;

    if (!productName.trim()) {
      setFormError('Indiquez un nom de produit (par exemple : « Café moulu » ou « Beurre demi-sel »).');
      return;
    }
    if (!calc) {
      setFormError(`Remplissez d’abord un prix et une quantité valides pour le Produit ${saveSource}.`);
      return;
    }

    const entry: PriceLogEntry = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      productName: productName.trim(),
      note: note.trim(),
      price: calc.effectivePrice,
      quantity: calc.rawTotalQtyInUnit,
      packQuantity: parseNumberFr(state.quantity),
      unit: state.unit,
      unitPrice: calc.unitPrice,
      baseUnitLabel: calc.baseUnitLabel,
      date: saveDate || todayIso(),
      createdAt: Date.now(),
    };

    onAddEntry(entry);
    setProductName('');
    setNote('');
    setFormError(null);
    setSaveOpen(false);
  }

  // Enrich notebook entries with automatic shrinkflation & unit price comparison
  const enrichedLog = useMemo(() => {
    const sorted = [...priceLog].sort((a, b) => {
      if (a.date !== b.date) return b.date.localeCompare(a.date);
      return b.createdAt - a.createdAt;
    });

    return sorted.map((entry, idx) => {
      const normName = normalizeText(entry.productName);
      // Find the most recent older entry for the same product
      const previous = sorted.slice(idx + 1).find(
        (other) =>
          normalizeText(other.productName) === normName &&
          other.baseUnitLabel === entry.baseUnitLabel
      );

      if (!previous) {
        return { entry, previous: null, weightDelta: null, unitPricePctChange: null };
      }

      // On compare un paquet à un paquet : un lot de 2 puis un paquet seul n'est pas un rétrécissement.
      const currentSize = toGramsOrMl(entry.packQuantity ?? entry.quantity, entry.unit);
      const prevSize = toGramsOrMl(previous.packQuantity ?? previous.quantity, previous.unit);
      const weightDelta =
        currentSize !== null && prevSize !== null ? currentSize - prevSize : null;
      const unitPricePctChange =
        previous.unitPrice > 0
          ? ((entry.unitPrice - previous.unitPrice) / previous.unitPrice) * 100
          : null;

      return { entry, previous, weightDelta, unitPricePctChange };
    });
  }, [priceLog]);

  function renderProductCard(
    label: 'A' | 'B',
    state: ProductFormState,
    setState: React.Dispatch<React.SetStateAction<ProductFormState>>,
    calc: ComputedProduct | null,
    isWinner: boolean
  ) {
    const prefix = `prod-${label.toLowerCase()}`;
    return (
      <div
        className="vp-card rounded-2xl p-4 sm:p-5 space-y-4 transition-colors"
        style={
          isWinner
            ? {
                borderColor: 'var(--vp-accent)',
                boxShadow: '0 0 0 1px var(--vp-accent)',
              }
            : undefined
        }
      >
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-lg font-bold">Produit {label}</h3>
          {isWinner && (
            <span
              className="inline-flex items-center gap-1.5 text-sm font-bold px-2.5 py-1 rounded-lg"
              style={{
                backgroundColor: 'var(--vp-ok-bg)',
                color: 'var(--vp-ok-text)',
                border: '1px solid var(--vp-ok-border)',
              }}
            >
              <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Le moins cher</span>
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label htmlFor={`${prefix}-price`} className="block text-sm font-semibold mb-1">
              Prix affiché (€)
            </label>
            <input
              id={`${prefix}-price`}
              type="text"
              inputMode="decimal"
              value={state.price}
              onChange={(e) => setState((prev) => ({ ...prev, price: e.target.value }))}
              placeholder="Ex. 2,85"
              className="vp-input w-full rounded-xl px-3.5 tabular-nums"
            />
          </div>

          <div>
            <label htmlFor={`${prefix}-qty`} className="block text-sm font-semibold mb-1">
              Quantité d’un paquet
            </label>
            <div className="flex flex-wrap gap-2">
              <input
                id={`${prefix}-qty`}
                type="text"
                inputMode="decimal"
                value={state.quantity}
                onChange={(e) => setState((prev) => ({ ...prev, quantity: e.target.value }))}
                placeholder="Ex. 250"
                className="vp-input flex-1 min-w-[6rem] rounded-xl px-3.5 tabular-nums"
              />
              <label htmlFor={`${prefix}-unit`} className="sr-only">
                Unité
              </label>
              <select
                id={`${prefix}-unit`}
                value={state.unit}
                onChange={(e) =>
                  setState((prev) => ({ ...prev, unit: e.target.value as UnitOption }))
                }
                className="vp-input rounded-xl px-2.5 font-semibold shrink-0"
              >
                <option value="g">g</option>
                <option value="kg">kg</option>
                <option value="ml">ml</option>
                <option value="L">L</option>
                <option value="unite">pièces</option>
              </select>
            </div>
          </div>
        </div>

        <div>
          <label htmlFor={`${prefix}-promo`} className="block text-sm font-semibold mb-1">
            Promotion ou lot
          </label>
          <select
            id={`${prefix}-promo`}
            value={state.promo}
            onChange={(e) =>
              setState((prev) => ({ ...prev, promo: e.target.value as PromoOption }))
            }
            className="vp-input w-full rounded-xl px-3"
          >
            {PROMO_LABELS.map((p) => (
              <option key={p.id} value={p.id}>
                {p.label}
              </option>
            ))}
          </select>
          <p className="text-xs sm:text-sm mt-1" style={{ color: 'var(--vp-text-muted)' }}>
            {PROMO_LABELS.find((p) => p.id === state.promo)?.hint}
          </p>
        </div>

        <div
          className="rounded-xl p-3.5 flex flex-wrap items-center justify-between gap-2"
          style={{
            backgroundColor: calc ? 'var(--vp-accent-soft)' : 'var(--vp-surface-soft)',
            border: `1px solid ${calc ? 'var(--vp-accent-border)' : 'var(--vp-border)'}`,
          }}
        >
          <span className="text-sm font-semibold" style={{ color: 'var(--vp-text-muted)' }}>
            Vrai prix :
          </span>
          {calc ? (
            <div className="text-right">
              <p
                className="text-xl sm:text-2xl font-bold tabular-nums leading-tight"
                style={{ color: 'var(--vp-accent-text)' }}
              >
                {formatEuro(calc.unitPrice)} € / {calc.baseUnitLabel}
              </p>
              {state.promo !== 'normal' && (
                <p className="text-xs sm:text-sm tabular-nums mt-0.5" style={{ color: 'var(--vp-text-muted)' }}>
                  Total : {formatEuro(calc.effectivePrice)} € pour {calc.rawTotalQtyInUnit}{' '}
                  {state.unit === 'unite' ? 'pièces' : state.unit}
                </p>
              )}
            </div>
          ) : (
            <span className="text-sm" style={{ color: 'var(--vp-text-muted)' }}>
              Saisissez prix et quantité
            </span>
          )}
        </div>

        {calc && (
          <button
            type="button"
            onClick={() => openSaveForm(label)}
            className="vp-btn-secondary w-full rounded-xl px-4 inline-flex items-center justify-center gap-2 text-sm sm:text-base"
          >
            <BookmarkPlus className="w-5 h-5 shrink-0" aria-hidden="true" />
            <span>Enregistrer ce produit dans mon carnet</span>
          </button>
        )}
      </div>
    );
  }

  return (
    <section aria-labelledby="prix-heading" className="space-y-6">
      {/* Intro */}
      <div className="vp-card rounded-2xl p-4 sm:p-6">
        <div className="flex items-start gap-3">
          <Scale
            className="w-6 h-6 shrink-0 mt-1"
            style={{ color: 'var(--vp-accent-text)' }}
            aria-hidden="true"
          />
          <div>
            <h2 id="prix-heading" className="text-xl sm:text-2xl font-bold">
              Vrai prix au kilo &amp; suivi rétrécissement caché
            </h2>
            <p className="text-base mt-1" style={{ color: 'var(--vp-text-muted)' }}>
              Comparez deux paquets ou deux promotions sur le seul repère qui ne ment pas : le prix
              au kilo ou au litre. Enregistrez vos achats habituels pour repérer quand un paquet
              maigrit en silence.
            </p>
          </div>
        </div>
      </div>

      {/* Comparison result banner */}
      {comparison && (
        <div aria-live="polite">
          {!comparison.compatible ? (
            <div
              className="rounded-2xl p-4 flex items-start gap-3"
              style={{
                backgroundColor: 'var(--vp-warn-bg)',
                border: '1px solid var(--vp-warn-border)',
                color: 'var(--vp-warn-text)',
              }}
            >
              <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
              <p className="text-base">
                Les deux produits n’utilisent pas le même type d’unité (poids, liquide ou pièces).
                Choisissez la même famille d’unités pour les comparer.
              </p>
            </div>
          ) : comparison.tie ? (
            <div
              className="rounded-2xl p-4 flex items-center gap-3"
              style={{
                backgroundColor: 'var(--vp-ok-bg)',
                border: '1px solid var(--vp-ok-border)',
                color: 'var(--vp-ok-text)',
              }}
            >
              <CheckCircle2 className="w-6 h-6 shrink-0" aria-hidden="true" />
              <p className="text-base font-bold">
                Égalité parfaite : les deux reviennent exactement au même prix par{' '}
                {comparison.baseUnitLabel}.
              </p>
            </div>
          ) : (
            <div
              className="rounded-2xl p-4 sm:p-5 flex items-start gap-3"
              style={{
                backgroundColor: 'var(--vp-ok-bg)',
                border: '1.5px solid var(--vp-ok-border)',
                color: 'var(--vp-ok-text)',
              }}
            >
              <CheckCircle2 className="w-6 h-6 shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-lg sm:text-xl font-bold leading-snug">
                  Le Produit {comparison.winner} est réellement le moins cher
                </p>
                <p className="text-base mt-1 tabular-nums">
                  Économie de{' '}
                  <strong>
                    {formatEuro(comparison.savingsPerBase)} € par {comparison.baseUnitLabel}
                  </strong>{' '}
                  (soit <strong>{comparison.pctSaved.toFixed(0)} % moins cher</strong>).
                </p>
              </div>
            </div>
          )}
        </div>
      )}

      {/* A vs B cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {renderProductCard(
          'A',
          prodA,
          setProdA,
          calcA,
          Boolean(comparison && comparison.compatible && !comparison.tie && comparison.winner === 'A')
        )}
        {renderProductCard(
          'B',
          prodB,
          setProdB,
          calcB,
          Boolean(comparison && comparison.compatible && !comparison.tie && comparison.winner === 'B')
        )}
      </div>

      {/* Save to notebook modal/card */}
      {saveOpen && (
        <form
          onSubmit={handleSaveToNotebook}
          className="vp-card rounded-2xl p-4 sm:p-6 space-y-4"
          style={{ borderColor: 'var(--vp-accent)' }}
        >
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-lg font-bold">
              Ajouter le Produit {saveSource} dans mon carnet
            </h3>
            <button
              type="button"
              onClick={() => setSaveOpen(false)}
              className="vp-btn-secondary px-3.5 rounded-xl text-sm"
            >
              Fermer
            </button>
          </div>

          <p className="text-sm sm:text-base" style={{ color: 'var(--vp-text-muted)' }}>
            Utilisez toujours le même nom (ex. « Café moulu » ou « Huile d’olive ») pour que
            VraiPanier repère automatiquement les paquets qui rétrécissent ou les hausses au kilo.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label htmlFor="log-product-name" className="block text-sm font-semibold mb-1">
                Nom du produit *
              </label>
              <input
                id="log-product-name"
                type="text"
                value={productName}
                onChange={(e) => setProductName(e.target.value)}
                placeholder="Ex. Beurre demi-sel"
                list="existing-products"
                className="vp-input w-full rounded-xl px-3.5"
                required
              />
              <datalist id="existing-products">
                {Array.from(new Set(priceLog.map((p) => p.productName))).map((name) => (
                  <option key={name} value={name} />
                ))}
              </datalist>
            </div>

            <div>
              <label htmlFor="log-note" className="block text-sm font-semibold mb-1">
                Magasin ou note (facultatif)
              </label>
              <input
                id="log-note"
                type="text"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Ex. Marché du jeudi"
                className="vp-input w-full rounded-xl px-3.5"
              />
            </div>

            <div>
              <label htmlFor="log-date" className="block text-sm font-semibold mb-1">
                Date
              </label>
              <input
                id="log-date"
                type="date"
                value={saveDate}
                onChange={(e) => setSaveDate(e.target.value)}
                className="vp-input w-full rounded-xl px-3.5"
              />
            </div>
          </div>

          {formError && (
            <p className="text-sm font-semibold" style={{ color: 'var(--vp-danger-text)' }}>
              {formError}
            </p>
          )}

          <div className="flex flex-wrap gap-3">
            <button type="submit" className="vp-btn-primary px-6 rounded-xl">
              Enregistrer dans mon carnet
            </button>
            <button
              type="button"
              onClick={() => setSaveOpen(false)}
              className="vp-btn-secondary px-5 rounded-xl"
            >
              Annuler
            </button>
          </div>
        </form>
      )}

      {/* Anti-shrinkflation notebook */}
      <div className="vp-card rounded-2xl p-4 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h3 className="text-xl font-bold">Mon carnet anti-rétrécissement</h3>
            <p className="text-sm sm:text-base mt-0.5" style={{ color: 'var(--vp-text-muted)' }}>
              Enregistré uniquement sur votre appareil ({priceLog.length} relevé
              {priceLog.length > 1 ? 's' : ''})
            </p>
          </div>
        </div>

        {enrichedLog.length === 0 ? (
          <div
            className="rounded-xl p-5 text-base space-y-1.5"
            style={{
              backgroundColor: 'var(--vp-surface-soft)',
              color: 'var(--vp-text-muted)',
            }}
          >
            <p className="font-semibold" style={{ color: 'var(--vp-text)' }}>
              Votre carnet est encore vide.
            </p>
            <p>
              Calculez le prix d’un produit habituel ci-dessus puis appuyez sur « Enregistrer ce
              produit dans mon carnet ». La prochaine fois que vous le relèverez, VraiPanier vous
              alertera si le paquet a perdu des grammes ou augmenté au kilo.
            </p>
          </div>
        ) : (
          <div className="divide-y" style={{ borderColor: 'var(--vp-border)' }}>
            {enrichedLog.map(({ entry, previous, weightDelta, unitPricePctChange }) => {
              const shrunk = weightDelta !== null && weightDelta < -0.5;
              const priceRose = unitPricePctChange !== null && unitPricePctChange > 0.5;
              const priceDropped = unitPricePctChange !== null && unitPricePctChange < -0.5;
              const sizeUnitLabel =
                entry.unit === 'unite' ? 'pièce(s)' : entry.unit === 'ml' || entry.unit === 'L' ? 'ml' : 'g';

              return (
                <article
                  key={entry.id}
                  className="py-4 first:pt-1 last:pb-1 space-y-2.5"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="min-w-0">
                      <h4 className="text-lg font-bold leading-snug">{entry.productName}</h4>
                      <p className="text-sm tabular-nums mt-0.5" style={{ color: 'var(--vp-text-muted)' }}>
                        Le {formatDateFr(entry.date)}
                        {entry.note ? ` · ${entry.note}` : ''}
                        {' · '}
                        {entry.quantity.toLocaleString('fr-FR')} {entry.unit === 'unite' ? 'pièces' : entry.unit} à{' '}
                        {formatEuro(entry.price)} €
                      </p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <span
                        className="text-base sm:text-lg font-bold tabular-nums"
                        style={{ color: 'var(--vp-accent-text)' }}
                      >
                        {formatEuro(entry.unitPrice)} €/{entry.baseUnitLabel}
                      </span>
                      <button
                        type="button"
                        onClick={() => onDeleteEntry(entry.id)}
                        aria-label={`Supprimer ${entry.productName} du ${formatDateFr(entry.date)}`}
                        className="min-h-[48px] min-w-[48px] rounded-xl inline-flex items-center justify-center transition-colors"
                        style={{
                          backgroundColor: 'var(--vp-surface-soft)',
                          color: 'var(--vp-text-muted)',
                        }}
                      >
                        <Trash2 className="w-5 h-5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  {/* Alerts against previous purchase */}
                  {previous && (shrunk || priceRose || priceDropped) && (
                    <div className="flex flex-col sm:flex-row flex-wrap gap-2">
                      {shrunk && weightDelta !== null && (
                        <div
                          className="inline-flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-semibold tabular-nums"
                          style={{
                            backgroundColor: 'var(--vp-danger-bg)',
                            border: '1px solid var(--vp-danger-border)',
                            color: 'var(--vp-danger-text)',
                          }}
                        >
                          <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
                          <span>
                            Attention : le paquet a perdu {Math.round(Math.abs(weightDelta))}{' '}
                            {sizeUnitLabel} depuis le {formatDateFr(previous.date)}
                          </span>
                        </div>
                      )}

                      {priceRose && unitPricePctChange !== null && (
                        <div
                          className="inline-flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-semibold tabular-nums"
                          style={{
                            backgroundColor: 'var(--vp-warn-bg)',
                            border: '1px solid var(--vp-warn-border)',
                            color: 'var(--vp-warn-text)',
                          }}
                        >
                          <TrendingUp className="w-4 h-4 shrink-0" aria-hidden="true" />
                          <span>
                            +{unitPricePctChange.toFixed(1).replace('.', ',')} % au{' '}
                            {entry.baseUnitLabel} depuis le {formatDateFr(previous.date)}
                          </span>
                        </div>
                      )}

                      {priceDropped && unitPricePctChange !== null && (
                        <div
                          className="inline-flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-semibold tabular-nums"
                          style={{
                            backgroundColor: 'var(--vp-ok-bg)',
                            border: '1px solid var(--vp-ok-border)',
                            color: 'var(--vp-ok-text)',
                          }}
                        >
                          <TrendingDown className="w-4 h-4 shrink-0" aria-hidden="true" />
                          <span>
                            {unitPricePctChange.toFixed(1).replace('.', ',')} % au{' '}
                            {entry.baseUnitLabel} depuis le {formatDateFr(previous.date)}
                          </span>
                        </div>
                      )}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
