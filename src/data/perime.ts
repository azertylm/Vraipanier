export type FoodCategory =
  | 'laitiers'
  | 'oeufs'
  | 'viandes-poissons'
  | 'epicerie'
  | 'boissons-condiments';

export type DateMarkType = 'DLC' | 'DDM';

export interface ExpiryFoodItem {
  id: string;
  name: string;
  category: FoodCategory;
  dateType: DateMarkType;
  /** Maximum days after the date where item is generally still safe if unopened & well stored */
  maxSafeDaysAfter: number;
  /** Optional extended window where food must be checked and thoroughly cooked (null if not applicable) */
  maxCookDaysAfter: number | null;
  explanation: string;
  storageTip: string;
  warningSigns: string;
}

export const FOOD_CATEGORIES: { id: FoodCategory; label: string }[] = [
  { id: 'laitiers', label: 'Produits laitiers' },
  { id: 'oeufs', label: 'Œufs' },
  { id: 'viandes-poissons', label: 'Viandes & Poissons' },
  { id: 'epicerie', label: 'Épicerie & Conserves' },
  { id: 'boissons-condiments', label: 'Boissons & Condiments' },
];

export const EXPIRY_FOODS: ExpiryFoodItem[] = [
  // === PRODUITS LAITIERS (10) ===
  {
    id: 'yaourt-nature',
    name: 'Yaourt nature',
    category: 'laitiers',
    dateType: 'DLC',
    maxSafeDaysAfter: 0,
    maxCookDaysAfter: null,
    explanation:
      'Ce produit porte le plus souvent une date limite (DLC) : passé cette date, on ne le consomme pas, même s’il semble bon. Si votre emballage indique « de préférence avant », c’est une DDM : fiez-vous alors à son état.',
    storageTip: 'Gardez-le dans la zone froide du réfrigérateur (entre 2 °C et 4 °C).',
    warningSigns: 'Jetez-le si l’opercule est bombé, s’il y a de la moisissure ou une odeur aigre inhabituelle.',
  },
  {
    id: 'yaourt-fruits',
    name: 'Yaourt aux fruits ou aromatisé',
    category: 'laitiers',
    dateType: 'DLC',
    maxSafeDaysAfter: 0,
    maxCookDaysAfter: null,
    explanation:
      'Ce produit porte le plus souvent une date limite (DLC) : passé cette date, on ne le consomme pas, même s’il semble bon. Si votre emballage indique « de préférence avant », c’est une DDM : fiez-vous alors à son état.',
    storageTip: 'Rangez-le au frais dès le retour des courses.',
    warningSigns: 'Opércule gonflé, bulles de fermentation ou odeur alcoolisée : à jeter.',
  },
  {
    id: 'fromage-blanc',
    name: 'Fromage blanc / Petit-suisse',
    category: 'laitiers',
    dateType: 'DLC',
    maxSafeDaysAfter: 0,
    maxCookDaysAfter: null,
    explanation:
      'Ce produit porte le plus souvent une date limite (DLC) : passé cette date, on ne le consomme pas, même s’il semble bon. Si votre emballage indique « de préférence avant », c’est une DDM : fiez-vous alors à son état.',
    storageTip: 'Refermez bien le pot après ouverture et consommez sous 3 à 4 jours une fois entamé.',
    warningSigns: 'Présence de moisissures rosées ou vertes, ou goût piquant : jeter.',
  },
  {
    id: 'lait-uht',
    name: 'Lait UHT (brique ou bouteille fermée)',
    category: 'laitiers',
    dateType: 'DDM',
    maxSafeDaysAfter: 60,
    maxCookDaysAfter: 90,
    explanation:
      'Le lait UHT est stérilisé. Tant que la brique n’est pas ouverte ni gonflée, il reste sain jusqu’à 2 mois après la date (au-delà, il peut légèrement cailler ou changer de goût).',
    storageTip: 'Conservez à l’abri de la chaleur. Une fois ouvert, gardez au frigo et buvez sous 3 à 4 jours.',
    warningSigns: 'Brique gonflée, grumeaux épais ou odeur tournée : ne pas consommer.',
  },
  {
    id: 'lait-frais',
    name: 'Lait frais pasteurisé (rayon frais)',
    category: 'laitiers',
    dateType: 'DLC',
    maxSafeDaysAfter: 0,
    maxCookDaysAfter: null,
    explanation:
      'Ce produit porte le plus souvent une date limite (DLC) : passé cette date, on ne le consomme pas, même s’il semble bon. Si votre emballage indique « de préférence avant », c’est une DDM : fiez-vous alors à son état.',
    storageTip: 'À placer dans la partie la plus froide du réfrigérateur (pas dans la porte).',
    warningSigns: 'Odeur acide, goût aigre ou aspect caillé : à jeter immédiatement.',
  },
  {
    id: 'beurre',
    name: 'Beurre (doux ou demi-sel)',
    category: 'laitiers',
    dateType: 'DDM',
    maxSafeDaysAfter: 21,
    maxCookDaysAfter: 35,
    explanation:
      'Le beurre (surtout demi-sel) contient peu d’eau et se conserve très bien au frais. Il peut rancir en surface sans être dangereux : il suffit de gratter la fine couche jaune foncé.',
    storageTip: 'Gardez-le bien emballé à l’abri de la lumière et des odeurs du frigo.',
    warningSigns: 'Odeur franchement rance ou taches de moisissure : à jeter.',
  },
  {
    id: 'fromage-pate-dure',
    name: 'Fromage à pâte dure (Comté, Emmental, Parmesan)',
    category: 'laitiers',
    dateType: 'DDM',
    maxSafeDaysAfter: 30,
    maxCookDaysAfter: 45,
    explanation:
      'Peu humides et affinés, ces fromages continuent simplement de s’affiner après la date. Une petite fleur blanche sèche en surface peut être coupée généreusement (sur 1 à 2 cm).',
    storageTip: 'Enveloppez-le dans son papier fromager dans le bac à légumes du frigo.',
    warningSigns: 'Odeur très ammoniacale ou moisissure profonde étendue : ne pas manger.',
  },
  {
    id: 'fromage-frais',
    name: 'Fromage frais / Ricotta / Mozzarella',
    category: 'laitiers',
    dateType: 'DLC',
    maxSafeDaysAfter: 0,
    maxCookDaysAfter: null,
    explanation:
      'Ce produit porte le plus souvent une date limite (DLC) : passé cette date, on ne le consomme pas, même s’il semble bon. Si votre emballage indique « de préférence avant », c’est une DDM : fiez-vous alors à son état.',
    storageTip: 'Maintenez entre 2 °C et 4 °C et mangez sous 2 jours après ouverture.',
    warningSigns: 'Liquide trouble, odeur aigre ou texture gluante : à jeter.',
  },
  {
    id: 'fromage-pate-molle',
    name: 'Fromage à pâte molle (Camembert, Brie)',
    category: 'laitiers',
    dateType: 'DDM',
    maxSafeDaysAfter: 10,
    maxCookDaysAfter: 14,
    explanation:
      'Il devient plus coulant et plus fort avec le temps, mais reste bon tant qu’il ne dégage pas une forte odeur d’ammoniaque. Attention toutefois aux fromages au lait cru pour les personnes fragiles.',
    storageTip: 'Conservez dans sa boîte d’origine au frais.',
    warningSigns: 'Forte odeur d’ammoniaque ou croûte rosâtre visqueuse : à jeter.',
  },
  {
    id: 'creme-fraiche-uht',
    name: 'Crème liquide UHT (fermée)',
    category: 'laitiers',
    dateType: 'DDM',
    maxSafeDaysAfter: 30,
    maxCookDaysAfter: 60,
    explanation:
      'Fermée et intacte, la crème UHT se garde encore un à deux mois après la date. Elle peut simplement devenir un peu plus épaisse (parfaite en cuisson).',
    storageTip: 'Une fois ouverte, gardez-la au réfrigérateur et utilisez-la sous 3 jours.',
    warningSigns: 'Brique gonflée, odeur aigre ou aspect caillé : à jeter.',
  },

  // === ŒUFS (2) ===
  {
    id: 'oeufs-frais',
    name: 'Œufs frais en coquille',
    category: 'oeufs',
    dateType: 'DDM',
    maxSafeDaysAfter: 0,
    maxCookDaysAfter: 7,
    explanation:
      'La date indiquée (DCR, 28 jours après la ponte) peut être dépassée d’une petite semaine UNIQUEMENT si la coquille est intacte et que l’œuf est mangé très bien cuit (œuf dur ou gâteau), jamais cru ni à la coque.',
    storageTip:
      'Test du verre d’eau : un œuf qui coule au fond est bon ; s’il flotte nettement à la surface, jetez-le. Ne lavez jamais les œufs avant de les ranger.',
    warningSigns: 'Coquille fêlée, œuf qui flotte dans l’eau ou odeur soufrée à l’ouverture : jetez aussitôt.',
  },
  {
    id: 'oeufs-durs',
    name: 'Œufs durs déjà cuits',
    category: 'oeufs',
    dateType: 'DLC',
    maxSafeDaysAfter: 0,
    maxCookDaysAfter: null,
    explanation:
      'Ce produit porte le plus souvent une date limite (DLC) : passé cette date, on ne le consomme pas, même s’il semble bon. Si votre emballage indique « de préférence avant », c’est une DDM : fiez-vous alors à son état.',
    storageTip: 'Laissez la coquille jusqu’au moment de le manger et gardez au frais.',
    warningSigns: 'Odeur soufrée forte ou blanc collant : à jeter.',
  },

  // === VIANDES & POISSONS (8) ===
  {
    id: 'viande-hachee',
    name: 'Viande hachée fraîche (barquette)',
    category: 'viandes-poissons',
    dateType: 'DLC',
    maxSafeDaysAfter: 0,
    maxCookDaysAfter: null,
    explanation:
      'Ce produit porte le plus souvent une date limite (DLC) : passé cette date, on ne le consomme pas, même s’il semble bon. Si votre emballage indique « de préférence avant », c’est une DDM : fiez-vous alors à son état.',
    storageTip: 'Placez dans la zone la plus froide (0 °C à 2 °C) ou congelez-la AVANT la date. Cuisez toujours à cœur.',
    warningSigns: 'Couleur gris-brun uniforme, odeur forte ou barquette gonflée : jetez sans hésiter.',
  },
  {
    id: 'volaille-fraiche',
    name: 'Volaille fraîche (poulet, dinde)',
    category: 'viandes-poissons',
    dateType: 'DLC',
    maxSafeDaysAfter: 0,
    maxCookDaysAfter: null,
    explanation:
      'Ce produit porte le plus souvent une date limite (DLC) : passé cette date, on ne le consomme pas, même s’il semble bon. Si votre emballage indique « de préférence avant », c’est une DDM : fiez-vous alors à son état.',
    storageTip: 'Zone la plus froide du frigo (0 à 4 °C) et cuisson complète à cœur.',
    warningSigns: 'Aspect poisseux/collant, odeur aigre ou emballage gonflé : à jeter.',
  },
  {
    id: 'viande-rouge-piece',
    name: 'Viande rouge fraîche en pièce (bœuf, agneau)',
    category: 'viandes-poissons',
    dateType: 'DLC',
    maxSafeDaysAfter: 0,
    maxCookDaysAfter: null,
    explanation:
      'Ce produit porte le plus souvent une date limite (DLC) : passé cette date, on ne le consomme pas, même s’il semble bon. Si votre emballage indique « de préférence avant », c’est une DDM : fiez-vous alors à son état.',
    storageTip: 'Si vous ne la mangez pas à temps, congelez-la le jour même ou la veille de la date.',
    warningSigns: 'Surface gluante, odeur désagréable ou barquette bombée : à jeter.',
  },
  {
    id: 'charcuterie-tranchee',
    name: 'Charcuterie cuite tranchée (jambon blanc, rillettes)',
    category: 'viandes-poissons',
    dateType: 'DLC',
    maxSafeDaysAfter: 0,
    maxCookDaysAfter: null,
    explanation:
      'Ce produit porte le plus souvent une date limite (DLC) : passé cette date, on ne le consomme pas, même s’il semble bon. Si votre emballage indique « de préférence avant », c’est une DDM : fiez-vous alors à son état.',
    storageTip: 'Gardez à 4 °C maximum et consommez dans les 2 jours après ouverture.',
    warningSigns: 'Film gras ou collant, odeur acidulée ou emballage gonflé : jetez.',
  },
  {
    id: 'jambon-sec-saucisson',
    name: 'Jambon sec / Saucisson sec entier',
    category: 'viandes-poissons',
    dateType: 'DDM',
    maxSafeDaysAfter: 14,
    maxCookDaysAfter: null,
    explanation:
      'Séchées et salées, ces salaisons sèchent encore un peu après la date sans danger si elles ont été conservées au frais et au sec.',
    storageTip: 'Saucisson sec : dans un torchon propre dans un endroit frais et sec. Tranché sous vide : respectez mieux la date.',
    warningSigns: 'Moisissure verte ou noire inhabituelle, aspect collant ou odeur rance : à jeter.',
  },
  {
    id: 'poisson-frais',
    name: 'Poisson frais et fruits de mer crus',
    category: 'viandes-poissons',
    dateType: 'DLC',
    maxSafeDaysAfter: 0,
    maxCookDaysAfter: null,
    explanation:
      'Ce produit porte le plus souvent une date limite (DLC) : passé cette date, on ne le consomme pas, même s’il semble bon. Si votre emballage indique « de préférence avant », c’est une DDM : fiez-vous alors à son état.',
    storageTip: 'Zone la plus froide du réfrigérateur (0 °C à 2 °C).',
    warningSigns: 'Forte odeur d’ammoniaque ou de poisson âcre, chair molle : à jeter immédiatement.',
  },
  {
    id: 'saumon-fume',
    name: 'Saumon fumé / Truite fumée',
    category: 'viandes-poissons',
    dateType: 'DLC',
    maxSafeDaysAfter: 0,
    maxCookDaysAfter: null,
    explanation:
      'Ce produit porte le plus souvent une date limite (DLC) : passé cette date, on ne le consomme pas, même s’il semble bon. Si votre emballage indique « de préférence avant », c’est une DDM : fiez-vous alors à son état.',
    storageTip: 'Maintenez entre 0 °C et 4 °C. Consommez rapidement après ouverture.',
    warningSigns: 'Odeur forte, tranches poisseuses ou emballage décollé : à jeter.',
  },
  {
    id: 'plat-prepare-frais',
    name: 'Plat préparé frais / Traiteur / Salade en sachet',
    category: 'viandes-poissons',
    dateType: 'DLC',
    maxSafeDaysAfter: 0,
    maxCookDaysAfter: null,
    explanation:
      'Ce produit porte le plus souvent une date limite (DLC) : passé cette date, on ne le consomme pas, même s’il semble bon. Si votre emballage indique « de préférence avant », c’est une DDM : fiez-vous alors à son état.',
    storageTip: 'Réchauffez bien à cœur avant de manger.',
    warningSigns: 'Opercule bombé, sauce qui mousse ou odeur aigre : ne consommez pas.',
  },

  // === ÉPICERIE & CONSERVES (13) ===
  {
    id: 'conserves',
    name: 'Conserves métalliques ou bocaux stérilisés',
    category: 'epicerie',
    dateType: 'DDM',
    maxSafeDaysAfter: 730,
    maxCookDaysAfter: null,
    explanation:
      'Une conserve intacte, non rouillée et non bombée reste consommable plusieurs années après sa DDM. Seule la texture ou la couleur peut légèrement changer.',
    storageTip: 'Rangez dans un placard sec à température stable.',
    warningSigns: 'Boîte bombée, fuite, rouille profonde ou « pschitt » suspect à l’ouverture : jetez immédiatement sans goûter.',
  },
  {
    id: 'pates-riz',
    name: 'Pâtes sèches et riz sec',
    category: 'epicerie',
    dateType: 'DDM',
    maxSafeDaysAfter: 730,
    maxCookDaysAfter: null,
    explanation:
      'Sans humidité, pâtes et riz secs se gardent plusieurs années après la date indiquée sans risque sanitaire.',
    storageTip: 'Transférez dans un bocal hermétique en verre à l’abri des mites alimentaires.',
    warningSigns: 'Présence de petits insectes, filaments ou odeur de moisi : à jeter.',
  },
  {
    id: 'lentilles-legumineuses',
    name: 'Lentilles, pois chiches et haricots secs',
    category: 'epicerie',
    dateType: 'DDM',
    maxSafeDaysAfter: 365,
    maxCookDaysAfter: null,
    explanation:
      'Ils restent parfaitement sains un an et plus après la date ; ils demanderont simplement un trempage ou une cuisson un peu plus longs.',
    storageTip: 'Conservez dans un bocal bien fermé au sec.',
    warningSigns: 'Odeur de rance, insectes ou moisissure : à jeter.',
  },
  {
    id: 'farine',
    name: 'Farine (blé, sarrasin, maïs)',
    category: 'epicerie',
    dateType: 'DDM',
    maxSafeDaysAfter: 180,
    maxCookDaysAfter: null,
    explanation:
      'La farine blanche se garde environ 6 mois après sa date (les farines complètes rancissent un peu plus vite, vers 2 à 3 mois).',
    storageTip: 'Gardez dans une boîte hermétique au sec et au frais.',
    warningSigns: 'Petits fils ou charançons, paquets humides ou odeur rance : à jeter.',
  },
  {
    id: 'miel',
    name: 'Miel pur',
    category: 'epicerie',
    dateType: 'DDM',
    maxSafeDaysAfter: 3650,
    maxCookDaysAfter: null,
    explanation:
      'Le vrai miel ne se périme pratiquement jamais ! S’il a durci ou cristallisé, il est toujours excellent : il suffit de réchauffer doucement le pot au bain-marie tiède.',
    storageTip: 'Conservez pot bien fermé dans un placard, jamais au réfrigérateur.',
    warningSigns: 'Mousse inhabituelle et odeur de fermentation alcoolisée (rare, si de l’eau est entrée dans le pot).',
  },
  {
    id: 'chocolat',
    name: 'Chocolat (noir ou au lait)',
    category: 'epicerie',
    dateType: 'DDM',
    maxSafeDaysAfter: 365,
    maxCookDaysAfter: null,
    explanation:
      'Le chocolat (surtout noir) reste bon de longs mois après la date. Un voile blanchâtre en surface est simplement du beurre de cacao qui a remonté : il n’est pas moisi.',
    storageTip: 'Rangez entre 15 °C et 18 °C à l’abri de la chaleur et des odeurs.',
    warningSigns: 'Odeur de rance (pour le chocolat aux noisettes ou fourré) ou vers alimentaires : à jeter.',
  },
  {
    id: 'cafe',
    name: 'Café (moulu ou en grains)',
    category: 'epicerie',
    dateType: 'DDM',
    maxSafeDaysAfter: 365,
    maxCookDaysAfter: null,
    explanation:
      'Aucun danger après la date : il perd simplement peu à peu de son arôme une fois moulu.',
    storageTip: 'Conservez dans une boîte opaque et hermétique, au sec.',
    warningSigns: 'Odeur de rance ou d’humidité moisie : ne pas consommer.',
  },
  {
    id: 'huile-vegetale',
    name: 'Huile végétale (olive, colza, tournesol)',
    category: 'epicerie',
    dateType: 'DDM',
    maxSafeDaysAfter: 180,
    maxCookDaysAfter: null,
    explanation:
      'Fermée et à l’abri de la lumière, une huile se garde plusieurs mois après la date. Elle ne devient pas toxique d’un coup, mais son goût peut devenir rance.',
    storageTip: 'Huile d’olive dans un placard sombre ; huile de noix ou de lin au réfrigérateur après ouverture.',
    warningSigns: 'Odeur de vieille cire ou de peinture (huile rance) : mieux vaut ne plus l’utiliser.',
  },
  {
    id: 'epices',
    name: 'Épices et herbes séchées',
    category: 'epicerie',
    dateType: 'DDM',
    maxSafeDaysAfter: 730,
    maxCookDaysAfter: null,
    explanation:
      'Les épices sèches ne deviennent pas dangereuses avec le temps : elles perdent seulement de leur parfum au bout de 1 à 2 ans.',
    storageTip: 'Ne saupoudrez pas directement au-dessus d’une casserole qui fume (la vapeur crée de l’humidité dans le flacon).',
    warningSigns: 'Blocs humides, moisissure ou petits insectes : à jeter.',
  },
  {
    id: 'pain-de-mie',
    name: 'Pain de mie emballé',
    category: 'epicerie',
    dateType: 'DDM',
    maxSafeDaysAfter: 10,
    maxCookDaysAfter: null,
    explanation:
      'Tant qu’il n’y a aucune tache de moisissure et que le sachet est bien fermé, il reste bon une dizaine de jours après la date (parfait grillé).',
    storageTip: 'Chassez l’air du sachet et gardez-le dans un endroit sec et frais.',
    warningSigns: 'La moindre tache verte, bleue ou blanche : jetez tout le paquet (les filaments invisibles se propagent dans la mie).',
  },
  {
    id: 'biscuits-secs',
    name: 'Biscuits secs et céréales',
    category: 'epicerie',
    dateType: 'DDM',
    maxSafeDaysAfter: 90,
    maxCookDaysAfter: null,
    explanation:
      'Bien fermés au sec, ils restent consommables environ 3 mois après la date. Ils risquent seulement d’être un peu moins croquants.',
    storageTip: 'Rangez dans une boîte en métal bien fermée.',
    warningSigns: 'Odeur de gras rance ou traces d’humidité : à jeter.',
  },
  {
    id: 'confiture',
    name: 'Confiture en pot (fermé)',
    category: 'epicerie',
    dateType: 'DDM',
    maxSafeDaysAfter: 365,
    maxCookDaysAfter: null,
    explanation:
      'Grâce au sucre et à la mise en pot stérile, un pot de confiture fermé avec son « cloc » intact se conserve facilement un an après la date.',
    storageTip: 'Une fois ouvert, gardez au réfrigérateur et utilisez toujours une cuillère propre.',
    warningSigns: 'Couvercle qui ne fait pas « cloc » à l’ouverture, fermentation ou moisissure en surface : jetez.',
  },
  {
    id: 'surgeles',
    name: 'Aliments surgelés (jamais décongelés)',
    category: 'epicerie',
    dateType: 'DDM',
    maxSafeDaysAfter: 180,
    maxCookDaysAfter: null,
    explanation:
      'Maintenus sans coupure à -18 °C, les surgelés restent sains plusieurs mois après la date (surtout légumes et fruits). Leur texture peut juste devenir un peu plus sèche.',
    storageTip: 'Ne recongelez jamais un produit déjà décongelé.',
    warningSigns: 'Gros blocs de glace à l’intérieur du sachet indiquant une décongélation passée : prudence, jetez les viandes/poissons.',
  },

  // === BOISSONS & CONDIMENTS (5) ===
  {
    id: 'jus-fruits-ambiant',
    name: 'Jus de fruits pasteurisé (rayon ambiant, fermé)',
    category: 'boissons-condiments',
    dateType: 'DDM',
    maxSafeDaysAfter: 60,
    maxCookDaysAfter: null,
    explanation:
      'Fermé et pasteurisé, il se consomme sans risque environ 2 mois après la date ; il perd simplement une partie de sa vitamine C.',
    storageTip: 'Une fois ouvert, gardez au frigo et buvez dans les 4 à 5 jours.',
    warningSigns: 'Bouteille gonflée, mousse ou goût pétillant fermenté : à jeter.',
  },
  {
    id: 'jus-fruits-frais',
    name: 'Jus de fruits frais pressé (rayon frais)',
    category: 'boissons-condiments',
    dateType: 'DLC',
    maxSafeDaysAfter: 0,
    maxCookDaysAfter: null,
    explanation:
      'Ce produit porte le plus souvent une date limite (DLC) : passé cette date, on ne le consomme pas, même s’il semble bon. Si votre emballage indique « de préférence avant », c’est une DDM : fiez-vous alors à son état.',
    storageTip: 'Gardez constamment au frais (entre 2 °C et 4 °C).',
    warningSigns: 'Bouteille dure/gonflée, goût piquant ou bulles : à jeter.',
  },
  {
    id: 'moutarde-vinaigre',
    name: 'Moutarde, vinaigre et cornichons',
    category: 'boissons-condiments',
    dateType: 'DDM',
    maxSafeDaysAfter: 365,
    maxCookDaysAfter: null,
    explanation:
      'Très acides, le vinaigre ne se périme pas et la moutarde reste consommable plus d’un an après sa date (elle sèche juste un peu et pique moins).',
    storageTip: 'Gardez la moutarde au frigo une fois le pot ouvert.',
    warningSigns: 'Moisissure sur le couvercle ou odeur anormale : jetez.',
  },
  {
    id: 'mayonnaise',
    name: 'Mayonnaise en pot du commerce (fermée)',
    category: 'boissons-condiments',
    dateType: 'DDM',
    maxSafeDaysAfter: 30,
    maxCookDaysAfter: null,
    explanation:
      'Un pot industriel fermé et bien conservé reste consommable environ un mois après la DDM (attention : une mayonnaise maison aux œufs crus ne se garde jamais plus de 24 h au frais !).',
    storageTip: 'Au réfrigérateur dès ouverture et consommez sous 3 à 4 semaines.',
    warningSigns: 'Huile complètement séparée, odeur aigre ou pot mal scellé : jetez.',
  },
  {
    id: 'eau-bouteille',
    name: 'Eau minérale ou de source en bouteille',
    category: 'boissons-condiments',
    dateType: 'DDM',
    maxSafeDaysAfter: 365,
    maxCookDaysAfter: null,
    explanation:
      'L’eau elle-même ne se périme pas ; la date concerne surtout la bouteille plastique qui peut donner un léger goût si elle est stockée au soleil.',
    storageTip: 'Stockez toujours les bouteilles au frais et à l’abri du soleil.',
    warningSigns: 'Bouteille restée longtemps en plein soleil ou odeur de plastique : préférez l’eau du robinet.',
  },
];

