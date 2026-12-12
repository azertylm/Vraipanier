import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Eraser,
  Info,
  Loader2,
  Search,
  ShieldAlert,
  Sparkles,
} from 'lucide-react';
import {
  analyzeIngredientsText,
  INGREDIENTS_DB,
  IngredientEntry,
  IngredientLevel,
  LABEL_EXAMPLES,
} from '../data/ingredients';
import { formatEuro, OpenRouterConfig, parseNumberFr } from '../utils/storage';

interface EtiquettesTabProps {
  openRouterConfig: OpenRouterConfig;
  onOpenAdvancedTools: () => void;
}

const LEVEL_META: Record<
  IngredientLevel,
  {
    label: string;
    bgVar: string;
    borderVar: string;
    textVar: string;
    Icon: typeof ShieldAlert;
  }
> = {
  eviter: {
    label: 'À éviter si possible',
    bgVar: 'var(--vp-danger-bg)',
    borderVar: 'var(--vp-danger-border)',
    textVar: 'var(--vp-danger-text)',
    Icon: ShieldAlert,
  },
  ultra: {
    label: 'Marqueur d’ultra-transformation',
    bgVar: 'var(--vp-warn-bg)',
    borderVar: 'var(--vp-warn-border)',
    textVar: 'var(--vp-warn-text)',
    Icon: AlertTriangle,
  },
  courant: {
    label: 'Ingrédient courant ou naturel',
    bgVar: 'var(--vp-ok-bg)',
    borderVar: 'var(--vp-ok-border)',
    textVar: 'var(--vp-ok-text)',
    Icon: CheckCircle2,
  },
};

function SugarCubeIcon({ half = false }: { half?: boolean }) {
  return (
    <svg
      width="26"
      height="26"
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      {half ? (
        <>
          <rect
            x="3"
            y="14"
            width="22"
            height="11"
            rx="3"
            fill="var(--vp-surface)"
            stroke="var(--vp-accent)"
            strokeWidth="1.8"
          />
          <line
            x1="8"
            y1="19.5"
            x2="20"
            y2="19.5"
            stroke="var(--vp-border-strong)"
            strokeWidth="1.2"
            strokeDasharray="2 2"
          />
        </>
      ) : (
        <>
          <rect
            x="3"
            y="4"
            width="22"
            height="20"
            rx="4"
            fill="var(--vp-surface)"
            stroke="var(--vp-accent)"
            strokeWidth="1.8"
          />
          <circle cx="9.5" cy="10.5" r="1" fill="var(--vp-text-muted)" opacity="0.45" />
          <circle cx="17.5" cy="12" r="1" fill="var(--vp-text-muted)" opacity="0.45" />
          <circle cx="12.5" cy="17.5" r="1" fill="var(--vp-text-muted)" opacity="0.45" />
          <circle cx="19" cy="18.5" r="0.9" fill="var(--vp-text-muted)" opacity="0.45" />
        </>
      )}
    </svg>
  );
}

