import { MenuCategory, MenuItem } from '../types';

export const MENU_CATEGORIES: { id: MenuCategory; label: string }[] = [
  { id: 'entrees', label: 'Entrées' },
  { id: 'plats', label: 'Plats Signatures' },
  { id: 'desserts', label: 'Desserts' },
  { id: 'boissons', label: 'Boissons' },
];

export const MENU_ITEMS: MenuItem[] = [
  // Entrées
  {
    id: 'veloute-homard',
    name: 'Velouté de Homard & Croûtons Dorés',
    category: 'entrees',
    description:
      'Bisque onctueuse longuement réduite, huile infusée à l’estragon, crème légère et croûtons dorés au beurre clarifié.',
    priceDzd: 2400,
    image: encodeURI('/images/dessert-fondant.jpg (3).jpg'),
    badge: 'Signature',
  },
  {
    id: 'noix-saint-jacques',
    name: 'Noix de Saint-Jacques Poêlées',
    category: 'entrees',
    description:
      'Noix de Saint-Jacques saisies à la minute, mousseline de panais à la vanille et éclats de noisettes torréfiées.',
    priceDzd: 2900,
    image: '/images/entree-saint-jacques.jpg.jpg',
    badge: 'Coup de cœur',
  },
  {
    id: 'burrata-pouilles',
    name: 'Burrata des Pouilles & Tomates Confites',
    category: 'entrees',
    description:
      'Burrata crémeuse des Pouilles, pesto de basilic frais, tomates anciennes confites et réduction de vinaigre balsamique.',
    priceDzd: 2100,
    image:
      'https://images.unsplash.com/photo-1566746875492-173c4b54ee96?auto=format&fit=crop&w=1000&q=85',
  },
  {
    id: 'veloute-potiron',
    name: 'Velouté de Potiron Rôtie & Noisettes',
    category: 'entrees',
    description:
      'Crème de potiron rôti au four, pointe de crème fraîche fouettée, graines torréfiées et éclats de noisettes.',
    priceDzd: 1600,
    image:
      'https://images.unsplash.com/photo-1695459003933-4a1b59009355?auto=format&fit=crop&w=1000&q=85',
  },

  // Plats Signatures
  {
    id: 'cotelettes-agneau',
    name: 'Côtelettes d’Agneau Grillées & Purée Maison',
    category: 'plats',
    description:
      'Côtelettes tendres saisies au feu de bois, jus corsé au romarin et purée maison veloutée au beurre demi-sel.',
    priceDzd: 4200,
    image: '/images/plat-agneau.jpg.jpg',
    badge: 'Signature',
  },
  {
    id: 'entrecote-grillee',
    name: 'Entrecôte Grillée & Frites Croustillantes',
    category: 'plats',
    description:
      'Pièce maturée grillée selon votre cuisson, beurre maître d’hôtel aux herbes fraîches et frites maison dorées.',
    priceDzd: 4600,
    image: '/images/plat-entrecote.jpg.jpg',
  },
  {
    id: 'tagliatelles-poulet',
    name: 'Tagliatelles au Poulet Croustillant, Sauce Crémeuse',
    category: 'plats',
    description:
      'Pâtes fraîches enrobées d’une crème réduite au parmesan affiné, suprême de poulet doré et poivre concassé.',
    priceDzd: 2800,
    image: '/images/entree-bisque.jpg.jpg',
  },
  {
    id: 'filet-boeuf-gratine',
    name: 'Filet de Bœuf Gratiné & Tagliatelles aux Champignons',
    category: 'plats',
    description:
      'Cœur de filet de bœuf nappé d’un gratin doré, servi avec tagliatelles fraîches et fricassée de champignons des bois.',
    priceDzd: 5200,
    image: '/images/plat-filet.jpg.jpg',
    imageClassName: 'object-cover object-bottom scale-125 origin-bottom',
    badge: 'Prestige',
  },
  {
    id: 'pave-saumon-risotto',
    name: 'Pavé de Saumon Rôti & Risotto au Safran',
    category: 'plats',
    description:
      'Saumon rôti sur peau croustillante, risotto crémeux infusé au safran et réduction balsamique aux herbes fraîches.',
    priceDzd: 4400,
    image:
      'https://images.unsplash.com/photo-1712334562767-5d366d0c40d9?auto=format&fit=crop&w=1000&q=85',
    badge: 'Signature',
  },
  {
    id: 'supreme-volaille-morilles',
    name: 'Suprême de Volaille Fermière aux Morilles',
    category: 'plats',
    description:
      'Suprême de volaille fermière doré au beurre, sauce veloutée aux morilles et champignons, purée maison onctueuse.',
    priceDzd: 3600,
    image:
      'https://images.unsplash.com/photo-1788462612914-44793f2980f2?auto=format&fit=crop&w=1000&q=85',
  },

  // Desserts
  {
    id: 'fondant-chocolat-glace',
    name: 'Fondant au Chocolat Noir & Glace Vanille',
    category: 'desserts',
    description:
      'Cœur coulant au chocolat noir intense 70%, accompagné d’une quenelle de glace artisanale à la vanille Bourbon.',
    priceDzd: 1400,
    image: encodeURI('/images/dessert-fondant.jpg (2).jpg'),
    badge: 'Signature',
  },
  {
    id: 'gateau-fondant-creme',
    name: 'Gâteau Fondant au Chocolat & Crème',
    category: 'desserts',
    description:
      'Texture aérienne et généreuse au cacao grand cru, couronnée d’une crème fouettée délicatement vanillée.',
    priceDzd: 1300,
    image: '/images/dessert-fondant.jpg.jpg',
  },
  {
    id: 'tiramisu-signature',
    name: 'Tiramisu Signature au Café & Cacao',
    category: 'desserts',
    description:
      'Crème mascarpone aérienne, biscuits imbibés d’espresso arabica corsé et voile généreux de cacao amer.',
    priceDzd: 1250,
    image:
      'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=1000&q=85',
    badge: 'Coup de cœur',
  },
  {
    id: 'tarte-fine-poires',
    name: 'Tarte Fine aux Poires & Caramel Beurre Salé',
    category: 'desserts',
    description:
      'Poires fondantes caramélisées sur pâte feuilletée croustillante, filet de caramel au beurre salé maison.',
    priceDzd: 1350,
    image:
      'https://images.unsplash.com/photo-1512398050999-49576a8dac80?auto=format&fit=crop&w=1000&q=85',
  },

  // Boissons & Mocktails
  {
    id: 'virgin-mojito-romarin',
    name: 'Virgin Mojito Romarin & Citron Vert',
    category: 'boissons',
    description:
      'Citron vert pressé, menthe fraîche, sirop de romarin maison et eau pétillante finement glacée.',
    priceDzd: 950,
    image:
      'https://images.unsplash.com/photo-1551538827-9c037cb4f32a?auto=format&fit=crop&w=1000&q=85',
  },
  {
    id: 'infusion-hibiscus',
    name: 'Infusion Glacée Hibiscus & Fruits Rouges',
    category: 'boissons',
    description:
      'Fleurs d’hibiscus infusées à froid, note acidulée de fruits rouges et zeste de citron jaune.',
    priceDzd: 900,
    image:
      'https://images.unsplash.com/photo-1781229851767-82d888cc73b2?auto=format&fit=crop&w=1000&q=85',
  },
  {
    id: 'espresso-tonic',
    name: 'Espresso Tonic Signature',
    category: 'boissons',
    description:
      'Double espresso d’arabica sélectionné versé sur un tonic artisanal glacé, écorce d’orange brûlée.',
    priceDzd: 850,
    image:
      'https://images.unsplash.com/photo-1635967275212-5311474ffe5f?auto=format&fit=crop&w=1000&q=85',
    badge: 'Création',
  },
  {
    id: 'elixirs-agrumes-gingembre',
    name: 'Élixirs Agrumes, Miel & Gingembre',
    category: 'boissons',
    description:
      'Agrumes pressés, miel doré et gingembre frais infusé, sublimés d’un brin de romarin et d’une rondelle de citron vert.',
    priceDzd: 950,
    image:
      'https://images.unsplash.com/photo-1753838148598-88f5b67263dd?auto=format&fit=crop&w=1000&q=85',
    badge: 'Signature',
  },
];
