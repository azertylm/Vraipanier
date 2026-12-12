import { useEffect, useState } from 'react';
import {
  Award,
  CalendarCheck2,
  Repeat2,
  Scale,
  ScanText,
  SlidersHorizontal,
} from 'lucide-react';
import EtiquettesTab from './components/EtiquettesTab';
import LabelsTab from './components/LabelsTab';
import VraiPrixTab from './components/VraiPrixTab';
import PerimeTab from './components/PerimeTab';
import EchangesTab from './components/EchangesTab';
import OutilsAvancesDrawer from './components/OutilsAvancesDrawer';
import {
  clearAllVraiPanierData,
  DEFAULT_OPENROUTER_MODEL,
  loadFavoriteSwaps,
  loadOpenRouterConfig,
  loadPriceLog,
  OpenRouterConfig,
  PriceLogEntry,
  saveFavoriteSwaps,
  saveOpenRouterConfig,
  savePriceLog,
} from './utils/storage';

type TabId = 'etiquettes' | 'labels' | 'prix' | 'perime' | 'echanges';

const TABS: {
  id: TabId;
  label: string;
  Icon: typeof ScanText;
}[] = [
  { id: 'etiquettes', label: 'Étiquettes', Icon: ScanText },
  { id: 'labels', label: 'Labels', Icon: Award },
  { id: 'prix', label: 'Vrai Prix', Icon: Scale },
  { id: 'perime', label: 'Périmé ?', Icon: CalendarCheck2 },
  { id: 'echanges', label: 'Échanges', Icon: Repeat2 },
];

