import { normalizeText } from '../utils/storage';

export type IngredientLevel = 'eviter' | 'ultra' | 'courant';

export interface IngredientEntry {
  id: string;
  name: string;
  code?: string;
  level: IngredientLevel;
  aliases: string[];
  whatItIs: string;
  whyAdded: string;
  shelfTip: string;
}

export interface LabelExample {
  id: string;
  title: string;
  subtitle: string;
  text: string;
}

export const LABEL_EXAMPLES: LabelExample[] = [
  {
    id: 'charcuterie',
    title: 'Charcuterie courante',
    subtitle: 'Jambon en barquette',
    text: 'Jambon de porc, eau, sel, dextrose, sirop de glucose, arômes, antioxydant : érythorbate de sodium (E316), conservateur : nitrite de sodium (E250), triphosphates (E451).',
  },
  {
    id: 'poudre-chocolat',
    title: 'Poudre chocolatée',
    subtitle: 'Boisson du matin',
    text: 'Sucre, cacao maigre 18 %, émulsifiant : lécithine de soja (E322), maltodextrine, sel, arôme naturel, vitamines C et D, acide citrique.',
  },
  {
    id: 'steak-vegetal',
    title: 'Steak végétal industriel',
    subtitle: 'Rayon frais',
    text: 'Eau, protéines de soja réhydratées, isolat de protéines de pois, huile de colza, amidon modifié, méthylcellulose (E461), carboxyméthylcellulose (E466), arômes de fumée, dextrose, sel, extrait de betterave.',
  },
  {
    id: 'biscuits-gouter',
    title: 'Biscuits du goûter',
    subtitle: 'Fourrés au chocolat',
    text: 'Farine de blé, sucre, huile de palme raffinée, sirop de glucose-fructose, cacao maigre, poudre à lever (E500), lactosérum en poudre, émulsifiant : mono- et diglycérides d’acides gras (E471), arôme vanilline.',
  },
];

