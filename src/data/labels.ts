export type LabelCategory = 'officiel' | 'exigeant' | 'marketing';

export interface FoodLabelItem {
  id: string;
  name: string;
  shortCode: string;
  category: LabelCategory;
  trustLabel: string;
  badgeColor: string;
  badgeTextColor: string;
  guarantees: string;
  limits: string;
  shelfAdvice: string;
}

export interface FuzzyOriginItem {
  id: string;
  phrase: string;
  reality: string;
  tip: string;
}

export const FOOD_LABELS: FoodLabelItem[] = [
  // === GARANTIES OFFICIELLES (7) ===
  {
    id: 'ab-eurofeuille',
    name: 'AB et Eurofeuille (Agriculture Biologique)',
    shortCode: 'AB / BIO',
    category: 'officiel',
    trustLabel: 'Garantie officielle contrôlée',
    badgeColor: '#2E7D32',
    badgeTextColor: '#FFFFFF',
    guarantees:
      'Interdiction des pesticides chimiques de synthèse et des OGM, accès au plein air pour les animaux et liste très réduite d’additifs autorisés (sans colorants ni arômes artificiels).',
    limits:
      'Un produit bio peut venir de très loin, être cultivé sous serre industrielle hors saison, ou rester trop sucré et ultra-transformé (biscuits, sodas bio).',
    shelfAdvice:
      'C’est un très bon premier repère pour les produits bruts, encore meilleur lorsqu’il est associé à une origine France et aux fruits et légumes de saison.',
  },
  {
    id: 'label-rouge',
    name: 'Label Rouge',
    shortCode: 'LABEL ROUGE',
    category: 'officiel',
    trustLabel: 'Garantie officielle de qualité',
    badgeColor: '#B91C1C',
    badgeTextColor: '#FFFFFF',
    guarantees:
      'Qualité gustative supérieure vérifiée par des tests à l’aveugle réguliers et conditions d’élevage meilleures que le standard (ex. volailles élevées plus longtemps en plein air).',
    limits:
      'Ne garantit pas une alimentation bio (l’alimentation des animaux peut contenir des céréales conventionnelles) ni l’absence totale d’additifs sur les produits transformés.',
    shelfAdvice:
      'Très pertinent pour les œufs, volailles, viandes, saumon et certaines farines ; lisez tout de même les ingrédients pour les charcuteries.',
  },
  {
    id: 'aop-aoc',
    name: 'AOP / AOC (Appellation d’Origine Protégée)',
    shortCode: 'AOP',
    category: 'officiel',
    trustLabel: 'Garantie officielle d’origine',
    badgeColor: '#9A3412',
    badgeTextColor: '#FFFFFF',
    guarantees:
      'Toutes les étapes (production, transformation et élaboration) ont lieu dans une zone géographique précise selon un savoir-faire traditionnel strictement contrôlé.',
    limits:
      'Ne garantit pas le mode biologique, même si le cahier des charges favorise souvent le pâturage et les méthodes traditionnelles (fromages au lait cru, huiles, beurres).',
    shelfAdvice:
      'Un repère fiable pour les fromages (Comté, Roquefort, Camembert de Normandie), beurres, lentilles et huiles d’olive authentiques.',
  },
  {
    id: 'igp',
    name: 'IGP (Indication Géographique Protégée)',
    shortCode: 'IGP',
    category: 'officiel',
    trustLabel: 'Garantie officielle liée au terroir',
    badgeColor: '#1D4ED8',
    badgeTextColor: '#FFFFFF',
    guarantees:
      'Au moins une étape clé (production, transformation ou élaboration) est réalisée dans le territoire indiqué et respecte un cahier des charges officiel.',
    limits:
      'Moins strict que l’AOP : la matière première peut parfois provenir d’une autre région ou d’un autre pays tant que la transformation respecte le cahier des charges local.',
    shelfAdvice:
      'Bon repère pour les miels, jambons secs, pommes ou riz de Camargue ; vérifiez quand même la provenance exacte des ingrédients.',
  },
  {
    id: 'stg',
    name: 'STG (Spécialité Traditionnelle Garantie)',
    shortCode: 'STG',
    category: 'officiel',
    trustLabel: 'Garantie officielle de recette',
    badgeColor: '#1E40AF',
    badgeTextColor: '#FFFFFF',
    guarantees:
      'Protège une recette ou un mode de fabrication traditionnel précis (comme la mozzarella traditionnelle ou les moules de bouchot).',
    limits:
      'Ne garantit aucune origine géographique : le produit peut être fabriqué n’importe où en Europe tant que la recette est suivie.',
    shelfAdvice:
      'Utile pour reconnaître une vraie recette traditionnelle, mais complétez en vérifiant le pays d’origine.',
  },
  {
    id: 'bleu-blanc-coeur',
    name: 'Bleu-Blanc-Cœur',
    shortCode: 'BBC',
    category: 'officiel',
    trustLabel: 'Démarche reconnue par l’État',
    badgeColor: '#0369A1',
    badgeTextColor: '#FFFFFF',
    guarantees:
      'Les animaux reçoivent une alimentation diversifiée enrichie en graines de lin, herbe ou luzerne, ce qui améliore naturellement la teneur en bons oméga-3 dans les œufs, le lait ou la viande.',
    limits:
      'N’impose pas à lui seul le bio ni le plein air intégral : vérifiez le code sur les œufs (0 ou 1) ou le mode d’élevage indiqué.',
    shelfAdvice:
      'Très intéressant pour les œufs (code 0 ou 1 + Bleu-Blanc-Cœur), le beurre et les produits laitiers.',
  },
  {
    id: 'hve',
    name: 'HVE (Haute Valeur Environnementale)',
    shortCode: 'HVE',
    category: 'officiel',
    trustLabel: 'Officiel mais à nuancer',
    badgeColor: '#4D7C0F',
    badgeTextColor: '#FFFFFF',
    guarantees:
      'Certification publique française mesurant certains efforts agricoles sur la biodiversité, l’irrigation et la gestion des engrais (niveau 3 affiché sur les produits).',
    limits:
      'Contrairement au bio, la HVE n’interdit pas les pesticides chimiques de synthèse et ses critères ont été critiqués par des associations environnementales comme trop souples.',
    shelfAdvice:
      'Ne confondez pas HVE et Bio : c’est une démarche conventionnelle intermédiaire, à ne pas payer au prix du bio.',
  },

  // === CAHIERS DES CHARGES TRÈS EXIGEANTS (6) ===
  {
    id: 'bio-coherence',
    name: 'Bio Cohérence',
    shortCode: 'BIO COH.',
    category: 'exigeant',
    trustLabel: 'Très exigeant et indépendant',
    badgeColor: '#1B5E20',
    badgeTextColor: '#FFFFFF',
    guarantees:
      'Va plus loin que le bio européen : fermes 100 % bio, zéro trace d’OGM, alimentation majoritairement issue de la ferme, ingrédients français privilégiés et pas de serres chauffées hors saison.',
    limits:
      'Principalement présent dans les magasins bio spécialisés et chez les producteurs directs.',
    shelfAdvice:
      'Un des repères les plus solides en France pour un bio paysan, local et exigeant.',
  },
  {
    id: 'nature-progres',
    name: 'Nature & Progrès',
    shortCode: 'N & P',
    category: 'exigeant',
    trustLabel: 'Très exigeant (agroécologie)',
    badgeColor: '#166534',
    badgeTextColor: '#FFFFFF',
    guarantees:
      'Charte très stricte évaluée de façon participative : fermes à taille humaine, refus total de l’huile de palme et des additifs superflus, respect strict du bien-être animal et du vivant.',
    limits:
      'Distribution encore limitée aux marchés de producteurs, AMAP et magasins spécialisés.',
    shelfAdvice:
      'Si vous le croisez sur un miel, un pain, un fromage ou un cosmétique, c’est une référence de confiance.',
  },
  {
    id: 'demeter',
    name: 'Demeter (Agriculture Biodynamique)',
    shortCode: 'DEMETER',
    category: 'exigeant',
    trustLabel: 'Très exigeant (au-delà du bio)',
    badgeColor: '#C2410C',
    badgeTextColor: '#FFFFFF',
    guarantees:
      'Exige la certification bio de base plus des règles encore plus strictes sur la santé des sols, le bien-être animal (vaches gardant leurs cornes) et très peu de transformation industrielle.',
    limits:
      'Produits souvent un peu plus chers et basés sur une philosophie agricole particulière qui peut ne pas parler à tout le monde.',
    shelfAdvice:
      'Très bonne garantie sur la qualité des sols et le faible nombre d’additifs autorisés.',
  },
  {
    id: 'bio-equitable-france',
    name: 'Bio Équitable en France',
    shortCode: 'BIO ÉQUI.',
    category: 'exigeant',
    trustLabel: 'Très exigeant (bio + juste prix)',
    badgeColor: '#15803D',
    badgeTextColor: '#FFFFFF',
    guarantees:
      'Associe l’agriculture biologique française à un prix rémunérateur garanti pour les groupements de paysans en France, avec engagement sur plusieurs années.',
    limits:
      'Couvre surtout les grandes filières françaises (farine, pain, lait, lentilles, pommes, jus).',
    shelfAdvice:
      'Excellent choix pour soutenir à la fois une agriculture propre et le revenu juste des agriculteurs locaux.',
  },
  {
    id: 'fairtrade',
    name: 'Fairtrade / Max Havelaar',
    shortCode: 'ÉQUITABLE',
    category: 'exigeant',
    trustLabel: 'Exigeant (commerce équitable)',
    badgeColor: '#0F766E',
    badgeTextColor: '#FFFFFF',
    guarantees:
      'Garantit un prix minimum aux petits producteurs du Sud (café, cacao, bananes, thé, sucre de canne) ainsi qu’une prime dédiée aux projets collectifs locaux.',
    limits:
      'Ne signifie pas automatiquement « bio » (sauf s’il est accompagné du logo AB/Eurofeuille) et certains produits utilisent un système de « bilan de masse » pour le cacao.',
    shelfAdvice:
      'Pour le café, le chocolat et les bananes, cherchez le duo gagnant : Fairtrade + Bio.',
  },
  {
    id: 'peche-artisanale',
    name: 'Pêche durable / Pavillon France & Ligne',
    shortCode: 'LIGNE',
    category: 'exigeant',
    trustLabel: 'Repère utile à compléter',
    badgeColor: '#0E7490',
    badgeTextColor: '#FFFFFF',
    guarantees:
      'La mention « pêché à la ligne » ou « petite pêche côtière » garantit une pêche sélective qui préserve les fonds marins et apporte un poisson d’une grande fraîcheur.',
    limits:
      'Le logo bleu MSC seul autorise parfois de grands chalutiers industriels : il est utile comme minimum mais reste perfectible.',
    shelfAdvice:
      'Privilégiez les petits poissons gras (sardines, maquereaux, harengs) pêchés en Atlantique Nord-Est ou à la ligne.',
  },

  // === ARGUMENTS MARKETING & MÉDAILLES COMMERCIALES (8) ===
  {
    id: 'elu-produit-annee',
    name: '« Élu produit de l’année »',
    shortCode: 'LOGO PUB',
    category: 'marketing',
    trustLabel: 'Marketing à vérifier',
    badgeColor: '#64748B',
    badgeTextColor: '#FFFFFF',
    guarantees:
      'Ce logo récompense une nouveauté commerciale évaluée par un panel de consommateurs parmi les produits qui ont payé leur inscription au concours.',
    limits:
      'Aucun contrôle nutritionnel, aucune garantie sur la qualité des ingrédients, ni sur l’absence d’additifs ou de sucres cachés.',
    shelfAdvice:
      'Ne vous fiez jamais à cette pastille rouge : retournez toujours le paquet pour lire la liste des ingrédients.',
  },
  {
    id: 'saveur-annee',
    name: '« Saveur de l’année »',
    shortCode: 'TEST GOÛT',
    category: 'marketing',
    trustLabel: 'Marketing à vérifier',
    badgeColor: '#64748B',
    badgeTextColor: '#FFFFFF',
    guarantees:
      'Indique que le produit a été goûté et bien noté par un jury de consommateurs parmi les fabricants volontaires ayant payé le test.',
    limits:
      'Un produit très sucré, très salé ou rempli d’exhausteurs de goût plaît souvent au test gustatif sans être bon pour la santé.',
    shelfAdvice:
      'Considérez-le comme un argument publicitaire, jamais comme un gage de qualité nutritionnelle.',
  },
  {
    id: 'recette-traditionnelle',
    name: '« Recette traditionnelle / À l’ancienne / Maison »',
    shortCode: 'MENTION LIBRE',
    category: 'marketing',
    trustLabel: 'Marketing à vérifier',
    badgeColor: '#78716C',
    badgeTextColor: '#FFFFFF',
    guarantees:
      'Sur les produits emballés industriels, ces mots évoquent la cuisine de grand-mère mais ne correspondent à aucun cahier des charges strict (hors rares exceptions comme le pain « de tradition française » en boulangerie).',
    limits:
      'De nombreux plats « à l’ancienne » ou « façon grand-mère » contiennent amidons modifiés, dextrose, arômes et conservateurs.',
    shelfAdvice:
      'Ignorez les dessins rustiques sur la face avant : seule la liste des ingrédients dit la vérité.',
  },
  {
    id: 'fermier-artisanal',
    name: '« Fermier » ou « Artisanal »',
    shortCode: 'À VÉRIFIER',
    category: 'marketing',
    trustLabel: 'Encadré seulement parfois',
    badgeColor: '#854D0E',
    badgeTextColor: '#FFFFFF',
    guarantees:
      'Le mot « fermier » est strictement protégé pour les fromages (fabriqués à la ferme avec le lait du troupeau) et certaines volailles. « Artisan » est protégé pour le statut juridique du professionnel.',
    limits:
      'En revanche, « recette artisanale », « goût fermier » ou « esprit ferme » sur un produit d’usine ne garantissent rien.',
    shelfAdvice:
      'Distinguez le vrai « fromage fermier » ou « boulanger-artisan » des formules floues comme « façon artisanale ».',
  },
  {
    id: '100-vegetal',
    name: '« 100 % végétal » / « Source de protéines végétales »',
    shortCode: 'VÉGÉTAL ?',
    category: 'marketing',
    trustLabel: 'Marketing à vérifier',
    badgeColor: '#6D28D9',
    badgeTextColor: '#FFFFFF',
    guarantees:
      'Garantit l’absence de viande ou de produits animaux dans la recette.',
    limits:
      'Végétal ne veut pas dire sain : beaucoup de galettes, simili-carnés ou desserts végétaux sont ultra-transformés (isolats de protéines, gommes, arômes, huiles raffinées et trop de sel).',
    shelfAdvice:
      'Préférez les vrais végétaux bruts (lentilles, pois chiches, haricots, légumes, tofu nature) aux imitations industrielles à 15 ingrédients.',
  },
  {
    id: 'sans-sucre-ajoute',
    name: '« Sans sucre ajouté »',
    shortCode: 'SUCRES ?',
    category: 'marketing',
    trustLabel: 'Marketing à vérifier',
    badgeColor: '#B45309',
    badgeTextColor: '#FFFFFF',
    guarantees:
      'Signifie qu’aucun sucre blanc ou sirop sucrant n’a été rajouté en plus des ingrédients de base.',
    limits:
      'Le produit peut tout de même contenir beaucoup de sucres concentrés (jus de pomme ou de raisin concentré, purée de dattes) ou des édulcorants artificiels.',
    shelfAdvice:
      'Vérifiez toujours les grammes « dont sucres » pour 100 g au dos du paquet, et méfiez-vous des édulcorants.',
  },
  {
    id: 'riche-en-vitamine',
    name: '« Riche en vitamine C / Fer / Calcium »',
    shortCode: 'ALIBI',
    category: 'marketing',
    trustLabel: 'Marketing à vérifier',
    badgeColor: '#B45309',
    badgeTextColor: '#FFFFFF',
    guarantees:
      'Le produit contient au moins un seuil légal de cette vitamine ou de ce minéral, très souvent ajouté en poudre synthétique.',
    limits:
      'Astuce classique pour faire oublier qu’une poudre chocolatée, des céréales ou un jus contiennent 50 à 75 % de sucre.',
    shelfAdvice:
      'Une pomme, un kiwi ou une poignée de persil apportent des vitamines naturelles sans la montagne de sucre.',
  },
  {
    id: 'naturel-sans-conservateur',
    name: '« Naturel » / « Sans conservateur »',
    shortCode: 'INCOMPLET',
    category: 'marketing',
    trustLabel: 'Marketing à vérifier',
    badgeColor: '#64748B',
    badgeTextColor: '#FFFFFF',
    guarantees:
      '« Sans conservateur » interdit les additifs conservateurs officiels (comme E202 ou E250), ce qui est positif mais partiel.',
    limits:
      'Un produit « sans conservateur » peut quand même contenir colorants, émulsifiants, amidons modifiés, beaucoup de sel ou du sucre ajouté.',
    shelfAdvice:
      'Vérifiez l’ensemble de la liste : un vrai produit simple n’a pas besoin de promettre ce qu’il ne contient pas.',
  },
];