function VraiPanierMark() {
  return (
    <svg
      width="36"
      height="36"
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect width="36" height="36" rx="10" fill="var(--vp-accent)" />
      <path
        d="M9.5 16H26.5L24.7 25.2C24.4 26.5 23.3 27.5 22 27.5H14C12.7 27.5 11.6 26.5 11.3 25.2L9.5 16Z"
        stroke="white"
        strokeWidth="2.1"
        strokeLinejoin="round"
      />
      <path
        d="M13 16L16 10.5M23 16L20 10.5"
        stroke="white"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <path
        d="M15.5 21.5L17.5 23.5L21 19.5"
        stroke="white"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>('etiquettes');
  const [drawerOpen, setDrawerOpen] = useState(false);

  const [priceLog, setPriceLog] = useState<PriceLogEntry[]>(() => loadPriceLog());
  const [favoriteSwaps, setFavoriteSwaps] = useState<string[]>(() => loadFavoriteSwaps());
  const [openRouterConfig, setOpenRouterConfig] = useState<OpenRouterConfig>(() =>
    loadOpenRouterConfig()
  );

  const [toast, setToast] = useState<string | null>(null);

  // Sync data-accent and observe data-ab-theme changes from alphabette-barre.js
  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-accent', '#2E7D32');

    const syncTheme = () => {
      const abTheme = root.getAttribute('data-ab-theme');
      if (abTheme === 'nuit') {
        root.classList.add('dark');
      } else if (abTheme === 'jour') {
        root.classList.remove('dark');
      } else if (root.classList.contains('dark')) {
        root.setAttribute('data-ab-theme', 'nuit');
      } else {
        root.setAttribute('data-ab-theme', 'jour');
      }
    };

    syncTheme();

    const observer = new MutationObserver((mutations) => {
      for (const m of mutations) {
        if (m.attributeName === 'data-ab-theme') {
          const val = root.getAttribute('data-ab-theme');
          if (val === 'nuit') {
            root.classList.add('dark');
          } else {
            root.classList.remove('dark');
          }
        }
      }
    });

    observer.observe(root, {
      attributes: true,
      attributeFilter: ['data-ab-theme'],
    });

    return () => observer.disconnect();
  }, []);

  // Auto-hide toast notifications cleanly
  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  function handleAddPriceEntry(entry: PriceLogEntry) {
    const updated = [entry, ...priceLog];
    setPriceLog(updated);
    setToast(
      savePriceLog(updated)
        ? `« ${entry.productName} » enregistré dans votre carnet.`
        : 'Votre navigateur refuse l’enregistrement : ce relevé sera perdu à la fermeture.'
    );
  }

  function handleDeletePriceEntry(id: string) {
    const updated = priceLog.filter((item) => item.id !== id);
    setPriceLog(updated);
    savePriceLog(updated);
    setToast('Ligne supprimée du carnet.');
  }

  function handleToggleFavorite(id: string, title: string) {
    const exists = favoriteSwaps.includes(id);
    const updated = exists
      ? favoriteSwaps.filter((fav) => fav !== id)
      : [...favoriteSwaps, id];
    setFavoriteSwaps(updated);
    saveFavoriteSwaps(updated);
    setToast(exists ? `« ${title} » retiré des favoris.` : `« ${title} » ajouté à vos favoris.`);
  }

  function handleSaveOpenRouter(config: OpenRouterConfig) {
    setOpenRouterConfig(config);
    saveOpenRouterConfig(config);
    setToast(
      config.apiKey.trim()
        ? 'Clé OpenRouter enregistrée sur cet appareil.'
        : 'Clé OpenRouter retirée de cet appareil.'
    );
  }

  function handleImportBackup(data: { priceLog: PriceLogEntry[]; favoriteSwaps: string[] }) {
    setPriceLog(data.priceLog);
    savePriceLog(data.priceLog);
    setFavoriteSwaps(data.favoriteSwaps);
    saveFavoriteSwaps(data.favoriteSwaps);
    setToast('Sauvegarde importée avec succès.');
  }

  function handleClearAll() {
    clearAllVraiPanierData();
    setPriceLog([]);
    setFavoriteSwaps([]);
    setOpenRouterConfig({ apiKey: '', model: DEFAULT_OPENROUTER_MODEL });
    setToast('Toutes les données enregistrées sur cet appareil ont été effacées.');
  }

  function handleSelectTab(tab: TabId) {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (
    <div className="vp-app flex flex-col">
      {/* Main container with generous top space below alphabette-barre.js and bottom space for mobile nav */}
      <div className="w-full max-w-5xl mx-auto px-3.5 sm:px-6 pt-5 sm:pt-7 pb-28 md:pb-12 flex-1 flex flex-col">
        {/* Compact page header */}
        <header className="mb-5 sm:mb-6">
          <div className="flex items-center gap-3">
            <VraiPanierMark />
            <div className="min-w-0">
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight leading-tight">
                VraiPanier
              </h1>
              <p
                className="text-sm sm:text-base mt-0.5 leading-snug"
                style={{ color: 'var(--vp-text-muted)' }}
              >
                Décoder les étiquettes, les labels, les vrais prix et les dates en toute simplicité.
              </p>
            </div>
          </div>
        </header>

        {/* Desktop 5-tab navigation bar */}
        <nav
          aria-label="Navigation principale VraiPanier"
          className="hidden md:grid grid-cols-5 gap-2 p-1.5 rounded-2xl mb-6"
          style={{
            backgroundColor: 'var(--vp-surface)',
            border: '1px solid var(--vp-border)',
            boxShadow: 'var(--vp-shadow-sm)',
          }}
        >
          {TABS.map(({ id, label, Icon }) => {
            const active = activeTab === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => handleSelectTab(id)}
                aria-current={active ? 'page' : undefined}
                className="min-h-[50px] px-3 py-2 rounded-xl flex items-center justify-center gap-2 text-base font-semibold transition-colors whitespace-nowrap"
                style={
                  active
                    ? {
                        backgroundColor: 'var(--vp-accent)',
                        color: 'var(--vp-on-accent)',
                      }
                    : {
                        color: 'var(--vp-text)',
                        backgroundColor: 'transparent',
                      }
                }
              >
                <Icon className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>{label}</span>
              </button>
            );
          })}
        </nav>

        {/* Main active module */}
        <main className="flex-1">
          {activeTab === 'etiquettes' && (
            <EtiquettesTab
              openRouterConfig={openRouterConfig}
              onOpenAdvancedTools={() => setDrawerOpen(true)}
            />
          )}
          {activeTab === 'labels' && <LabelsTab />}
          {activeTab === 'prix' && (
            <VraiPrixTab
              priceLog={priceLog}
              onAddEntry={handleAddPriceEntry}
              onDeleteEntry={handleDeletePriceEntry}
            />
          )}
          {activeTab === 'perime' && <PerimeTab />}
          {activeTab === 'echanges' && (
            <EchangesTab
              favoriteIds={favoriteSwaps}
              onToggleFavorite={handleToggleFavorite}
            />
          )}
        </main>

        {/* Quiet footer with discrete Advanced Tools trigger */}
        <footer
          className="mt-10 pt-5 border-t flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          style={{ borderColor: 'var(--vp-border)' }}
        >
          <p className="text-sm leading-relaxed" style={{ color: 'var(--vp-text-muted)' }}>
            VraiPanier · Les fiches et les calculs fonctionnent sur votre appareil, même sans réseau
            une fois la page ouverte · Sans compte, sans suivi.
          </p>
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className="vp-btn-secondary px-4 rounded-xl inline-flex items-center justify-center gap-2 text-sm shrink-0 self-start sm:self-auto"
          >
            <SlidersHorizontal className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Outils avancés</span>
          </button>
        </footer>
      </div>

      {/* Fixed bottom 5-tab bar on mobile (360px friendly, >= 48px touch targets) */}
      <nav
        aria-label="Navigation principale mobile"
        className="vp-bottom-nav md:hidden fixed bottom-0 left-0 right-0 z-30 border-t pb-safe"
        style={{
          backgroundColor: 'var(--vp-surface)',
          borderColor: 'var(--vp-border)',
          boxShadow: '0 -2px 12px rgba(20, 35, 22, 0.08)',
        }}
      >
        <div className="vp-bottom-grid grid grid-cols-5">
          {TABS.map(({ id, label, Icon }) => {
            const active = activeTab === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => handleSelectTab(id)}
                aria-current={active ? 'page' : undefined}
                className="min-h-[58px] py-1.5 px-0.5 flex flex-col items-center justify-center gap-0.5 transition-colors"
                style={{
                  color: active ? 'var(--vp-accent-text)' : 'var(--vp-text-muted)',
                  backgroundColor: active ? 'var(--vp-accent-soft)' : 'transparent',
                }}
              >
                <Icon
                  className="w-5 h-5 shrink-0"
                  strokeWidth={active ? 2.4 : 2}
                  aria-hidden="true"
                />
                <span className="text-[11px] font-semibold leading-tight tracking-tight text-center max-w-full">
                  {label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Subtle accessible feedback toast */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 md:bottom-6 left-1/2 -translate-x-1/2 z-40 px-4 py-3 rounded-xl text-sm sm:text-base font-semibold max-w-[92vw] text-center"
          style={{
            backgroundColor: 'var(--vp-accent)',
            color: 'var(--vp-on-accent)',
            boxShadow: 'var(--vp-shadow-md)',
          }}
        >
          {toast}
        </div>
      )}

      {/* Discrete Advanced Tools drawer (closed by default) */}
      <OutilsAvancesDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        openRouterConfig={openRouterConfig}
        onSaveOpenRouter={handleSaveOpenRouter}
        priceLog={priceLog}
        favoriteSwaps={favoriteSwaps}
        onImportBackup={handleImportBackup}
        onClearAll={handleClearAll}
      />
    </div>
  );
}