export const INGREDIENTS_DB: IngredientEntry[] = [
  // ========================
  // À ÉVITER SI POSSIBLE (24)
  // ========================
  {
    id: 'e250',
    name: 'Nitrite de sodium',
    code: 'E250',
    level: 'eviter',
    aliases: ['e250', 'e 250', 'nitrite de sodium', 'nitrites', 'sel nitrite'],
    whatItIs:
      'Un conservateur très utilisé dans les charcuteries. Il peut former des composés nitrosés : en 2022, l’Anses a confirmé un lien avec le risque de cancer du côlon et recommande d’en limiter la consommation.',
    whyAdded:
      'Il empêche le développement de certaines bactéries, accélère la fabrication et donne une couleur rose vif artificielle au jambon.',
    shelfTip:
      'Choisissez une charcuterie cuite « sans nitrite ajouté » (couleur naturellement gris-beige) ou un jambon sec traditionnel simplement salé au sel marin.',
  },
  {
    id: 'e249',
    name: 'Nitrite de potassium',
    code: 'E249',
    level: 'eviter',
    aliases: ['e249', 'e 249', 'nitrite de potassium'],
    whatItIs:
      'Cousin direct du E250, ce sel nitrité agit exactement de la même manière sur l’organisme.',
    whyAdded:
      'Il conserve la viande préparée plus longtemps et maintient une teinte rosée uniforme.',
    shelfTip:
      'Privilégiez les viandes fraîches ou les charcuteries artisanales portant uniquement « porc, sel » sur l’étiquette.',
  },
  {
    id: 'e251',
    name: 'Nitrate de sodium',
    code: 'E251',
    level: 'eviter',
    aliases: ['e251', 'e 251', 'nitrate de sodium', 'nitrates'],
    whatItIs:
      'Un sel conservateur qui se transforme en nitrites dans les charcuteries sèches ou au cours de la digestion.',
    whyAdded:
      'Il sert à sécuriser et accélérer le séchage industriel des saucissons, jambons secs et lardons.',
    shelfTip:
      'Sur les jambons secs et saucissons, vérifiez l’absence de salpêtre et de E251/E252 : le vrai séchage lent ne demande que du sel.',
  },
  {
    id: 'e252',
    name: 'Nitrate de potassium (Salpêtre)',
    code: 'E252',
    level: 'eviter',
    aliases: ['e252', 'e 252', 'nitrate de potassium', 'salpetre'],
    whatItIs:
      'Connu autrefois sous le nom de salpêtre, il libère des nitrites pendant la maturation de la viande.',
    whyAdded:
      'Il évite le brunissement et permet de réduire le temps d’affinage des salaisons.',
    shelfTip:
      'Préférez les jambons secs affinés longtemps avec seulement deux ingrédients : viande et sel.',
  },
  {
    id: 'extraits-vegetaux-nitrites',
    name: 'Extraits végétaux nitrités (bouillon de céleri / blette)',
    level: 'eviter',
    aliases: [
      'extrait vegetal',
      'extraits vegetaux',
      'jus de celeri',
      'bouillon de legumes fermente',
      'extrait de blette',
      'poudre de celeri',
      'ferments vegetaux nitrites',
    ],
    whatItIs:
      'Des concentrés de légumes très riches en nitrates naturels qui se comportent comme des nitrites cachés une fois mélangés à la viande.',
    whyAdded:
      'Ils permettent parfois d’afficher un emballage rassurant tout en conservant la couleur rose et l’effet des nitrites.',
    shelfTip:
      'Préférez les mentions claires « sans nitrite, ni d’origine chimique ni végétale » ou achetez du rôti de porc nature à trancher.',
  },
  {
    id: 'sirop-glucose-fructose',
    name: 'Sirop de glucose-fructose (Isoglucose)',
    level: 'eviter',
    aliases: [
      'sirop de glucose-fructose',
      'sirop de glucose fructose',
      'sirop de fructose-glucose',
      'sirop de fructose glucose',
      'isoglucose',
      'sirop de mais riche en fructose',
    ],
    whatItIs:
      'Un sucre liquide ultra-concentré obtenu industriellement à partir d’amidon de maïs ou de blé. Son excès de fructose libre surcharge le foie et favorise les fringales.',
    whyAdded:
      'Il coûte moins cher que le sucre ordinaire, sucre davantage et garde les gâteaux mous très longtemps.',
    shelfTip:
      'Évitez les biscuits, sodas, sauces ou céréales qui en contiennent, surtout s’il figure parmi les trois premiers ingrédients.',
  },
  {
    id: 'huiles-hydrogenees',
    name: 'Huiles ou graisses hydrogénées',
    level: 'eviter',
    aliases: [
      'huile hydrogenee',
      'huiles hydrogenees',
      'graisse hydrogenee',
      'graisses hydrogenees',
      'partiellement hydrogenee',
      'matiere grasse vegetale hydrogenee',
    ],
    whatItIs:
      'Des huiles végétales liquides transformées chimiquement pour devenir solides, ce qui peut générer des acides gras trans mauvais pour les artères.',
    whyAdded:
      'Elles remplacent le beurre à bas coût et donnent une texture ferme qui fond moins vite à température ambiante.',
    shelfTip:
      'Choisissez plutôt des produits au vrai beurre, à l’huile d’olive ou à l’huile de colza non hydrogénée.',
  },
  {
    id: 'e102',
    name: 'Tartrazine (colorant jaune artificiel)',
    code: 'E102',
    level: 'eviter',
    aliases: ['e102', 'e 102', 'tartrazine'],
    whatItIs:
      'Un colorant jaune de synthèse issu de la pétrochimie, qui doit porter une mise en garde sur l’attention des enfants en Europe.',
    whyAdded:
      'Il donne une teinte jaune fluo aux bonbons, sirops, moutardes bas de gamme et desserts industriels.',
    shelfTip:
      'Préférez les produits colorés naturellement au curcuma, au safran ou sans aucun colorant.',
  },
  {
    id: 'e104',
    name: 'Jaune de quinoléine',
    code: 'E104',
    level: 'eviter',
    aliases: ['e104', 'e 104', 'jaune de quinoleine'],
    whatItIs:
      'Un colorant synthétique jaune-vert soupçonné d’effets indésirables sur l’activité et la concentration des enfants.',
    whyAdded:
      'Uniquement pour rendre confiseries, boissons et poissons fumés bas de gamme plus voyants.',
    shelfTip:
      'Un aliment simple n’a jamais besoin de colorant synthétique pour être bon.',
  },
  {
    id: 'e110',
    name: 'Jaune orangé S',
    code: 'E110',
    level: 'eviter',
    aliases: ['e110', 'e 110', 'jaune orange s'],
    whatItIs:
      'Un colorant orange artificiel de la famille des colorants azoïques, associé à des réactions d’intolérance chez les personnes sensibles.',
    whyAdded:
      'Il colore les sodas à l’orange, les biscuits apéritifs au fromage et certains bonbons.',
    shelfTip:
      'Privilégiez les versions colorées avec du jus de carotte ou de l’extrait de paprika.',
  },
  {
    id: 'e122',
    name: 'Azorubine / Carmoisine',
    code: 'E122',
    level: 'eviter',
    aliases: ['e122', 'e 122', 'azorubine', 'carmoisine'],
    whatItIs:
      'Un colorant rouge synthétique soumis en Europe à une mention obligatoire sur l’attention des enfants.',
    whyAdded:
      'Il donne une couleur rouge intense aux sirops, yaourts aux fruits industriels et confiseries.',
    shelfTip:
      'Préférez un yaourt nature auquel vous ajoutez de vrais fruits rouges frais ou surgelés.',
  },
  {
    id: 'e124',
    name: 'Ponceau 4R',
    code: 'E124',
    level: 'eviter',
    aliases: ['e124', 'e 124', 'ponceau 4r', 'rouge cochenille a'],
    whatItIs:
      'Un colorant rouge synthétique qui ne possède aucune utilité nutritionnelle et peut provoquer des sensibilités.',
    whyAdded:
      'Il imite la couleur des fruits rouges dans les pâtisseries, sirops et charcuteries bon marché.',
    shelfTip:
      'Méfiez-vous des produits d’un rouge trop vif par rapport au fruit réel.',
  },
  {
    id: 'e129',
    name: 'Rouge allura AC',
    code: 'E129',
    level: 'eviter',
    aliases: ['e129', 'e 129', 'rouge allura'],
    whatItIs:
      'Un colorant rouge de synthèse très utilisé dans les confiseries et boissons colorées, déconseillé notamment pour les enfants.',
    whyAdded:
      'Il rend les sucreries et desserts plus attractifs à moindre coût.',
    shelfTip:
      'Choisissez des produits colorés par de vrais fruits ou du jus de betterave.',
  },
  {
    id: 'e150cd',
    name: 'Caramel ammoniacal ou au sulfite',
    code: 'E150c / E150d',
    level: 'eviter',
    aliases: [
      'e150c',
      'e 150c',
      'e150d',
      'e 150d',
      'caramel ammoniacal',
      'caramel au sulfite',
      'caramel e150d',
      'caramel e150c',
    ],
    whatItIs:
      'Un colorant brun fabriqué industriellement avec de l’ammoniaque ou des sulfites, bien différent d’un vrai caramel maison.',
    whyAdded:
      'Il teinte en marron foncé les sodas au cola, sauces soja industrielles, vinaigres balsamiques bas de gamme et bières aromatisées.',
    shelfTip:
      'Pour un vinaigre balsamique ou une sauce soja, vérifiez que seul le raisin ou le soja fermenté colore naturellement le produit.',
  },
  {
    id: 'e171',
    name: 'Dioxyde de titane',
    code: 'E171',
    level: 'eviter',
    aliases: ['e171', 'e 171', 'dioxyde de titane'],
    whatItIs:
      'Un colorant blanc minéral contenant des nanoparticules, interdit dans l’alimentation en France et dans l’Union européenne par précaution.',
    whyAdded:
      'Il blanchissait artificiellement les bonbons, chewing-gums et glaçages (il reste parfois présent sur des produits importés hors UE).',
    shelfTip:
      'Si vous le voyez sur un produit importé, reposez-le systématiquement.',
  },
  {
    id: 'e211',
    name: 'Benzoate de sodium',
    code: 'E211',
    level: 'eviter',
    aliases: ['e211', 'e 211', 'benzoate de sodium', 'acide benzoique', 'e210'],
    whatItIs:
      'Un conservateur synthétique qui peut être irritant et qui réagit mal lorsqu’il est mélangé à la vitamine C dans les boissons acides.',
    whyAdded:
      'Il bloque les moisissures dans les sodas, sauces froides et légumes en bocal bon marché.',
    shelfTip:
      'Les sauces et boissons pasteurisées simplement au vinaigre ou par la chaleur n’en ont pas besoin.',
  },
  {
    id: 'e220',
    name: 'Sulfites / Anhydride sulfureux',
    code: 'E220 à E228',
    level: 'eviter',
    aliases: [
      'e220',
      'e221',
      'e222',
      'e223',
      'e224',
      'e228',
      'sulfites',
      'anhydride sulfureux',
      'disulfite',
      'metabisulfite',
    ],
    whatItIs:
      'Des conservateurs allergènes pouvant déclencher maux de tête ou gêne respiratoire, surtout chez les personnes asthmatiques.',
    whyAdded:
      'Ils empêchent le brunissement des fruits secs (abricots orange fluo), pommes de terre préparées, crevettes et vins.',
    shelfTip:
      'Achetez des abricots secs naturellement bruns (sans sulfites) plutôt qu’orange vif.',
  },
  {
    id: 'e320-e321',
    name: 'BHA et BHT (antioxydants de synthèse)',
    code: 'E320 / E321',
    level: 'eviter',
    aliases: ['e320', 'e 320', 'e321', 'e 321', 'bha', 'bht', 'butylhydroxyanisol', 'butylhydroxytoluene'],
    whatItIs:
      'Des antioxydants chimiques dérivés du pétrole, soupçonnés de perturber le système hormonal.',
    whyAdded:
      'Ils empêchent les graisses de rancir dans les chewing-gums, bouillons cubes et biscuits secs longue conservation.',
    shelfTip:
      'Préférez les produits protégés naturellement avec de la vitamine E (tocophérols) ou de l’extrait de romarin.',
  },
  {
    id: 'e621',
    name: 'Glutamate monosodique',
    code: 'E621',
    level: 'eviter',
    aliases: [
      'e621',
      'e 621',
      'glutamate',
      'glutamate monosodique',
      'glutamate de sodium',
      'exhausteur de gout',
      'e620',
      'e622',
    ],
    whatItIs:
      'Un exhausteur de goût qui renforce la saveur salée et peut masquer une recette pauvre. Autorisé, avec une dose maximale conseillée : on peut aisément s’en passer.',
    whyAdded:
      'Il donne une impression de plat savoureux aux soupes en sachet, nouilles instantanées, chips aromatisées et plats préparés.',
    shelfTip:
      'Remplacez les bouillons cubes au glutamate par de vraies herbes, oignons, ail et épices.',
  },
  {
    id: 'e950',
    name: 'Acésulfame-K',
    code: 'E950',
    level: 'eviter',
    aliases: ['e950', 'e 950', 'acesulfame', 'acesulfame-k', 'acesulfame k', 'acesulfame de potassium'],
    whatItIs:
      'Un faux sucre de synthèse au pouvoir sucrant 200 fois supérieur au sucre, qui entretient l’envie de sucré sans rassasier.',
    whyAdded:
      'Il permet d’afficher « 0 % de sucre » ou « allégé » sur les sodas, yaourts et chewing-gums.',
    shelfTip:
      'Mieux vaut réduire doucement le goût sucré avec de l’eau citronnée ou une petite touche de vrai miel.',
  },
  {
    id: 'e951',
    name: 'Aspartame',
    code: 'E951',
    level: 'eviter',
    aliases: ['e951', 'e 951', 'aspartame'],
    whatItIs:
      'Un édulcorant classé « peut-être cancérogène » par le Centre international de recherche sur le cancer en 2023. La dose journalière admise n’a pas changé. À éviter en cas de phénylcétonurie.',
    whyAdded:
      'Il sucre les boissons « light », desserts allégés et bonbons sans sucre pour un coût dérisoire.',
    shelfTip:
      'Évitez les produits « sans sucre » bourrés d’édulcorants et privilégiez les aliments simples peu sucrés.',
  },
  {
    id: 'e955',
    name: 'Sucralose',
    code: 'E955',
    level: 'eviter',
    aliases: ['e955', 'e 955', 'sucralose'],
    whatItIs:
      'Un édulcorant artificiel chloré qui peut perturber l’équilibre de la flore intestinale lorsqu’il est consommé souvent.',
    whyAdded:
      'Il résiste mieux à la chaleur que l’aspartame et sucre les pâtisseries, sirops et boissons sans calories.',
    shelfTip:
      'Privilégiez un dessert maison modérément sucré plutôt qu’une version industrielle aux faux sucres.',
  },
  {
    id: 'e338-phosphates',
    name: 'Acide phosphorique et phosphates ajoutés',
    code: 'E338 / E450 / E451 / E452',
    level: 'eviter',
    aliases: [
      'e338',
      'e450',
      'e451',
      'e452',
      'acide phosphorique',
      'triphosphates',
      'diphosphates',
      'polyphosphates',
      'phosphates de sodium',
    ],
    whatItIs:
      'Des sels minéraux ajoutés en excès dans l’alimentation industrielle ; trop de phosphates fatiguent les reins et fragilisent les os à long terme.',
    whyAdded:
      'Ils retiennent l’eau dans le jambon et les poissons, font fondre les fromages industriels et acidifient les sodas au cola.',
    shelfTip:
      'Évitez les charcuteries, fromages fondus en tranches et poissons surgelés contenant E450, E451 ou E452.',
  },
  {
    id: 'e316',
    name: 'Érythorbate de sodium',
    code: 'E316',
    level: 'ultra',
    aliases: ['e316', 'e 316', 'erythorbate de sodium'],
    whatItIs:
      'Un antioxydant de synthèse proche de la vitamine C, mais fabriqué uniquement pour l’industrie alimentaire.',
    whyAdded:
      'Il accompagne très souvent les nitrites dans le jambon et les saucisses pour fixer la couleur rose.',
    shelfTip:
      'Sa présence signale presque toujours une charcuterie industrielle standard.',
  },

  // ======================================
  // MARQUEURS D'ULTRA-TRANSFORMATION (25)
  // ======================================
  {
    id: 'maltodextrine',
    name: 'Maltodextrine',
    level: 'ultra',
    aliases: ['maltodextrine', 'maltodextrines'],
    whatItIs:
      'Une poudre blanche issue d’amidon cassé chimiquement qui fait grimper le taux de sucre dans le sang encore plus vite que le sucre blanc.',
    whyAdded:
      'Elle donne du volume, épaissit les sauces, soupes, charcuteries ou poudres chocolatées à très bas prix sans avoir un goût trop sucré.',
    shelfTip:
      'C’est l’un des signes les plus fiables d’un aliment ultra-transformé : privilégiez une recette plus simple.',
  },
  {
    id: 'amidon-modifie',
    name: 'Amidon modifié (ou transformé)',
    code: 'E1404 à E1452',
    level: 'ultra',
    aliases: [
      'amidon modifie',
      'amidons modifies',
      'amidon transforme',
      'amidon de mais modifie',
      'e1412',
      'e1414',
      'e1422',
      'e1442',
    ],
    whatItIs:
      'Un amidon de maïs, blé ou pomme de terre traité chimiquement ou physiquement pour supporter la congélation et les fortes chaleurs industrielles.',
    whyAdded:
      'Il remplace la vraie crème, les œufs ou la réduction lente dans les plats préparés, yaourts, sauces et soupes.',
    shelfTip:
      'Préférez les sauces et plats qui utilisent simplement de la farine, de la crème ou des légumes mixés.',
  },
  {
    id: 'dextrose',
    name: 'Dextrose',
    level: 'ultra',
    aliases: ['dextrose', 'dextrose de ble', 'dextrose de mais'],
    whatItIs:
      'Tout simplement du glucose pur en poudre, un sucre caché très courant même dans les aliments salés.',
    whyAdded:
      'Il fait dorer la croûte des pains industriels, adoucit le goût du sel dans le jambon et masque l’acidité des sauces.',
    shelfTip:
      'Quand vous voyez « dextrose » dans un jambon ou une soupe, c’est du sucre ajouté qui n’a rien à faire là.',
  },
  {
    id: 'sirop-glucose',
    name: 'Sirop de glucose',
    level: 'ultra',
    aliases: ['sirop de glucose', 'sirop de ble', 'sirop de mais'],
    whatItIs:
      'Un sucre liquide raffiné issu d’amidon, qui provoque un pic rapide de glycémie.',
    whyAdded:
      'Il empêche le sucre de cristalliser et donne du moelleux aux gâteaux, barres céréalières, charcuteries et glaces.',
    shelfTip:
      'Privilégiez des produits sucrés modérément avec du vrai sucre, du miel ou des fruits.',
  },
  {
    id: 'sucre-inverti',
    name: 'Sirop de sucre inverti',
    level: 'ultra',
    aliases: ['sucre inverti', 'sirop de sucre inverti'],
    whatItIs:
      'Un sirop industriel mélangeant glucose et fructose libres, plus sucrant et absorbé plus vite que le sucre classique.',
    whyAdded:
      'Il garde les madeleines, pains d’épices et viennoiseries emballées artificiellement moelleux pendant des semaines.',
    shelfTip:
      'Un gâteau de boulangerie ou fait maison sèche en quelques jours : c’est un signe de fraîcheur, pas un défaut.',
  },
  {
    id: 'proteines-hydrolysees',
    name: 'Protéines hydrolysées',
    level: 'ultra',
    aliases: [
      'proteines hydrolysees',
      'proteine hydrolysee',
      'hydrolysat de proteines',
      'proteines vegetales hydrolysees',
    ],
    whatItIs:
      'Des protéines végétales ou animales cassées chimiquement en petits fragments qui libèrent souvent du glutamate libre.',
    whyAdded:
      'Elles servent d’exhausteur de goût discret dans les bouillons, sauces, soupes et plats cuisinés.',
    shelfTip:
      'Méfiez-vous des produits « sans glutamate ajouté » qui cachent des protéines hydrolysées.',
  },
  {
    id: 'isolat-soja',
    name: 'Isolat de protéines de soja / pois',
    level: 'ultra',
    aliases: [
      'isolat de soja',
      'isolat de proteines',
      'proteines de soja',
      'proteines de pois',
      'proteines de soja rehydratees',
      'proteines vegetales texturees',
    ],
    whatItIs:
      'Une poudre de protéines extraite industriellement par solvants ou lavages successifs, très loin du légume sec d’origine.',
    whyAdded:
      'Elle sert à fabriquer la texture fibreuse des steaks végétaux industriels, nuggets et poudres hyperprotéinées.',
    shelfTip:
      'Pour manger végétal sainement, préférez les vrais pois chiches, lentilles, haricots rouges ou du tofu nature simple.',
  },
  {
    id: 'aromes-artificiels',
    name: 'Arômes (ou arômes artificiels / vanilline)',
    level: 'ultra',
    aliases: ['arome artificiel', 'aromes artificiels', 'aromes', 'arome', 'vanilline', 'ethylvanilline'],
    whatItIs:
      'Des molécules odorantes créées en laboratoire pour imiter le goût d’un aliment absent ou présent en quantité minuscule.',
    whyAdded:
      'Un yaourt à l’arôme fraise ou un gâteau à la vanilline coûte beaucoup moins cher qu’avec de vraies fraises ou de la vraie vanille.',
    shelfTip:
      'Cherchez le vrai ingrédient (« gousse de vanille », « fraises 20 % ») plutôt que le mot seul « arôme ».',
  },
  {
    id: 'arome-fumee',
    name: 'Arômes de fumée',
    level: 'ultra',
    aliases: ['arome de fumee', 'aromes de fumee', 'arome fumee'],
    whatItIs:
      'Un condensat liquide de fumée purifiée ; l’Union européenne est en train d’en retirer plusieurs familles par précaution sanitaire.',
    whyAdded:
      'Il donne en quelques secondes un goût fumé aux lardons, saucisses, chips et sauces barbecue sans vrai fumage au bois.',
    shelfTip:
      'Préférez les produits indiquant clairement « fumé au bois de hêtre » sans arôme de fumée.',
  },
  {
    id: 'e471',
    name: 'Mono- et diglycérides d’acides gras',
    code: 'E471',
    level: 'ultra',
    aliases: ['e471', 'e 471', 'mono- et diglycerides', 'mono et diglycerides'],
    whatItIs:
      'Un émulsifiant industriel fabriqué à partir de graisses (souvent huile de palme). Les études récentes recommandent de limiter les émulsifiants pour protéger l’intestin.',
    whyAdded:
      'Il empêche le gras et l’eau de se séparer et garde le pain de mie, les brioches et les glaces très mous.',
    shelfTip:
      'Évitez les pains de mie, brioches et biscuits contenant du E471 : de bonnes versions simples sans cet additif existent.',
  },
  {
    id: 'e472',
    name: 'Esters de mono- et diglycérides',
    code: 'E472',
    level: 'ultra',
    aliases: ['e472', 'e472a', 'e472b', 'e472c', 'e472e', 'esters de mono'],
    whatItIs:
      'Des émulsifiants chimiques dérivés du E471, marqueurs classiques de la boulangerie et pâtisserie industrielle.',
    whyAdded:
      'Ils font gonfler les pâtes plus vite et prolongent la durée de conservation en rayon.',
    shelfTip:
      'Un vrai pain de boulangerie ne contient que farine, eau, levain ou levure et sel.',
  },
  {
    id: 'e415',
    name: 'Gomme xanthane',
    code: 'E415',
    level: 'ultra',
    aliases: ['e415', 'e 415', 'gomme xanthane', 'xanthane'],
    whatItIs:
      'Un épaississant obtenu par fermentation bactérienne de sucre ; sans danger aigu, mais typique des recettes industrielles allongées à l’eau.',
    whyAdded:
      'Il donne une texture épaisse et onctueuse aux vinaigrettes allégées, sauces, pains sans gluten et desserts.',
    shelfTip:
      'Une vinaigrette maison (huile, vinaigre, moutarde) se prépare en 30 secondes sans aucun gélifiant.',
  },
  {
    id: 'e412',
    name: 'Gomme guar',
    code: 'E412',
    level: 'ultra',
    aliases: ['e412', 'e 412', 'gomme guar', 'farine de graines de guar'],
    whatItIs:
      'Une fibre végétale très épaississante qui peut provoquer des ballonnements lorsqu’elle est cumulée dans plusieurs produits industriels.',
    whyAdded:
      'Elle épaissit les glaces, crèmes desserts, laits végétaux et sauces sans ajouter de vrais ingrédients riches.',
    shelfTip:
      'Regardez si le produit contient beaucoup d’eau épaissie plutôt que de vrais fruits ou de la vraie crème.',
  },
  {
    id: 'e407',
    name: 'Carraghénanes',
    code: 'E407',
    level: 'ultra',
    aliases: ['e407', 'e 407', 'carraghenanes', 'carraghenane'],
    whatItIs:
      'Un gélifiant extrait d’algues rouges soupçonné par plusieurs études de favoriser une inflammation intestinale chez les personnes sensibles.',
    whyAdded:
      'Il gélifie les crèmes dessert au chocolat, crèmes liquides UHT, laits chocolatés et jambons reconstitués.',
    shelfTip:
      'Choisissez une crème fraîche entière simple (uniquement « crème, ferments lactiques ») sans E407.',
  },
  {
    id: 'e466',
    name: 'Carboxyméthylcellulose (Gomme de cellulose)',
    code: 'E466',
    level: 'ultra',
    aliases: ['e466', 'e 466', 'carboxymethylcellulose', 'gomme de cellulose', 'e461', 'methylcellulose'],
    whatItIs:
      'Un dérivé chimique de la cellulose du bois qui imite le gras ou le liant ; des études montrent qu’il perturbe le mucus protecteur de l’intestin.',
    whyAdded:
      'Il donne de la tenue aux steaks végétaux, glaces, sauces allégées et pains industriels.',
    shelfTip:
      'Préférez les produits liés avec de l’œuf, de la farine ou des légumineuses entières.',
  },
  {
    id: 'e433',
    name: 'Polysorbate 80',
    code: 'E433',
    level: 'ultra',
    aliases: ['e433', 'e 433', 'polysorbate 80', 'polysorbate'],
    whatItIs:
      'Un émulsifiant entièrement synthétique soupçonné d’altérer la flore et la barrière intestinales.',
    whyAdded:
      'Il rend les glaces très lisses et évite qu’elles ne fondent trop vite.',
    shelfTip:
      'Évitez les crèmes glacées à longue liste d’additifs et privilégiez celles à base de lait, crème, œufs et sucre.',
  },
  {
    id: 'huile-palme',
    name: 'Huile de palme raffinée',
    level: 'ultra',
    aliases: ['huile de palme', 'graisse de palme', 'huile de palmiste', 'graisse vegetale de palme'],
    whatItIs:
      'Une huile très riche en acides gras saturés, dont le raffinage à haute température peut produire des composés indésirables, avec un lourd coût écologique.',
    whyAdded:
      'Elle coûte bien moins cher que le beurre et donne du fondant aux pâtes à tartiner, biscuits et plats frits.',
    shelfTip:
      'Préférez les biscuits au vrai beurre et les purées d’oléagineux (noisette, amande) sans huile ajoutée.',
  },
  {
    id: 'lactoserum',
    name: 'Lactosérum en poudre (petit-lait)',
    level: 'ultra',
    aliases: ['lactoserum', 'petit-lait', 'poudre de lactoserum', 'lactoserum en poudre'],
    whatItIs:
      'Un sous-produit de la fabrication du fromage séché en poudre, riche en lactose, utilisé comme ingrédient de remplissage.',
    whyAdded:
      'Il remplace le vrai lait ou le beurre à moindre coût dans les biscuits, chocolats fourrés, soupes et chips.',
    shelfTip:
      'Ce n’est pas toxique, mais c’est un indice fréquent d’une recette industrielle économique.',
  },
  {
    id: 'caseinate',
    name: 'Caséinate de sodium / protéines de lait',
    level: 'ultra',
    aliases: ['caseinate', 'caseinate de sodium', 'proteines de lait'],
    whatItIs:
      'Une fraction purifiée des protéines du lait obtenue industriellement pour ses propriétés techniques.',
    whyAdded:
      'Elle lie l’eau et les graisses dans les saucisses, plats préparés, crèmes dessert et boissons instantanées.',
    shelfTip:
      'Un vrai produit laitier utilise simplement du lait ou de la crème entière.',
  },
  {
    id: 'farine-hydrolysee',
    name: 'Farine hydrolysée (ou pré-gélatinisée)',
    level: 'ultra',
    aliases: ['farine hydrolysee', 'farine de ble hydrolysee', 'farine pregelatinisee'],
    whatItIs:
      'Une farine déjà prédigérée industriellement pour se dissoudre instantanément, ce qui élève très vite la glycémie.',
    whyAdded:
      'Elle rend les céréales du matin, bouillies et soupes instantanées prêtes en quelques secondes.',
    shelfTip:
      'Préférez des flocons d’avoine entiers ou de la vraie farine complète ou semi-complète.',
  },
  {
    id: 'polyols',
    name: 'Polyols (Sorbitol, Maltitol, Xylitol)',
    code: 'E420 / E965 / E967',
    level: 'ultra',
    aliases: ['sorbitol', 'e420', 'maltitol', 'e965', 'xylitol', 'e967', 'mannitol', 'e421', 'polyols'],
    whatItIs:
      'Des sucres-alcools moins caloriques que le sucre, mais souvent responsables de ballonnements, gaz ou effet laxatif dès quelques bouchées.',
    whyAdded:
      'Ils permettent d’écrire « sans sucre ajouté » sur les bonbons, chocolats et gâteaux industriels.',
    shelfTip:
      'Un carré de vrai chocolat noir à 70 % est bien mieux toléré qu’une barre industrielle au maltitol.',
  },
  {
    id: 'sirop-ble-riz',
    name: 'Sirop de riz / sirop d’agave raffiné',
    level: 'ultra',
    aliases: ['sirop de riz', 'sirop de ble', 'sirop d agave', "sirop d'agave"],
    whatItIs:
      'Des sucres liquides raffinés souvent présentés comme plus sains, alors qu’ils restent des sucres libres concentrés.',
    whyAdded:
      'Ils remplacent le mot « sucre » sur les paquets bio ou diététiques tout en sucrant tout autant.',
    shelfTip:
      'Regardez toujours la ligne « dont sucres » du tableau nutritionnel, quel que soit le nom du sirop.',
  },
  {
    id: 'e341',
    name: 'Phosphates de calcium',
    code: 'E341',
    level: 'ultra',
    aliases: ['e341', 'e 341', 'phosphate de calcium', 'phosphates de calcium'],
    whatItIs:
      'Un additif minéral anti-agglomérant et poudre à lever industrielle qui s’ajoute aux autres phosphates du quotidien.',
    whyAdded:
      'Il évite les grumeaux dans les poudres et fait gonfler les pâtes à gâteaux prêtes à l’emploi.',
    shelfTip:
      'En cuisine maison, le simple bicarbonate alimentaire ou une levure sans phosphate suffit.',
  },
  {
    id: 'e202',
    name: 'Sorbate de potassium',
    code: 'E202',
    level: 'ultra',
    aliases: ['e202', 'e 202', 'sorbate de potassium', 'acide sorbique', 'e200'],
    whatItIs:
      'Un conservateur synthétique très répandu pour empêcher les moisissures ; généralement bien toléré mais révélateur d’un produit conçu pour durer des semaines.',
    whyAdded:
      'Il prolonge la conservation des pains de mie, fromages râpés, sauces et gâteaux emballés.',
    shelfTip:
      'Achetez le fromage en morceau à râper vous-même : c’est meilleur, moins cher et sans conservateur.',
  },

  // ======================================
  // INGRÉDIENTS COURANTS OU NATURELS (18)
  // ======================================
  {
    id: 'e330',
    name: 'Acide citrique',
    code: 'E330',
    level: 'courant',
    aliases: ['e330', 'e 330', 'acide citrique'],
    whatItIs:
      'Un acide naturel présent dans le citron et les agrumes (produit aujourd’hui par fermentation). Il est sans danger pour la santé.',
    whyAdded:
      'Il équilibre l’acidité et aide à conserver naturellement les confitures, compotes, conserves et boissons.',
    shelfTip:
      'Aucune inquiétude à avoir face au E330, même s’il peut irriter un peu les dents dans les bonbons très acides.',
  },
  {
    id: 'e300',
    name: 'Acide ascorbique (Vitamine C)',
    code: 'E300',
    level: 'courant',
    aliases: ['e300', 'e 300', 'acide ascorbique', 'vitamine c'],
    whatItIs:
      'C’est tout simplement de la vitamine C pure, sans aucun risque pour la santé.',
    whyAdded:
      'Elle empêche les fruits coupés, compotes, jus et pains de brunir ou de s’oxyder au contact de l’air.',
    shelfTip:
      'Ingrédient rassurant : le nom chimique « acide ascorbique » fait souvent peur à tort.',
  },
  {
    id: 'e322',
    name: 'Lécithine (de tournesol ou de soja)',
    code: 'E322',
    level: 'courant',
    aliases: ['e322', 'e 322', 'lecithine', 'lecithine de soja', 'lecithine de tournesol'],
    whatItIs:
      'Un corps gras naturel extrait de graines (tournesol, colza ou soja), généralement bien toléré.',
    whyAdded:
      'Il aide le cacao et le beurre de cacao à bien se mélanger dans le chocolat ou les poudres chocolatées.',
    shelfTip:
      'La lécithine de tournesol ou de colza bio est à privilégier sur celle de soja, et les meilleurs chocolats s’en passent même complètement.',
  },
  {
    id: 'e440',
    name: 'Pectine',
    code: 'E440',
    level: 'courant',
    aliases: ['e440', 'e 440', 'pectine', 'pectines', 'pectine de fruits'],
    whatItIs:
      'Une fibre naturelle extraite des pommes ou des agrumes, exactement celle qui fait prendre les confitures maison.',
    whyAdded:
      'Elle gélifie naturellement les confitures, gelées et compotes sans gélatine animale.',
    shelfTip:
      'Ingrédient simple et naturel : aucune raison de l’éviter.',
  },
  {
    id: 'e500',
    name: 'Bicarbonate de sodium (poudre à lever)',
    code: 'E500',
    level: 'courant',
    aliases: ['e500', 'e 500', 'bicarbonate', 'bicarbonate de sodium', 'carbonates de sodium', 'poudre a lever'],
    whatItIs:
      'Le bicarbonate alimentaire que tout le monde connaît en cuisine, totalement inoffensif.',
    whyAdded:
      'Il fait lever naturellement les gâteaux, biscuits et pains rapides à la cuisson.',
    shelfTip:
      'Ingrédient courant de placard, sans aucun souci.',
  },
  {
    id: 'e406',
    name: 'Agar-agar',
    code: 'E406',
    level: 'courant',
    aliases: ['e406', 'e 406', 'agar-agar', 'agar agar'],
    whatItIs:
      'Un gélifiant végétal naturel issu d’algues rouges séchées, très riche en fibres douces.',
    whyAdded:
      'Il remplace la gélatine animale dans les flans, confitures et desserts végétaux.',
    shelfTip:
      'Très bon ingrédient naturel, couramment utilisé en cuisine familiale.',
  },
  {
    id: 'e306',
    name: 'Tocophérols (Vitamine E)',
    code: 'E306',
    level: 'courant',
    aliases: ['e306', 'e 306', 'tocopherols', 'extrait riche en tocopherols', 'vitamine e'],
    whatItIs:
      'De la vitamine E naturelle extraite d’huiles végétales, totalement sûre.',
    whyAdded:
      'Elle protège naturellement les huiles et biscuits du rancissement, à la place des antioxydants chimiques.',
    shelfTip:
      'C’est un très bon choix d’antioxydant sur une étiquette.',
  },
  {
    id: 'e160a',
    name: 'Bêta-carotène (Caroténoïdes)',
    code: 'E160a',
    level: 'courant',
    aliases: ['e160a', 'e 160a', 'beta-carotene', 'beta carotene', 'carotenoides'],
    whatItIs:
      'Le pigment naturel qui donne sa couleur orange aux carottes et abricots (précurseur de la vitamine A).',
    whyAdded:
      'Il colore doucement le beurre, certaines pâtes, boissons ou fromages sans colorant chimique.',
    shelfTip:
      'Sans danger, bien préférable aux colorants synthétiques jaunes ou oranges.',
  },
  {
    id: 'e160c',
    name: 'Extrait de paprika',
    code: 'E160c',
    level: 'courant',
    aliases: ['e160c', 'e 160c', 'extrait de paprika', 'capsanthine'],
    whatItIs:
      'Un colorant naturel rouge-orangé issu tout simplement du poivron rouge doux séché.',
    whyAdded:
      'Il colore naturellement certaines sauces, fromages et charcuteries.',
    shelfTip:
      'Ingrédient naturel sans problème particulier.',
  },
  {
    id: 'e162',
    name: 'Rouge de betterave',
    code: 'E162',
    level: 'courant',
    aliases: ['e162', 'e 162', 'rouge de betterave', 'extrait de betterave', 'jus de betterave'],
    whatItIs:
      'Le jus concentré de la betterave rouge, un colorant végétal 100 % naturel.',
    whyAdded:
      'Il donne une teinte rosée aux yaourts, glaces, soupes ou steaks végétaux.',
    shelfTip:
      'Totalement sûr ; vérifiez simplement qu’il ne sert pas à cacher l’absence de vrais fruits.',
  },
  {
    id: 'e100',
    name: 'Curcumine (Curcuma)',
    code: 'E100',
    level: 'courant',
    aliases: ['e100', 'e 100', 'curcumine', 'extrait de curcuma'],
    whatItIs:
      'Le pigment jaune naturel de l’épice curcuma, sans danger alimentaire.',
    whyAdded:
      'Il colore naturellement la moutarde, le riz, les sauces et les biscuits.',
    shelfTip:
      'Une excellente alternative naturelle aux colorants jaunes de synthèse.',
  },
  {
    id: 'e270',
    name: 'Acide lactique',
    code: 'E270',
    level: 'courant',
    aliases: ['e270', 'e 270', 'acide lactique'],
    whatItIs:
      'Un acide naturel produit lors de la fermentation du yaourt, de la choucroute ou du levain (et sans lactose malgré son nom).',
    whyAdded:
      'Il stabilise l’acidité des olives, cornichons, pains ou produits frais.',
    shelfTip:
      'Ingrédient courant et bien toléré, y compris par les personnes qui digèrent mal le lait.',
  },
  {
    id: 'e170',
    name: 'Carbonate de calcium',
    code: 'E170',
    level: 'courant',
    aliases: ['e170', 'e 170', 'carbonate de calcium'],
    whatItIs:
      'Un minéral naturel très courant (le calcium de la craie alimentaire), sans danger.',
    whyAdded:
      'Il sert à enrichir en calcium les boissons végétales (avoine, amande, soja) ou à réguler l’acidité.',
    shelfTip:
      'Rassurant : utile dans les boissons végétales nature sans sucre ajouté.',
  },
  {
    id: 'ferments-lactiques',
    name: 'Ferments lactiques',
    level: 'courant',
    aliases: ['ferments lactiques', 'ferments'],
    whatItIs:
      'De bonnes bactéries naturelles qui transforment le lait en yaourt ou en fromage.',
    whyAdded:
      'Elles sont indispensables à la fabrication traditionnelle des yaourts, kéfirs et fromages.',
    shelfTip:
      'Un vrai yaourt nature n’a besoin que de deux lignes : lait et ferments lactiques.',
  },
  {
    id: 'levain-naturel',
    name: 'Levain naturel',
    level: 'courant',
    aliases: ['levain', 'levain naturel', 'levain de ble', 'levain de seigle'],
    whatItIs:
      'Un mélange fermenté d’eau et de farine qui rend le pain plus digeste, plus savoureux et meilleur pour l’assimilation des minéraux.',
    whyAdded:
      'Il fait lever la pâte lentement et améliore la conservation naturelle du pain.',
    shelfTip:
      'Privilégiez le pain au levain naturel chez le boulanger plutôt que le pain de mie emballé.',
  },
  {
    id: 'e392',
    name: 'Extrait de romarin',
    code: 'E392',
    level: 'courant',
    aliases: ['e392', 'e 392', 'extrait de romarin', 'extraits de romarin'],
    whatItIs:
      'Un antioxydant naturel extrait des feuilles de romarin.',
    whyAdded:
      'Il évite aux huiles, charcuteries ou biscuits de rancir sans recourir aux additifs chimiques.',
    shelfTip:
      'Un bon signe d’effort de formulation plus propre.',
  },
  {
    id: 'huile-olive',
    name: 'Huile d’olive vierge extra',
    level: 'courant',
    aliases: ['huile d olive', "huile d'olive", 'huile dolive vierge extra'],
    whatItIs:
      'Une huile pressée à froid, riche en bons acides gras mono-insaturés et en antioxydants protecteurs.',
    whyAdded:
      'Elle apporte du goût et remplace avantageusement les huiles raffinées de palme ou de tournesol bas de gamme.',
    shelfTip:
      'Un vrai gage de qualité quand elle apparaît comme matière grasse principale.',
  },
  {
    id: 'beurre-creme',
    name: 'Beurre ou crème fraîche',
    level: 'courant',
    aliases: ['beurre', 'beurre patissier', 'creme fraiche'],
    whatItIs:
      'Des matières grasses laitières traditionnelles et peu transformées, contrairement aux huiles raffinées ou hydrogénées.',
    whyAdded:
      'Elles apportent un vrai goût de cuisine maison dans les biscuits, pâtisseries et sauces.',
    shelfTip:
      'En quantité raisonnable, un biscuit « pur beurre » vaut bien mieux qu’un biscuit à l’huile de palme.',
  },
];