export const FUZZY_ORIGINS: FuzzyOriginItem[] = [
  {
    id: 'miel-ue-hors-ue',
    phrase: '« Mélange de miels originaires et non originaires de l’UE »',
    reality:
      'Miel assemblé à partir de plusieurs pays (souvent hors Europe, parfois chauffé ou coupé avec des sirops dans les cas de fraude). Impossible de savoir d’où vient exactement la majorité du pot.',
    tip: 'Exigez un seul pays clairement nommé (ex. « Miel récolté en France ») et idéalement le nom de l’apiculteur ou de la région.',
  },
  {
    id: 'transforme-en-france',
    phrase: '« Transformé en France » / « Cuisiné en France »',
    reality:
      'La recette a été assemblée ou cuite en France, mais la viande, les tomates, les légumes ou les céréales peuvent venir d’un tout autre continent.',
    tip: 'Cherchez l’origine explicite de l’ingrédient principal (ex. « Tomates cultivées en France », « Porc français »).',
  },
  {
    id: 'conditionne-en-france',
    phrase: '« Conditionné en France » / « Emballé en France »',
    reality:
      'Seule la mise en sachet, en pot ou en bocal a été faite en France. Le contenu (épices, fruits secs, légumes secs, riz, miel) vient presque toujours de l’étranger.',
    tip: 'Ne confondez jamais le lieu d’emballage (ou un petit drapeau sur la boîte) avec le lieu de culture.',
  },
  {
    id: 'origine-ue-hors-ue',
    phrase: '« Origine UE et hors UE » / « Origine non UE »',
    reality:
      'Formule fourre-tout qui évite d’indiquer le pays précis et permet au fabricant de changer de fournisseur selon le prix le plus bas du mois.',
    tip: 'Pour les tomates en conserve, l’huile d’olive, les lentilles ou l’ail, choisissez un pays ou une région clairement identifiés.',
  },
];

export const HONEY_SPICES_CHECKLIST: string[] = [
  'Miel : privilégiez un pot mentionnant un seul pays (« Récolté en France »), le nom de l’apiculteur ou de la coopérative, et le type de fleurs.',
  'Miel : un vrai miel cristallise naturellement avec le temps (sauf acacia et châtaignier qui restent liquides plus longtemps) — ce n’est jamais un défaut.',
  'Épices : achetez-les entières (poivre en grains, muscade entière, bâtons de cannelle) ou en petits pots opaques, avec le pays d’origine indiqué.',
  'Épices : vérifiez que la liste ne contient que l’épice (sans sel ajouté, sans amidon ni anti-agglomérant dans les mélanges).',
];