export type VerdictLevel = 'bon' | 'cuire' | 'jeter';

export interface ExpiryVerdict {
  level: VerdictLevel;
  title: string;
  summary: string;
}

export function evaluateExpiry(food: ExpiryFoodItem, daysPast: number): ExpiryVerdict {
  if (daysPast <= 0) {
    const remaining = Math.abs(daysPast);
    return {
      level: 'bon',
      title: 'Encore bon (date non dépassée)',
      summary:
        remaining === 0
          ? `La date indiquée est aujourd’hui. Cet aliment peut être consommé normalement s’il a été bien conservé et que son emballage est intact.`
          : `Il reste encore ${remaining} jour${remaining > 1 ? 's' : ''} avant la date indiquée. Consommez-le normalement s’il a été bien conservé.`,
    };
  }

  if (daysPast <= food.maxSafeDaysAfter) {
    return {
      level: 'bon',
      title: 'Encore bon (si bien conservé et emballage intact)',
      summary: `Dépassé de ${daysPast} jour${daysPast > 1 ? 's' : ''}. Pour « ${food.name} » (${food.dateType}), ce délai reste raisonnable tant que le produit n’a pas été ouvert, a respecté la chaîne du froid et passe les 3 vérifications ci-dessous.`,
    };
  }

  if (food.maxCookDaysAfter !== null && daysPast <= food.maxCookDaysAfter) {
    return {
      level: 'cuire',
      title: 'À vérifier et bien cuire avant de manger',
      summary: `Dépassé de ${daysPast} jour${daysPast > 1 ? 's' : ''}. Ne le consommez plus cru : vérifiez soigneusement son aspect et son odeur, puis utilisez-le uniquement dans une préparation bien cuite à cœur. En cas de doute, jetez-le.`,
    };
  }

  return {
    level: 'jeter',
    title: 'À jeter par prudence (ne pas prendre de risque)',
    summary:
      food.dateType === 'DLC'
        ? `Dépassé de ${daysPast} jour${daysPast > 1 ? 's' : ''}. Cet aliment porte une date limite stricte (DLC) : pour éviter tout risque d’intoxication alimentaire, ne le consommez pas.`
        : `Dépassé de ${daysPast} jour${daysPast > 1 ? 's' : ''}. Même si cet aliment porte une date de durabilité minimale, le délai est important pour sa qualité ou sa conservation : par prudence, il vaut mieux ne pas le consommer.`,
  };
}
