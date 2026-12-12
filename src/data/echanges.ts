export type SwapMoment = 'petit-dejeuner' | 'repas' | 'gouter' | 'apero';

export interface SwapAlternative {
  title: string;
  prepTime: string;
  budgetTip: string;
}

export interface SwapItem {
  id: string;
  craving: string;
  moment: SwapMoment;
  issue: string;
  alternatives: [SwapAlternative, SwapAlternative, SwapAlternative];
}

export const SWAP_MOMENTS: { id: SwapMoment | 'tous' | 'favoris'; label: string }[] = [
  { id: 'tous', label: 'Tous' },
  { id: 'petit-dejeuner', label: 'Petit-déjeuner' },
  { id: 'repas', label: 'Déjeuner / Dîner' },
  { id: 'gouter', label: 'Goûter' },
  { id: 'apero', label: 'Apéro' },
  { id: 'favoris', label: 'Mes favoris' },
];

export const SWAPS_DB: SwapItem[] = [
  // === PETIT-DÉJEUNER (6) ===
  {
    id: 'poudre-chocolatee',
    craving: 'Poudre chocolatée sucrée',
    moment: 'petit-dejeuner',
    issue:
      'Ces poudres contiennent souvent 70 à 80 % de sucre blanc pour moins d’un quart de vrai cacao.',
    alternatives: [
      {
        title: '1 cuillère de vrai cacao pur non sucré + lait chaud + 1 petite cuillère de miel local',
        prepTime: '2 min',
        budgetTip: 'Une boîte de cacao pur dure 3 fois plus longtemps qu’une poudre sucrée.',
      },
      {
        title: '2 carrés de vrai chocolat noir fondu dans du lait tiède',
        prepTime: '3 min',
        budgetTip: 'Utilisez du chocolat pâtissier noir simple (cacao + sucre) bien moins cher au kilo.',
      },
      {
        title: 'Lait mixé avec une demi-banane bien mûre et du cacao pur (sucre naturel du fruit)',
        prepTime: '2 min',
        budgetTip: 'Idéal pour sauver les bananes tachetées sans rien gaspiller.',
      },
    ],
  },
  {
    id: 'cereales-soufflees',
    craving: 'Céréales soufflées ou fourrées du matin',
    moment: 'petit-dejeuner',
    issue:
      'Soufflées à haute température et très sucrées, elles provoquent un coup de fatigue dès 10 heures.',
    alternatives: [
      {
        title: 'Flocons d’avoine nature + yaourt ou lait + morceaux de pomme et pincée de cannelle',
        prepTime: '3 min',
        budgetTip: 'Environ 3 € le kilo contre 8 à 12 € pour les céréales en boîte.',
      },
      {
        title: 'Muesli maison express : flocons d’avoine, quelques noix ou noisettes et raisins secs',
        prepTime: '2 min',
        budgetTip: 'Préparez un grand bocal pour toute la semaine à prix mini.',
      },
      {
        title: 'Tranche de bon pain complet ou au levain avec un peu de beurre frais',
        prepTime: '2 min',
        budgetTip: 'Rassasie deux fois plus longtemps qu’un bol de céréales soufflées.',
      },
    ],
  },
  {
    id: 'pate-a-tartiner',
    craving: 'Pâte à tartiner chocolat-noisettes',
    moment: 'petit-dejeuner',
    issue:
      'La moitié du pot est souvent composée de sucre et d’huile de palme raffinée, avec très peu de noisettes.',
    alternatives: [
      {
        title: 'Purée de noisettes ou d’amandes 100 % avec un filet de miel ou un carré de chocolat noir',
        prepTime: '1 min',
        budgetTip: 'Très nourrissante : une fine couche suffit amplement sur la tartine.',
      },
      {
        title: '2 carrés de chocolat noir glissés dans du pain tout juste grillé pour qu’il fonde',
        prepTime: '2 min',
        budgetTip: 'Zéro huile ajoutée, vrai goût de chocolat et coût minuscule.',
      },
      {
        title: 'Banane écrasée à la fourchette saupoudrée d’un peu de cacao pur sur une tartine',
        prepTime: '2 min',
        budgetTip: 'Doux, crémeux et moins de 0,30 € la portion.',
      },
    ],
  },
  {
    id: 'pain-de-mie',
    craving: 'Pain de mie mou emballé',
    moment: 'petit-dejeuner',
    issue:
      'Souvent riche en sucres ajoutés, farine très raffinée, émulsifiants (E471) et conservateurs.',
    alternatives: [
      {
        title: 'Pain de campagne ou complet au levain acheté en boulangerie, tranché et congelé',
        prepTime: '2 min au grille-pain',
        budgetTip: 'Sortez uniquement les tranches du matin : toujours frais, zéro gaspillage.',
      },
      {
        title: 'Pain de seigle ou pain aux céréales simplement à base de farine, eau, levain et sel',
        prepTime: '1 min',
        budgetTip: 'Plus dense et rassasiant : on mange moins de tranches.',
      },
      {
        title: 'Crêpe simple maison (farine, œuf, lait) préparée en avance pour 2 ou 3 matins',
        prepTime: '5 min',
        budgetTip: 'Revient à quelques centimes la crêpe sans aucun additif.',
      },
    ],
  },
  {
    id: 'viennoiseries-emballees',
    craving: 'Viennoiseries emballées longue conservation',
    moment: 'petit-dejeuner',
    issue:
      'Contrairement à la boulangerie, les versions sous plastique cumulent souvent huile de palme, sirop de glucose et émulsifiants.',
    alternatives: [
      {
        title: 'Une vraie tranche de brioche pur beurre du boulanger le week-end',
        prepTime: '1 min',
        budgetTip: 'Mieux vaut en manger un peu moins souvent mais de vraie qualité.',
      },
      {
        title: 'Pain perdu express (pain rassis trempé dans un œuf battu + un peu de lait, doré à la poêle)',
        prepTime: '5 min',
        budgetTip: 'Anti-gaspi et délicieux avec du pain de la veille.',
      },
      {
        title: 'Tartine de fromage frais + fines rondelles de poire ou de pomme',
        prepTime: '3 min',
        budgetTip: 'Frais, économique et évite le pic de sucre du matin.',
      },
    ],
  },
  {
    id: 'jus-fruits-industriel',
    craving: 'Jus de fruits industriel en brique',
    moment: 'petit-dejeuner',
    issue:
      'Même « pur jus », un jus est privé des fibres du fruit et fait monter le sucre dans le sang presque aussi vite qu’un soda.',
    alternatives: [
      {
        title: 'Un fruit entier de saison (orange, clémentine, pomme, kiwi) + un grand verre d’eau',
        prepTime: '1 min',
        budgetTip: 'Moins cher au kilo que les jus en bouteille et bien plus rassasiant.',
      },
      {
        title: 'Un demi-citron pressé dans un verre d’eau fraîche ou tiède',
        prepTime: '1 min',
        budgetTip: 'Quelques centimes par verre, zéro sucre ajouté.',
      },
      {
        title: 'Infusion de fruits rouges ou verveine laissée refroidir en carafe au frigo',
        prepTime: '3 min',
        budgetTip: 'Très économique et parfumé sans aucune calorie sucrée.',
      },
    ],
  },

  // === GOÛTER (4) ===
  {
    id: 'biscuits-industriels',
    craving: 'Biscuits fourrés ou sablés industriels',
    moment: 'gouter',
    issue:
      'Souvent chargés en sirop de glucose-fructose, huile de palme, arômes et agents de texture.',
    alternatives: [
      {
        title: '1 pomme en quartiers avec 2 carrés de chocolat noir et quelques amandes ou noix',
        prepTime: '2 min',
        budgetTip: 'Les noix et amandes en vrac ou gros sachet reviennent moins cher que les biscuits.',
      },
      {
        title: 'Galettes express banane-avoine (1 banane écrasée + flocons d’avoine, 12 min au four)',
        prepTime: '5 min prépa',
        budgetTip: 'Seulement 2 ingrédients bruts, sans beurre ni sucre ajouté.',
      },
      {
        title: 'Biscuits simples « pur beurre » à moins de 5 ingrédients (farine, beurre, sucre, œufs, sel)',
        prepTime: '0 min',
        budgetTip: 'En dépannage, le filtre des 5 ingrédients évite tous les pièges.',
      },
    ],
  },
  {
    id: 'creme-dessert',
    craving: 'Crème dessert au chocolat ou vanille',
    moment: 'gouter',
    issue:
      'Ces petits pots cumulent souvent beaucoup de sucre, de l’amidon modifié et des gélifiants (carraghénanes E407).',
    alternatives: [
      {
        title: 'Fromage blanc nature mélangé à 1 cuillère de cacao pur et une pointe de miel',
        prepTime: '2 min',
        budgetTip: 'Le fromage blanc en grand pot de 1 kg coûte deux fois moins cher au kilo.',
      },
      {
        title: 'Compote de pommes sans sucre ajouté saupoudrée de cannelle et de noisettes concassées',
        prepTime: '1 min',
        budgetTip: 'Achetez la compote en grand bocal en verre plutôt qu’en gourdes individuelles.',
      },
      {
        title: 'Riz au lait maison tout simple (lait, riz rond, un peu de sucre et vanille)',
        prepTime: '15 min',
        budgetTip: 'Préparez 6 portions d’un coup pour un coût très doux.',
      },
    ],
  },
  {
    id: 'yaourt-fruits-sucre',
    craving: 'Yaourt aux fruits sucré',
    moment: 'gouter',
    issue:
      'Contient fréquemment 3 morceaux de sucre par pot pour seulement quelques pourcents de fruits et des arômes.',
    alternatives: [
      {
        title: 'Yaourt nature + poignée de fruits frais coupés ou fruits rouges surgelés décongelés',
        prepTime: '2 min',
        budgetTip: 'Les fruits rouges nature surgelés coûtent bien moins cher hors saison.',
      },
      {
        title: 'Yaourt nature + 1 petite cuillère de bonne confiture artisanale ou de compote',
        prepTime: '1 min',
        budgetTip: 'Vous dosez vous-même le sucre : souvent 2 fois moins que dans un pot industriel.',
      },
      {
        title: 'Yaourt nature + un peu de miel local et quelques éclats de noix',
        prepTime: '1 min',
        budgetTip: 'Les yaourts nature en lot de 8 ou 12 sont les plus économiques du rayon.',
      },
    ],
  },
  {
    id: 'soda',
    craving: 'Soda ou boisson sucrée gazeuse',
    moment: 'gouter',
    issue:
      'Une simple canette apporte l’équivalent de 6 à 7 morceaux de sucre liquide (ou des édulcorants artificiels).',
    alternatives: [
      {
        title: 'Eau pétillante nature + rondelle de citron frais et feuilles de menthe',
        prepTime: '1 min',
        budgetTip: 'Eau pétillante en grande bouteille : moins de 0,40 € le litre.',
      },
      {
        title: 'Eau gazeuse + un petit trait (10 %) de vrai jus de pomme ou de raisin',
        prepTime: '1 min',
        budgetTip: 'Désaltérant et 5 fois moins sucré qu’un soda classique.',
      },
      {
        title: 'Thé glacé maison : 2 sachets de thé ou d’infusion infusés à froid toute la nuit avec un zeste d’orange',
        prepTime: '2 min',
        budgetTip: 'Quasiment gratuit et sans aucun additif.',
      },
    ],
  },

  // === DÉJEUNER / DÎNER (7) ===
  {
    id: 'pizza-surgelee',
    craving: 'Pizza surgelée',
    moment: 'repas',
    issue:
      'Souvent très salée, pauvre en vrais légumes et préparée avec des fromages fondus ou des amidons.',
    alternatives: [
      {
        title: 'Tartine chaude façon pizza : grande tranche de pain de campagne + coulis de tomate pur + vrai fromage + origan au four',
        prepTime: '8 min',
        budgetTip: 'Deux fois moins cher et prêt aussi vite qu’une pizza surgelée.',
      },
      {
        title: 'Pâte à pain du boulanger garnie de purée de tomate nature, champignons frais et mozzarella',
        prepTime: '12 min',
        budgetTip: 'Une boule de pâte coûte environ 1 € à 1,50 € chez le boulanger.',
      },
      {
        title: 'Omelette garnie façon méditerranéenne (œufs, tomates, herbes de Provence, un peu de fromage)',
        prepTime: '6 min',
        budgetTip: 'Riche en protéines et très économique.',
      },
    ],
  },
  {
    id: 'plat-prepare-micro-ondes',
    craving: 'Plat préparé micro-ondes',
    moment: 'repas',
    issue:
      'Souvent long en additifs (amidons modifiés, dextrose, arômes), trop salé et cher au kilo par rapport aux ingrédients réels.',
    alternatives: [
      {
        title: 'Lentilles françaises (sèches ou en bocal nature) réchauffées avec carottes, oignon, herbes et filet d’huile d’olive',
        prepTime: '10 à 15 min',
        budgetTip: 'Environ 1 € l’assiette complète et très nourrissante.',
      },
      {
        title: 'Sardines ou maquereaux nature/huile d’olive sur bon pain + salade verte ou tomates',
        prepTime: '3 min',
        budgetTip: 'Riche en oméga-3, prêt en 3 minutes et longue conservation au placard.',
      },
      {
        title: 'Poêlée de légumes surgelés nature (sans sauce) + 2 œufs au plat ou un peu de riz',
        prepTime: '10 min',
        budgetTip: 'Les légumes surgelés nature gardent leurs vitamines et évitent l’épluchage.',
      },
    ],
  },
  {
    id: 'charcuterie-nitrites',
    craving: 'Charcuterie courante aux nitrites',
    moment: 'repas',
    issue:
      'Les nitrites (E250) et nitrates (E251/E252) sont à limiter au quotidien pour protéger l’appareil digestif.',
    alternatives: [
      {
        title: 'Jambon sec artisanal simplement salé au sel marin (seulement 2 ingrédients : porc, sel)',
        prepTime: '1 min',
        budgetTip: 'Deux fines tranches suffisent grâce à son goût franc.',
      },
      {
        title: 'Rôti de porc ou blanc de poulet cuit maison et tranché froid pour 3 jours',
        prepTime: '10 min prépa',
        budgetTip: 'Bien moins cher au kilo que les barquettes de jambon tranché.',
      },
      {
        title: 'Rillettes express de sardines ou de maquereaux (poisson en boîte écrasé avec fromage frais et citron)',
        prepTime: '3 min',
        budgetTip: 'Délicieux sur du bon pain et excellent pour le cœur.',
      },
    ],
  },
  {
    id: 'steak-vegetal-ultra',
    craving: 'Steak végétal industriel',
    moment: 'repas',
    issue:
      'Beaucoup de galettes toutes prêtes sont fabriquées avec des poudres de protéines isolées, des gommes (E466) et des arômes.',
    alternatives: [
      {
        title: 'Poêlée de pois chiches en bocal rincés + épices douces (cumin, paprika) + épinards ou tomates',
        prepTime: '8 min',
        budgetTip: 'Trois fois moins cher au kilo qu’un steak végétal en barquette.',
      },
      {
        title: 'Lentilles corail cuites 10 min avec lait de coco ou purée de tomate et curry doux',
        prepTime: '12 min',
        budgetTip: 'Pas besoin de trempage, cuisson express et coût très bas.',
      },
      {
        title: 'Galette maison rapide : 1 boîte de haricots rouges écrasés + 1 œuf + flocons d’avoine + herbes, dorée à la poêle',
        prepTime: '10 min',
        budgetTip: 'Des ingrédients bruts du placard pour 4 galettes nourrissantes.',
      },
    ],
  },
  {
    id: 'soupe-sachet',
    craving: 'Soupe en sachet déshydratée',
    moment: 'repas',
    issue:
      'Souvent très salée, pauvre en légumes réels et riche en maltodextrine, amidon modifié et exhausteurs de goût.',
    alternatives: [
      {
        title: 'Soupe express aux légumes surgelés nature (poireaux, courgettes, carottes) cuits 15 min et mixés',
        prepTime: '15 min',
        budgetTip: 'Zéro épluchage et 4 vrais bols pour moins de 2 €.',
      },
      {
        title: 'Soupe en bocal de verre courte en ingrédients (uniquement légumes, eau, sel, éventuellement huile d’olive)',
        prepTime: '3 min',
        budgetTip: 'Lisez l’étiquette : certaines briques simples ne contiennent aucun additif.',
      },
      {
        title: 'Bouillon clair maison avec un oignon, une carotte, un poireau, des herbes et de petites pâtes',
        prepTime: '15 min',
        budgetTip: 'Réconfortant, hydratant et très léger le soir.',
      },
    ],
  },
  {
    id: 'sauce-tomate-sucree',
    craving: 'Sauce tomate sucrée en bocal',
    moment: 'repas',
    issue:
      'Beaucoup de sauces cuisinées industrielles ajoutent du sucre, de l’amidon modifié et des huiles raffinées.',
    alternatives: [
      {
        title: 'Coulis ou purée de tomates nature (100 % tomates) réchauffé avec huile d’olive, ail et basilic',
        prepTime: '4 min',
        budgetTip: 'La bouteille en verre de passata nature est moins chère et plus saine.',
      },
      {
        title: 'Tomates pelées en conserve écrasées à la fourchette + pincée d’herbes de Provence',
        prepTime: '5 min',
        budgetTip: 'Vérifiez simplement « tomates, jus de tomates » sur la boîte.',
      },
      {
        title: 'Filet d’huile d’olive + ail doux + persil frais ou parmesan râpé directement sur les pâtes',
        prepTime: '2 min',
        budgetTip: 'Simple, savoureux et prêt le temps de cuire les pâtes.',
      },
    ],
  },
  {
    id: 'nuggets-panes',
    craving: 'Nuggets ou poissons panés industriels',
    moment: 'repas',
    issue:
      'La panure absorbe des huiles raffinées et la chair est souvent reconstituée avec de l’eau, de l’amidon et des phosphates.',
    alternatives: [
      {
        title: 'Aiguillettes de vrai filet de poulet ou de colin roulées dans un peu de chapelure simple et dorées à la poêle',
        prepTime: '10 min',
        budgetTip: 'Vous payez du vrai poisson ou de la vraie volaille, pas de la panure à l’eau.',
      },
      {
        title: 'Filet de maquereau ou de lieu noir surgelé nature cuit au four avec citron et huile d’olive',
        prepTime: '12 min',
        budgetTip: 'Le poisson blanc surgelé nature est très abordable toute l’année.',
      },
      {
        title: 'Œufs brouillés ou omelette aux herbes avec une belle assiette de légumes',
        prepTime: '5 min',
        budgetTip: 'Une des sources de protéines de qualité les moins chères.',
      },
    ],
  },

  // === APÉRO (1) ===
  {
    id: 'chips-snacks',
    craving: 'Chips et biscuits soufflés apéritifs',
    moment: 'apero',
    issue:
      'Très salés, frits dans des huiles raffinées et souvent aromatisés artificiellement (glutamate, arômes de fumée).',
    alternatives: [
      {
        title: 'Pois chiches égouttés, rôtis 20 min au four avec huile d’olive, paprika et une pincée de sel',
        prepTime: '5 min prépa',
        budgetTip: 'Un bocal de pois chiches donne un grand bol croquant pour moins de 1 €.',
      },
      {
        title: 'Poignée d’amandes, noix ou noisettes nature (non salées) + olives peu salées',
        prepTime: '1 min',
        budgetTip: 'Rassasiant : on en mange naturellement une portion raisonnable.',
      },
      {
        title: 'Bâtonnets de carottes, radis ou concombre avec une sauce fromage blanc, citron et ciboulette (ou foie de morue sur pain)',
        prepTime: '4 min',
        budgetTip: 'Frais, coloré et apprécié de tous les âges.',
      },
    ],
  },
];
