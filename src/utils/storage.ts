export interface PriceLogEntry {
  id: string;
  productName: string;
  note: string;
  price: number;
  quantity: number;
  unit: 'g' | 'kg' | 'ml' | 'L' | 'unite';
  unitPrice: number; // per kg, per L, or per unit
  baseUnitLabel: 'kg' | 'L' | 'pièce';
  date: string; // YYYY-MM-DD
  createdAt: number;
}

export interface OpenRouterConfig {
  apiKey: string;
  model: string;
}

export interface VraiPanierBackup {
  version: 1;
  exportedAt: string;
  priceLog: PriceLogEntry[];
  favoriteSwaps: string[];
}

const KEYS = {
  priceLog: 'vraipanier_price_log_v1',
  favoriteSwaps: 'vraipanier_favorite_swaps_v1',
  openRouter: 'vraipanier_openrouter_v1',
};

export const DEFAULT_OPENROUTER_MODEL = 'mistralai/mistral-small-3.1-24b-instruct';

export function normalizeText(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[’'`]/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

export function loadPriceLog(): PriceLogEntry[] {
  try {
    const raw = localStorage.getItem(KEYS.priceLog);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function savePriceLog(entries: PriceLogEntry[]): void {
  try {
    localStorage.setItem(KEYS.priceLog, JSON.stringify(entries));
  } catch {
    // Ignore storage quota errors silently
  }
}

export function loadFavoriteSwaps(): string[] {
  try {
    const raw = localStorage.getItem(KEYS.favoriteSwaps);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x) => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

export function saveFavoriteSwaps(ids: string[]): void {
  try {
    localStorage.setItem(KEYS.favoriteSwaps, JSON.stringify(ids));
  } catch {
    // Ignore storage quota errors silently
  }
}

export function loadOpenRouterConfig(): OpenRouterConfig {
  try {
    const raw = localStorage.getItem(KEYS.openRouter);
    if (!raw) return { apiKey: '', model: DEFAULT_OPENROUTER_MODEL };
    const parsed = JSON.parse(raw);
    return {
      apiKey: typeof parsed?.apiKey === 'string' ? parsed.apiKey : '',
      model:
        typeof parsed?.model === 'string' && parsed.model.trim()
          ? parsed.model.trim()
          : DEFAULT_OPENROUTER_MODEL,
    };
  } catch {
    return { apiKey: '', model: DEFAULT_OPENROUTER_MODEL };
  }
}

export function saveOpenRouterConfig(config: OpenRouterConfig): void {
  try {
    localStorage.setItem(
      KEYS.openRouter,
      JSON.stringify({
        apiKey: config.apiKey.trim(),
        model: config.model.trim() || DEFAULT_OPENROUTER_MODEL,
      })
    );
  } catch {
    // Ignore storage quota errors silently
  }
}

export function clearAllVraiPanierData(): void {
  try {
    localStorage.removeItem(KEYS.priceLog);
    localStorage.removeItem(KEYS.favoriteSwaps);
    localStorage.removeItem(KEYS.openRouter);
  } catch {
    // Ignore errors
  }
}

export function formatEuro(value: number): string {
  return value.toLocaleString('fr-FR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

export function formatDateFr(isoDate: string): string {
  const parts = isoDate.split('-');
  if (parts.length !== 3) return isoDate;
  return `${parts[2]}/${parts[1]}/${parts[0]}`;
}