export default function EtiquettesTab({
  openRouterConfig,
  onOpenAdvancedTools,
}: EtiquettesTabProps) {
  const [inputText, setInputText] = useState('');
  const [sugarOpen, setSugarOpen] = useState(false);

  // Sugar decoder state
  const [sugarGrams, setSugarGrams] = useState('22');
  const [sugarBasis, setSugarBasis] = useState<'100g' | 'portion'>('100g');
  const [portionGrams, setPortionGrams] = useState('30');
  const [packPrice, setPackPrice] = useState('');
  const [packWeight, setPackWeight] = useState('');

  // Optional OpenRouter AI state
  const [aiLoading, setAiLoading] = useState(false);
  const [aiResult, setAiResult] = useState<string | null>(null);
  const [aiError, setAiError] = useState<string | null>(null);

  const analysis = useMemo(() => analyzeIngredientsText(inputText), [inputText]);

  const sugarCalc = useMemo(() => {
    const g = parseNumberFr(sugarGrams);
    const p = parseNumberFr(portionGrams);
    if (isNaN(g) || g < 0) return null;

    let per100g = g;
    if (sugarBasis === 'portion') {
      if (isNaN(p) || p <= 0) return null;
      per100g = (g / p) * 100;
    }

    if (per100g > 100) return null; // impossible : plus de sucre que de produit

    const cubes = per100g / 5;
    const fullCubes = Math.floor(cubes);
    const hasHalfCube = cubes - fullCubes >= 0.35 && cubes - fullCubes < 0.85;
    const displayFullCubes = cubes - fullCubes >= 0.85 ? fullCubes + 1 : fullCubes;

    const priceNum = parseNumberFr(packPrice);
    const weightNum = parseNumberFr(packWeight);
    let sugarCostPerKg: number | null = null;
    if (!isNaN(priceNum) && priceNum > 0 && !isNaN(weightNum) && weightNum > 0 && per100g > 0) {
      const totalSugarKg = (weightNum * (per100g / 100)) / 1000;
      if (totalSugarKg > 0) {
        sugarCostPerKg = priceNum / totalSugarKg;
      }
    }

    return {
      per100g,
      cubes,
      displayFullCubes: Math.min(displayFullCubes, 20),
      extraCubes: Math.max(0, displayFullCubes - 20),
      hasHalfCube: displayFullCubes < 20 && hasHalfCube,
      sugarCostPerKg,
    };
  }, [sugarGrams, sugarBasis, portionGrams, packPrice, packWeight]);

  async function handleAskAi() {
    const key = openRouterConfig.apiKey.trim();
    if (!key || !inputText.trim()) return;

    setAiLoading(true);
    setAiError(null);
    setAiResult(null);

    try {
      const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
        method: 'POST',
        signal: AbortSignal.timeout(30000),
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${key}`,
          'HTTP-Referer': window.location.origin,
          'X-Title': 'VraiPanier',
        },
        body: JSON.stringify({
          model: openRouterConfig.model || 'mistralai/mistral-small-3.2-24b-instruct',
          messages: [
            {
              role: 'system',
              content:
                'Tu es un conseiller alimentation neutre et bienveillant pour le grand public en France. Réponds en français simple, sans jargon technique, en 4 à 6 phrases claires maximum. Explique simplement les ingrédients rares ou peu connus de la liste, leur rôle et le réflexe utile en rayon. Ne cite aucune marque commerciale.',
            },
            {
              role: 'user',
              content: `Peux-tu m'aider à comprendre simplement cette liste ou cet ingrédient : ${inputText.trim()}`,
            },
          ],
          temperature: 0.3,
          max_tokens: 450,
        }),
      });

      if (!response.ok) {
        if (response.status === 401 || response.status === 403) {
          throw new Error(
            'Clé OpenRouter refusée ou invalide. Vérifiez votre clé dans « Outils avancés ».'
          );
        }
        throw new Error(
          `Le service OpenRouter a renvoyé une erreur (code ${response.status}). Vérifiez le modèle choisi ou réessayez plus tard.`
        );
      }

      const data = await response.json();
      const content = data?.choices?.[0]?.message?.content;
      if (typeof content !== 'string' || !content.trim()) {
        throw new Error('Réponse vide reçue du service OpenRouter.');
      }
      setAiResult(content.trim());
    } catch (err) {
      if (err instanceof DOMException) {
        setAiError(
          'OpenRouter n’a pas répondu à temps. L’analyse locale ci-dessus fonctionne sans réseau.'
        );
      } else if (err instanceof TypeError) {
        setAiError(
          'Impossible de joindre OpenRouter (vous êtes peut-être hors ligne). L’analyse locale ci-dessus fonctionne sans réseau.'
        );
      } else if (err instanceof Error) {
        setAiError(err.message);
      } else {
        setAiError('Une erreur inattendue s’est produite lors de l’appel à OpenRouter.');
      }
    } finally {
      setAiLoading(false);
    }
  }

  function renderIngredientCard(item: IngredientEntry) {
    const meta = LEVEL_META[item.level];
    const StatusIcon = meta.Icon;
    return (
      <article
        key={item.id}
        className="vp-card rounded-2xl p-4 sm:p-5 transition-colors"
      >
        <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
          <div>
            <h3 className="text-lg font-bold leading-snug" style={{ color: 'var(--vp-text)' }}>
              {item.name}
            </h3>
            {item.code && (
              <p className="text-sm font-semibold tabular-nums mt-0.5" style={{ color: 'var(--vp-text-muted)' }}>
                Code européen : {item.code}
              </p>
            )}
          </div>
          <div
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-semibold max-w-full"
            style={{
              backgroundColor: meta.bgVar,
              border: `1px solid ${meta.borderVar}`,
              color: meta.textVar,
            }}
          >
            <StatusIcon className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{meta.label}</span>
          </div>
        </div>

        <div className="space-y-2.5 text-base leading-relaxed">
          <p style={{ color: 'var(--vp-text)' }}>
            <strong className="font-semibold">Ce que c’est : </strong>
            {item.whatItIs}
          </p>
          <p style={{ color: 'var(--vp-text-muted)' }}>
            <strong className="font-semibold" style={{ color: 'var(--vp-text)' }}>
              Pourquoi on l’ajoute :{' '}
            </strong>
            {item.whyAdded}
          </p>
          <div
            className="rounded-xl p-3 text-sm sm:text-base"
            style={{
              backgroundColor: 'var(--vp-surface-soft)',
              color: 'var(--vp-text)',
            }}
          >
            <strong className="font-semibold" style={{ color: 'var(--vp-accent-text)' }}>
              Réflexe en rayon :{' '}
            </strong>
            {item.shelfTip}
          </div>
        </div>
      </article>
    );
  }

  const rule5Status = useMemo(() => {
    if (analysis.totalIngredientsCount === 0) return null;
    if (analysis.counts.eviter > 0) {
      return {
        level: 'eviter' as IngredientLevel,
        title: `Vigilance : ${analysis.totalIngredientsCount} ingrédient${analysis.totalIngredientsCount > 1 ? 's' : ''} dans la liste`,
        detail: `Cette liste contient ${analysis.counts.eviter} élément${analysis.counts.eviter > 1 ? 's' : ''} à éviter si possible${analysis.counts.ultra > 0 ? ` et ${analysis.counts.ultra} marqueur${analysis.counts.ultra > 1 ? 's' : ''} d’ultra-transformation` : ''}.`,
      };
    }
    if (analysis.totalIngredientsCount > 5 || analysis.counts.ultra > 0) {
      return {
        level: 'ultra' as IngredientLevel,
        title: `Règle des 5 ingrédients : ${analysis.totalIngredientsCount} ingrédients`,
        detail:
          analysis.counts.ultra > 0
            ? `Au moins ${analysis.counts.ultra} marqueur${analysis.counts.ultra > 1 ? 's' : ''} d’ultra-transformation présent${analysis.counts.ultra > 1 ? 's' : ''}. Un équivalent plus simple existe souvent.`
            : 'La liste dépasse 5 ingrédients : vérifiez s’il s’agit d’épices et légumes simples ou d’ajouts industriels.',
      };
    }
    return {
      level: 'courant' as IngredientLevel,
      title: `Règle des 5 ingrédients respectée (${analysis.totalIngredientsCount} ingrédient${analysis.totalIngredientsCount > 1 ? 's' : ''})`,
      detail: 'Liste courte et aucun ingrédient problématique repéré dans notre base locale.',
    };
  }, [analysis]);

  return (
    <section aria-labelledby="etiquettes-heading" className="space-y-6">
      <div className="vp-card rounded-2xl p-4 sm:p-6 space-y-4">
        <div>
          <h2 id="etiquettes-heading" className="text-xl sm:text-2xl font-bold">
            Traducteur d’étiquettes
          </h2>
          <p className="text-base mt-1" style={{ color: 'var(--vp-text-muted)' }}>
            Tapez un ingrédient (ex. E250, maltodextrine) ou collez toute une liste d’ingrédients.
            Base locale de {INGREDIENTS_DB.length} repères utilisables sans réseau.
          </p>
        </div>

        <div>
          <label
            htmlFor="ingredients-input"
            className="block text-base font-semibold mb-2"
          >
            Ingrédient ou liste à décoder
          </label>
          <div className="relative">
            <textarea
              id="ingredients-input"
              rows={4}
              value={inputText}
              onChange={(e) => {
                setInputText(e.target.value);
                setAiResult(null);
                setAiError(null);
              }}
              placeholder="Exemple : E250, sirop de glucose-fructose, maltodextrine, acide citrique..."
              className="vp-input w-full rounded-xl p-3.5 resize-y leading-relaxed"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 mt-3">
            <span className="text-sm" style={{ color: 'var(--vp-text-muted)' }}>
              Analyse instantanée au fil de la saisie
            </span>
            {inputText.trim() && (
              <button
                type="button"
                onClick={() => {
                  setInputText('');
                  setAiResult(null);
                  setAiError(null);
                }}
                className="vp-btn-secondary inline-flex items-center gap-2 px-4 rounded-xl text-sm"
              >
                <Eraser className="w-4 h-4" aria-hidden="true" />
                <span>Effacer</span>
              </button>
            )}
          </div>
        </div>

        <div className="pt-2 border-t" style={{ borderColor: 'var(--vp-border)' }}>
          <p className="text-sm font-semibold mb-2.5" style={{ color: 'var(--vp-text-muted)' }}>
            Essayer en un geste avec un exemple :
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {LABEL_EXAMPLES.map((ex) => (
              <button
                key={ex.id}
                type="button"
                onClick={() => {
                  setInputText(ex.text);
                  setAiResult(null);
                  setAiError(null);
                }}
                className="vp-btn-secondary text-left px-4 py-2.5 rounded-xl flex flex-col justify-center"
              >
                <span className="text-base font-semibold leading-tight">{ex.title}</span>
                <span className="text-sm font-normal" style={{ color: 'var(--vp-text-muted)' }}>
                  {ex.subtitle}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Results area */}
      {inputText.trim() && (
        <div className="space-y-4" aria-live="polite">
          {rule5Status && (
            <div
              className="rounded-2xl p-4 sm:p-5 flex items-start gap-3"
              style={{
                backgroundColor: LEVEL_META[rule5Status.level].bgVar,
                border: `1px solid ${LEVEL_META[rule5Status.level].borderVar}`,
                color: LEVEL_META[rule5Status.level].textVar,
              }}
            >
              {React.createElement(LEVEL_META[rule5Status.level].Icon, {
                className: 'w-6 h-6 shrink-0 mt-0.5',
                'aria-hidden': true,
              })}
              <div className="space-y-1">
                <p className="text-lg font-bold leading-snug">{rule5Status.title}</p>
                <p className="text-base leading-relaxed">{rule5Status.detail}</p>
              </div>
            </div>
          )}

          {analysis.matches.length > 0 ? (
            <div className="space-y-3">
              <p className="text-base font-semibold" style={{ color: 'var(--vp-text-muted)' }}>
                {analysis.matches.length} ingrédient{analysis.matches.length > 1 ? 's' : ''} traduit
                {analysis.matches.length > 1 ? 's' : ''} :
                {analysis.counts.eviter > 0 && ` ${analysis.counts.eviter} à éviter`}
                {analysis.counts.ultra > 0 &&
                  ` · ${analysis.counts.ultra} ultra-transformé${analysis.counts.ultra > 1 ? 's' : ''}`}
                {analysis.counts.courant > 0 &&
                  ` · ${analysis.counts.courant} courant${analysis.counts.courant > 1 ? 's' : ''}`}
              </p>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {analysis.matches.map((item) => renderIngredientCard(item))}
              </div>
            </div>
          ) : (
            <div className="vp-card rounded-2xl p-5 flex items-start gap-3">
              <Search
                className="w-5 h-5 shrink-0 mt-1"
                style={{ color: 'var(--vp-accent-text)' }}
                aria-hidden="true"
              />
              <div className="space-y-1">
                <p className="font-semibold text-base">
                  Aucun additif ou marqueur connu détecté dans cette saisie.
                </p>
                <p className="text-base" style={{ color: 'var(--vp-text-muted)' }}>
                  C’est souvent bon signe si la liste ne contient que des aliments simples de cuisine
                  (farine, œufs, lait, légumes, épices). Vérifiez aussi l’orthographe d’un code E
                  (exemple : « E250 »).
                </p>
              </div>
            </div>
          )}

          {/* Optional OpenRouter AI block */}
          {openRouterConfig.apiKey.trim() ? (
            <div className="vp-card-soft rounded-2xl p-4 sm:p-5 space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <p className="font-semibold text-base">
                    Un ingrédient rare reste inconnu ?
                  </p>
                  <p className="text-sm" style={{ color: 'var(--vp-text-muted)' }}>
                    Votre clé personnelle OpenRouter est active (modèle : {openRouterConfig.model}).
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleAskAi}
                  disabled={aiLoading}
                  className="vp-btn-primary px-5 rounded-xl inline-flex items-center justify-center gap-2 shrink-0 disabled:opacity-60"
                >
                  {aiLoading ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" aria-hidden="true" />
                      <span>Analyse en cours…</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-5 h-5" aria-hidden="true" />
                      <span>Demander une analyse détaillée par IA</span>
                    </>
                  )}
                </button>
              </div>

              {aiError && (
                <div
                  className="rounded-xl p-3.5 text-base"
                  style={{
                    backgroundColor: 'var(--vp-danger-bg)',
                    border: '1px solid var(--vp-danger-border)',
                    color: 'var(--vp-danger-text)',
                  }}
                >
                  {aiError}
                </div>
              )}

              {aiResult && (
                <div
                  className="vp-card rounded-xl p-4 text-base leading-relaxed whitespace-pre-line"
                  style={{ color: 'var(--vp-text)' }}
                >
                  <p className="text-sm font-semibold mb-2" style={{ color: 'var(--vp-accent-text)' }}>
                    Réponse via votre clé OpenRouter :
                  </p>
                  {aiResult}
                </div>
              )}
            </div>
          ) : (
            <div className="vp-card-soft rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <p className="text-sm sm:text-base" style={{ color: 'var(--vp-text-muted)' }}>
                Analyse par IA non activée (aucune clé OpenRouter). Tout le reste de VraiPanier
                fonctionne 100 % hors ligne. Pour un ingrédient rare, vous pouvez ajouter votre
                propre clé dans les outils avancés.
              </p>
              <button
                type="button"
                onClick={onOpenAdvancedTools}
                className="vp-btn-secondary px-4 rounded-xl text-sm shrink-0"
              >
                Ouvrir les outils avancés
              </button>
            </div>
          )}
        </div>
      )}

      {/* Collapsible Sugar & Portions Decoder */}
      <div className="vp-card rounded-2xl overflow-hidden">
        <button
          type="button"
          onClick={() => setSugarOpen((prev) => !prev)}
          aria-expanded={sugarOpen}
          className="w-full min-h-[56px] px-4 sm:px-6 py-4 flex items-center justify-between gap-3 text-left transition-colors"
          style={{ color: 'var(--vp-text)' }}
        >
          <div>
            <h3 className="text-lg sm:text-xl font-bold">
              Sucre caché &amp; piège des portions
            </h3>
            <p className="text-sm sm:text-base mt-0.5" style={{ color: 'var(--vp-text-muted)' }}>
              Convertir les grammes en morceaux de sucre et déjouer les fausses portions
            </p>
          </div>
          {sugarOpen ? (
            <ChevronUp className="w-6 h-6 shrink-0" aria-hidden="true" />
          ) : (
            <ChevronDown className="w-6 h-6 shrink-0" aria-hidden="true" />
          )}
        </button>

        {sugarOpen && (
          <div
            className="px-4 sm:px-6 pb-6 pt-4 border-t space-y-5"
            style={{ borderColor: 'var(--vp-border)' }}
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="sugar-grams" className="block text-base font-semibold mb-1.5">
                  Sucres indiqués sur le paquet (en g)
                </label>
                <input
                  id="sugar-grams"
                  type="text"
                  inputMode="decimal"
                  value={sugarGrams}
                  onChange={(e) => setSugarGrams(e.target.value)}
                  placeholder="Ex. 22"
                  className="vp-input w-full rounded-xl px-3.5 tabular-nums"
                />
              </div>

              <div>
                <span className="block text-base font-semibold mb-1.5">
                  Cette valeur est donnée :
                </span>
                <div
                  className="grid grid-cols-2 gap-2 p-1 rounded-xl"
                  style={{ backgroundColor: 'var(--vp-surface-soft)' }}
                >
                  <button
                    type="button"
                    onClick={() => setSugarBasis('100g')}
                    className="min-h-[48px] rounded-lg px-3 text-sm sm:text-base font-semibold transition-colors"
                    style={
                      sugarBasis === '100g'
                        ? { backgroundColor: 'var(--vp-accent)', color: 'var(--vp-on-accent)' }
                        : { color: 'var(--vp-text)' }
                    }
                  >
                    Pour 100 g
                  </button>
                  <button
                    type="button"
                    onClick={() => setSugarBasis('portion')}
                    className="min-h-[48px] rounded-lg px-3 text-sm sm:text-base font-semibold transition-colors"
                    style={
                      sugarBasis === 'portion'
                        ? { backgroundColor: 'var(--vp-accent)', color: 'var(--vp-on-accent)' }
                        : { color: 'var(--vp-text)' }
                    }
                  >
                    Par portion
                  </button>
                </div>
              </div>
            </div>

            {sugarBasis === 'portion' && (
              <div>
                <label htmlFor="portion-grams" className="block text-base font-semibold mb-1.5">
                  Poids de la portion indiquée (en g)
                </label>
                <input
                  id="portion-grams"
                  type="text"
                  inputMode="decimal"
                  value={portionGrams}
                  onChange={(e) => setPortionGrams(e.target.value)}
                  placeholder="Ex. 30"
                  className="vp-input w-full sm:max-w-xs rounded-xl px-3.5 tabular-nums"
                />
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="sugar-pack-price" className="block text-sm font-semibold mb-1.5" style={{ color: 'var(--vp-text-muted)' }}>
                  Optionnel : prix du paquet (€)
                </label>
                <input
                  id="sugar-pack-price"
                  type="text"
                  inputMode="decimal"
                  value={packPrice}
                  onChange={(e) => setPackPrice(e.target.value)}
                  placeholder="Ex. 3,40"
                  className="vp-input w-full rounded-xl px-3.5 tabular-nums"
                />
              </div>
              <div>
                <label htmlFor="sugar-pack-weight" className="block text-sm font-semibold mb-1.5" style={{ color: 'var(--vp-text-muted)' }}>
                  Optionnel : poids total du paquet (en g)
                </label>
                <input
                  id="sugar-pack-weight"
                  type="text"
                  inputMode="decimal"
                  value={packWeight}
                  onChange={(e) => setPackWeight(e.target.value)}
                  placeholder="Ex. 400"
                  className="vp-input w-full rounded-xl px-3.5 tabular-nums"
                />
              </div>
            </div>

            {!sugarCalc && sugarGrams.trim() !== '' && (
              <p role="alert" className="text-base font-semibold" style={{ color: 'var(--vp-danger-text)' }}>
                Vérifiez les chiffres saisis : un produit ne peut pas contenir plus de 100 g de sucre
                pour 100 g.
              </p>
            )}

            {sugarCalc && (
              <div
                className="rounded-2xl p-4 sm:p-5 space-y-3"
                style={{
                  backgroundColor: 'var(--vp-surface-soft)',
                  border: '1px solid var(--vp-border)',
                }}
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="text-lg sm:text-xl font-bold tabular-nums">
                    Soit {sugarCalc.per100g.toFixed(1).replace('.', ',')} g de sucre pour 100 g
                  </p>
                  <p
                    className="text-base sm:text-lg font-bold tabular-nums"
                    style={{ color: 'var(--vp-accent-text)' }}
                  >
                    ≈ {sugarCalc.cubes.toFixed(1).replace('.', ',')} morceaux de sucre (de 5 g)
                  </p>
                </div>

                {sugarCalc.cubes > 0 && (
                  <div
                    className="flex flex-wrap items-center gap-1.5 pt-1"
                    aria-label={`${sugarCalc.cubes.toFixed(1)} morceaux de sucre`}
                  >
                    {Array.from({ length: sugarCalc.displayFullCubes }).map((_, idx) => (
                      <SugarCubeIcon key={idx} />
                    ))}
                    {sugarCalc.hasHalfCube && <SugarCubeIcon half />}
                    {sugarCalc.extraCubes > 0 && (
                      <span className="text-sm font-semibold pl-1 tabular-nums">
                        +{sugarCalc.extraCubes} autres
                      </span>
                    )}
                  </div>
                )}

                {sugarCalc.sugarCostPerKg !== null && (
                  <p className="text-base pt-1 tabular-nums" style={{ color: 'var(--vp-text)' }}>
                    <strong>Coût caché : </strong>
                    vous payez le sucre contenu dans ce produit environ{' '}
                    <strong>{formatEuro(sugarCalc.sugarCostPerKg)} € le kilo</strong> (contre moins
                    de 2 € pour un kilo de sucre en magasin).
                  </p>
                )}
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
              <div
                className="rounded-xl p-4 space-y-1.5"
                style={{
                  backgroundColor: 'var(--vp-surface)',
                  border: '1px solid var(--vp-border)',
                }}
              >
                <div className="flex items-center gap-2 font-semibold text-base">
                  <Info className="w-5 h-5 shrink-0" style={{ color: 'var(--vp-accent-text)' }} aria-hidden="true" />
                  <span>Attention au fructose caché</span>
                </div>
                <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--vp-text-muted)' }}>
                  Dans un fruit entier, les fibres freinent le sucre. Dans les sodas, jus industriels
                  et biscuits au sirop de glucose-fructose, le fructose arrive d’un seul coup au foie
                  sans couper la faim.
                </p>
              </div>

              <div
                className="rounded-xl p-4 space-y-1.5"
                style={{
                  backgroundColor: 'var(--vp-surface)',
                  border: '1px solid var(--vp-border)',
                }}
              >
                <div className="flex items-center gap-2 font-semibold text-base">
                  <Info className="w-5 h-5 shrink-0" style={{ color: 'var(--vp-accent-text)' }} aria-hidden="true" />
                  <span>Bien lire le Nutri-Score</span>
                </div>
                <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--vp-text-muted)' }}>
                  Il sert surtout à comparer deux produits semblables (deux plats préparés ou deux
                  céréales). Un vrai fromage ou des sardines à l’huile d’olive peuvent avoir un D
                  parce qu’ils sont gras ou salés, tout en restant d’excellents aliments bruts en
                  petite portion.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