export interface AnalysisResult {
  matches: IngredientEntry[];
  counts: {
    eviter: number;
    ultra: number;
    courant: number;
  };
  totalIngredientsCount: number;
  parsedTokens: string[];
  unknownTokens: string[];
}

export function splitIngredientList(raw: string): string[] {
  const cleaned = raw.replace(/\r?\n/g, ', ').trim();
  if (!cleaned) return [];

  const tokens: string[] = [];
  let current = '';
  let depth = 0;

  for (let i = 0; i < cleaned.length; i++) {
    const ch = cleaned[i];
    if (ch === '(' || ch === '[') {
      depth++;
      current += ch;
    } else if (ch === ')' || ch === ']') {
      depth = Math.max(0, depth - 1);
      current += ch;
    } else if ((ch === ',' || ch === ';') && depth === 0) {
      const trimmed = current.trim().replace(/\.$/, '').trim();
      if (trimmed) tokens.push(trimmed);
      current = '';
    } else {
      current += ch;
    }
  }

  const last = current.trim().replace(/\.$/, '').trim();
  if (last) tokens.push(last);
  return tokens;
}

/** Tolère « E-250 », « e 250 » et « œ ». */
function normalizeIngredient(text: string): string {
  return normalizeText(text)
    .replace(/œ/g, 'oe')
    .replace(/\be[\s.-]*(?=\d{3,4})/g, 'e');
}

