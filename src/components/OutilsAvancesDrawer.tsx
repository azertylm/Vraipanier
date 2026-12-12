import React, { useEffect, useRef, useState } from 'react';
import {
  Download,
  Eye,
  EyeOff,
  KeyRound,
  Lock,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import {
  DEFAULT_OPENROUTER_MODEL,
  OpenRouterConfig,
  PriceLogEntry,
  VraiPanierBackup,
} from '../utils/storage';

interface OutilsAvancesDrawerProps {
  open: boolean;
  onClose: () => void;
  openRouterConfig: OpenRouterConfig;
  onSaveOpenRouter: (config: OpenRouterConfig) => void;
  priceLog: PriceLogEntry[];
  favoriteSwaps: string[];
  onImportBackup: (data: { priceLog: PriceLogEntry[]; favoriteSwaps: string[] }) => void;
  onClearAll: () => void;
}

const SUGGESTED_MODELS = [
  { id: 'mistralai/mistral-small-3.1-24b-instruct', label: 'Mistral Small 3.1 (recommandé)' },
  { id: 'mistralai/mistral-nemo', label: 'Mistral Nemo' },
];

export default function OutilsAvancesDrawer({
  open,
  onClose,
  openRouterConfig,
  onSaveOpenRouter,
  priceLog,
  favoriteSwaps,
  onImportBackup,
  onClearAll,
}: OutilsAvancesDrawerProps) {
  const [apiKey, setApiKey] = useState(openRouterConfig.apiKey);
  const [model, setModel] = useState(openRouterConfig.model || DEFAULT_OPENROUTER_MODEL);
  const [showKey, setShowKey] = useState(false);
  const [confirmClear, setConfirmClear] = useState(false);
  const [importMessage, setImportMessage] = useState<{ type: 'ok' | 'error'; text: string } | null>(
    null
  );
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    setApiKey(openRouterConfig.apiKey);
    setModel(openRouterConfig.model || DEFAULT_OPENROUTER_MODEL);
  }, [openRouterConfig, open]);

  useEffect(() => {
    if (!open) {
      setConfirmClear(false);
      setImportMessage(null);
      return;
    }
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  function handleSaveKey(e: React.FormEvent) {
    e.preventDefault();
    onSaveOpenRouter({
      apiKey: apiKey.trim(),
      model: model.trim() || DEFAULT_OPENROUTER_MODEL,
    });
  }

  function handleRemoveKey() {
    setApiKey('');
    onSaveOpenRouter({
      apiKey: '',
      model: model.trim() || DEFAULT_OPENROUTER_MODEL,
    });
  }

  function handleExportJson() {
    const payload: VraiPanierBackup = {
      version: 1,
      exportedAt: new Date().toISOString(),
      priceLog,
      favoriteSwaps,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const dateStamp = new Date().toISOString().slice(0, 10);
    a.href = url;
    a.download = `vraipanier-sauvegarde-${dateStamp}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (!parsed || typeof parsed !== 'object') {
          throw new Error('Format invalide');
        }
        const importedLog: PriceLogEntry[] = Array.isArray(parsed.priceLog)
          ? parsed.priceLog.filter(
              (item: unknown): item is PriceLogEntry =>
                typeof item === 'object' &&
                item !== null &&
                typeof (item as PriceLogEntry).productName === 'string' &&
                typeof (item as PriceLogEntry).price === 'number' &&
                typeof (item as PriceLogEntry).unitPrice === 'number'
            )
          : [];
        const importedFavs: string[] = Array.isArray(parsed.favoriteSwaps)
          ? parsed.favoriteSwaps.filter((id: unknown): id is string => typeof id === 'string')
          : [];

        onImportBackup({ priceLog: importedLog, favoriteSwaps: importedFavs });
        setImportMessage({
          type: 'ok',
          text: `Sauvegarde importée : ${importedLog.length} relevé(s) de prix et ${importedFavs.length} favori(s).`,
        });
      } catch {
        setImportMessage({
          type: 'error',
          text: 'Ce fichier ne semble pas être une sauvegarde VraiPanier valide (JSON).',
        });
      } finally {
        if (fileInputRef.current) fileInputRef.current.value = '';
      }
    };
    reader.readAsText(file);
  }

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="advanced-drawer-title"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer panel */}
      <div
        className="relative z-10 w-full max-w-lg h-full overflow-y-auto flex flex-col"
        style={{
          backgroundColor: 'var(--vp-bg)',
          color: 'var(--vp-text)',
          boxShadow: 'var(--vp-shadow-md)',
        }}
      >
        {/* Header */}
        <div
          className="sticky top-0 z-10 px-5 py-4 border-b flex items-center justify-between gap-3"
          style={{
            backgroundColor: 'var(--vp-surface)',
            borderColor: 'var(--vp-border)',
          }}
        >
          <h2 id="advanced-drawer-title" className="text-xl font-bold">
            Outils avancés
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer les outils avancés"
            className="vp-btn-secondary px-3.5 rounded-xl inline-flex items-center gap-1.5 text-sm"
          >
            <X className="w-5 h-5" aria-hidden="true" />
            <span>Fermer</span>
          </button>
        </div>

        {/* Body */}
        <div className="p-5 space-y-6 flex-1">
          {/* Section 1: Optional OpenRouter AI */}
          <form onSubmit={handleSaveKey} className="vp-card rounded-2xl p-4 sm:p-5 space-y-4">
            <div className="flex items-start gap-3">
              <KeyRound
                className="w-5 h-5 shrink-0 mt-1"
                style={{ color: 'var(--vp-accent-text)' }}
                aria-hidden="true"
              />
              <div>
                <h3 className="text-lg font-bold">
                  Analyse libre par IA (facultative)
                </h3>
                <p className="text-sm sm:text-base mt-1 leading-relaxed" style={{ color: 'var(--vp-text-muted)' }}>
                  Tout le reste de VraiPanier fonctionne déjà à 100 % gratuitement et sans réseau.
                  Si vous possédez une clé personnelle OpenRouter, vous pouvez la coller ici pour
                  interroger une IA sur un ingrédient rare dans l’onglet Étiquettes.
                </p>
              </div>
            </div>

            <div>
              <label htmlFor="openrouter-key" className="block text-sm font-semibold mb-1.5">
                Votre clé personnelle OpenRouter
              </label>
              <div className="flex gap-2">
                <input
                  id="openrouter-key"
                  type={showKey ? 'text' : 'password'}
                  value={apiKey}
                  onChange={(e) => setApiKey(e.target.value)}
                  placeholder="sk-or-v1-..."
                  autoComplete="off"
                  className="vp-input w-full min-w-0 rounded-xl px-3.5"
                />
                <button
                  type="button"
                  onClick={() => setShowKey((prev) => !prev)}
                  aria-label={showKey ? 'Masquer la clé' : 'Afficher la clé'}
                  className="vp-btn-secondary min-w-[48px] px-3 rounded-xl inline-flex items-center justify-center shrink-0"
                >
                  {showKey ? (
                    <EyeOff className="w-5 h-5" aria-hidden="true" />
                  ) : (
                    <Eye className="w-5 h-5" aria-hidden="true" />
                  )}
                </button>
              </div>
              <p className="text-xs sm:text-sm mt-1.5" style={{ color: 'var(--vp-text-muted)' }}>
                Conservée uniquement dans ce navigateur (jamais exportée dans les sauvegardes JSON).
              </p>
            </div>

            <div>
              <label htmlFor="openrouter-model" className="block text-sm font-semibold mb-1.5">
                Modèle OpenRouter
              </label>
              <input
                id="openrouter-model"
                type="text"
                value={model}
                onChange={(e) => setModel(e.target.value)}
                className="vp-input w-full rounded-xl px-3.5 text-sm"
              />
              <div className="flex flex-wrap gap-2 mt-2">
                {SUGGESTED_MODELS.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setModel(m.id)}
                    className="min-h-[40px] px-3 rounded-lg text-xs sm:text-sm font-semibold transition-colors"
                    style={{
                      backgroundColor:
                        model === m.id ? 'var(--vp-accent-soft)' : 'var(--vp-surface-soft)',
                      border: `1px solid ${model === m.id ? 'var(--vp-accent)' : 'var(--vp-border)'}`,
                      color: model === m.id ? 'var(--vp-accent-text)' : 'var(--vp-text)',
                    }}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-2.5 pt-1">
              <button type="submit" className="vp-btn-primary px-5 rounded-xl text-sm sm:text-base">
                Enregistrer ce réglage
              </button>
              {openRouterConfig.apiKey && (
                <button
                  type="button"
                  onClick={handleRemoveKey}
                  className="vp-btn-secondary px-4 rounded-xl text-sm sm:text-base"
                >
                  Retirer ma clé
                </button>
              )}
            </div>
          </form>

          {/* Section 2: Backup & Privacy */}
          <div className="vp-card rounded-2xl p-4 sm:p-5 space-y-4">
            <div className="flex items-start gap-3">
              <Lock
                className="w-5 h-5 shrink-0 mt-1"
                style={{ color: 'var(--vp-accent-text)' }}
                aria-hidden="true"
              />
              <div>
                <h3 className="text-lg font-bold">Sauvegarde et confidentialité</h3>
                <p className="text-sm sm:text-base mt-1" style={{ color: 'var(--vp-text-muted)' }}>
                  Aucune donnée ne quitte votre appareil. Aucun cookie, aucun suivi.
                </p>
              </div>
            </div>

            <div className="space-y-2.5">
              <button
                type="button"
                onClick={handleExportJson}
                className="vp-btn-secondary w-full rounded-xl px-4 inline-flex items-center justify-center gap-2 text-base"
              >
                <Download className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>Exporter mes données (JSON)</span>
              </button>

              <input
                ref={fileInputRef}
                type="file"
                accept="application/json,.json"
                onChange={handleFileChange}
                className="hidden"
                aria-label="Choisir un fichier de sauvegarde JSON"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="vp-btn-secondary w-full rounded-xl px-4 inline-flex items-center justify-center gap-2 text-base"
              >
                <Upload className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>Importer une sauvegarde (JSON)</span>
              </button>
            </div>

            {importMessage && (
              <div
                className="rounded-xl p-3 text-sm sm:text-base font-medium"
                style={
                  importMessage.type === 'ok'
                    ? {
                        backgroundColor: 'var(--vp-ok-bg)',
                        border: '1px solid var(--vp-ok-border)',
                        color: 'var(--vp-ok-text)',
                      }
                    : {
                        backgroundColor: 'var(--vp-danger-bg)',
                        border: '1px solid var(--vp-danger-border)',
                        color: 'var(--vp-danger-text)',
                      }
                }
              >
                {importMessage.text}
              </div>
            )}

            <div className="pt-3 border-t space-y-3" style={{ borderColor: 'var(--vp-border)' }}>
              {!confirmClear ? (
                <button
                  type="button"
                  onClick={() => setConfirmClear(true)}
                  className="w-full min-h-[48px] px-4 rounded-xl inline-flex items-center justify-center gap-2 text-base font-semibold transition-colors"
                  style={{
                    backgroundColor: 'var(--vp-danger-bg)',
                    border: '1.5px solid var(--vp-danger-border)',
                    color: 'var(--vp-danger-text)',
                  }}
                >
                  <Trash2 className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>Tout effacer sur cet appareil</span>
                </button>
              ) : (
                <div
                  className="rounded-xl p-4 space-y-3"
                  style={{
                    backgroundColor: 'var(--vp-danger-bg)',
                    border: '1.5px solid var(--vp-danger-border)',
                  }}
                >
                  <p className="text-sm sm:text-base font-semibold" style={{ color: 'var(--vp-danger-text)' }}>
                    Confirmez-vous la suppression de votre carnet de prix, de vos favoris et de
                    votre éventuelle clé sur cet appareil ?
                  </p>
                  <div className="flex flex-wrap gap-2.5">
                    <button
                      type="button"
                      onClick={() => {
                        onClearAll();
                        setConfirmClear(false);
                      }}
                      className="min-h-[48px] px-4 rounded-xl font-semibold text-white text-sm sm:text-base"
                      style={{ backgroundColor: 'var(--vp-danger-solid)' }}
                    >
                      Oui, tout effacer
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmClear(false)}
                      className="vp-btn-secondary px-4 rounded-xl text-sm sm:text-base"
                    >
                      Annuler
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