function escapeRegExp(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export function analyzeIngredientsText(rawText: string): AnalysisResult {
  const normalizedFull = normalizeText(rawText);
  if (!normalizedFull) {
    return {
      matches: [],
      counts: { eviter: 0, ultra: 0, courant: 0 },
      totalIngredientsCount: 0,
      parsedTokens: [],
      unknownTokens: [],
    };
  }

  const matches: IngredientEntry[] = [];
  const matchedIds = new Set<string>();

  // Les expressions les plus longues d'abord, puis effacées du texte : « sirop de glucose-fructose »
  // ne doit pas être compté une seconde fois comme « sirop de glucose ».
  const aliasList = INGREDIENTS_DB.flatMap((entry) =>
    entry.aliases.map((alias) => ({ entry, alias: normalizeIngredient(alias) }))
  )
    .filter((x) => x.alias)
    .sort((x, y) => y.alias.length - x.alias.length);

  let remaining = normalizeIngredient(rawText);
  for (const { entry, alias } of aliasList) {
    const pattern = new RegExp(`(^|[^a-z0-9])${escapeRegExp(alias)}(?=$|[^a-z0-9])`, 'g');
    if (!pattern.test(remaining)) continue;
    remaining = remaining.replace(pattern, '$1|');
    if (!matchedIds.has(entry.id)) {
      matchedIds.add(entry.id);
      matches.push(entry);
    }
  }

  // Sort: eviter first, then ultra, then courant
  const order: Record<IngredientLevel, number> = { eviter: 0, ultra: 1, courant: 2 };
  matches.sort((a, b) => order[a.level] - order[b.level]);

  const parsedTokens = splitIngredientList(rawText);

  // Common everyday pantry basics not flagged as "unknown"
  const everydayBasics = [
    'eau',
    'sel',
    'sucre',
    'farine',
    'lait',
    'oeuf',
    'oeufs',
    'porc',
    'boeuf',
    'poulet',
    'tomate',
    'tomates',
    'cacao',
    'huile de colza',
    'huile de tournesol',
    'poivre',
    'oignon',
    'ail',
    'jambon',
    'ble',
    'riz',
    'pomme',
    'vitamines',
    'vitamine',
  ];

  const unknownTokens = parsedTokens.filter((token) => {
    const normToken = normalizeIngredient(token);
    if (normToken.length < 3) return false;
    const hitInDb = matches.some((entry) =>
      entry.aliases.some((alias) => {
        const na = normalizeIngredient(alias);
        return new RegExp(`(^|[^a-z0-9])${escapeRegExp(na)}($|[^a-z0-9])`, 'i').test(normToken);
      })
    );
    if (hitInDb) return false;
    const isBasic = everydayBasics.some((b) => normToken.includes(b));
    return !isBasic;
  });

  return {
    matches,
    counts: {
      eviter: matches.filter((m) => m.level === 'eviter').length,
      ultra: matches.filter((m) => m.level === 'ultra').length,
      courant: matches.filter((m) => m.level === 'courant').length,
    },
    totalIngredientsCount: parsedTokens.length,
    parsedTokens,
    unknownTokens,
  };
}
