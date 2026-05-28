import { MenuItem, RestaurantTable, GeekReview } from '../types';

export const MENU_ITEMS: MenuItem[] = [
  // --- STARTERS ---
  {
    id: 'starter-ddos',
    name: "DDoS Platter (Dégustation d'Entrées)",
    description: "Une avalanche d'amuse-bouches croustillants en rafale. Idéal à partager pour saturer la bande passante de votre table.",
    category: 'starters',
    price: 18,
    tags: ['Partage', 'Populaire', 'Épicé'],
    prepTime: 12,
    techMetaphor: "Surcharge le système gustatif par de multiples paquets de saveurs envoyés simultanément.",
    healthIndicators: { difficulty: 2 }
  },
  {
    id: 'starter-bruteforce',
    name: "Brute-Force Bruschetta",
    description: "Tranches de pain de campagne frottées vigoureusement à l'ail noir, tomates fraîches concassées et réduction de balsamique.",
    category: 'starters',
    price: 11,
    tags: ['Végétarien', 'Ail noir'],
    prepTime: 8,
    techMetaphor: "Tente toutes les combinaisons d'ingrédients jusqu'à ce que la barrière des saveurs cède.",
    healthIndicators: { isVegan: true, isGlutenFree: false, difficulty: 1 }
  },
  {
    id: 'starter-vpn',
    name: "VPN Roll (Rouleaux Sécurisés)",
    description: "Rouleaux de printemps croustillants à l'avocat et crevettes sautées, enveloppés d'une couche protectrice de feuille de riz.",
    category: 'starters',
    price: 13,
    tags: ['Frais', 'Sans-Gluten'],
    prepTime: 10,
    techMetaphor: "Chiffre vos ingrédients préférés dans un tunnel de fraîcheur impénétrable de bout en bout.",
    healthIndicators: { isGlutenFree: true, difficulty: 3 }
  },
  {
    id: 'starter-phishing',
    name: "Phishing Carpaccio de Saumon",
    description: "Fines tranches de saumon frais marinées au yuzu, masquant subtilement un piège d'huile piquante au piment d'Espelette.",
    category: 'starters',
    price: 14,
    tags: ['Cru', 'Agrumes'],
    prepTime: 8,
    techMetaphor: "Un leurre d'apparence inoffensive qui vous appâte avec élégance avant de révéler son mordant.",
    healthIndicators: { isGlutenFree: true, difficulty: 2 }
  },

  // --- MAINS ---
  {
    id: 'main-bufferoverflow',
    name: "Buffer Overflow Burger",
    description: "Un burger triple-steak d'Angus débordant de cheddar coulant, oignons caramélisés et bacon croustillant, servi avec sa cascade de frites.",
    category: 'mains',
    price: 24,
    tags: ['Gros Volume', 'Recommandé'],
    prepTime: 15,
    techMetaphor: "Sature l'espace disponible de votre estomac. Le tas déborde sur l'assiette (le buffer de frites).",
    healthIndicators: { difficulty: 3 }
  },
  {
    id: 'main-sqlinjection',
    name: "SQL Injection Stew",
    description: "Mijoté de bœuf Angus traditionnel ultra-fondant, livré avec une seringue d'injection d'un jus corsé infusé à la truffe noire.",
    category: 'mains',
    price: 28,
    tags: ['Signature', 'Interactif'],
    prepTime: 18,
    techMetaphor: "Permet d'injecter du code gustatif malveillant (le jus de truffe) directement au cœur de la base de données (la viande).",
    healthIndicators: { isGlutenFree: true, difficulty: 4 }
  },
  {
    id: 'main-rootaccess',
    name: "Root Access Ribs",
    description: "Travers de porc caramélisés pendant 12 heures au feu de bois avec sirop d'érable et épices fumées. La viande s'effondre sans résistance.",
    category: 'mains',
    price: 26,
    tags: ['Fumé', 'Tendre'],
    prepTime: 14,
    techMetaphor: "Prenez le contrôle total de l'assiette avec des privilèges super-utilisateur. Aucun os ne résiste.",
    healthIndicators: { isGlutenFree: true, difficulty: 2 }
  },
  {
    id: 'main-kernelpanic',
    name: "Kernel Panic Pasta",
    description: "Pennes fraîches sautées dans une sauce épicée de tomates confites, piment Calabrais de niveau 4, pecorino romano et basilic frais.",
    category: 'mains',
    price: 19,
    tags: ['Très Épicé', 'Végétarien'],
    prepTime: 12,
    techMetaphor: "Provoque un crash système thermique immédiat au niveau de vos récepteurs de piment. Un arrêt d'urgence s'impose !",
    healthIndicators: { isVegan: false, isGlutenFree: false, difficulty: 5 }
  },
  {
    id: 'main-forkbomb',
    name: "Fork Bomb Falafel",
    description: "Falafels maison maison croustillants servis sur une spirale infinie d'houmous aux herbes, herbes fraîches, graines de sésame et pain pita.",
    category: 'mains',
    price: 18,
    tags: ['Vegan', 'Sain'],
    prepTime: 10,
    techMetaphor: "Se réplique indéfiniment. Chaque bouchée de falafel croustillante appelle une nouvelle cuillère de houmous.",
    healthIndicators: { isVegan: true, isGlutenFree: false, difficulty: 3 }
  },

  // --- DESSERTS ---
  {
    id: 'dessert-syntaxsugar',
    name: "Syntax Sugar Tart",
    description: "Tartelette de fruits de saison revisitée avec une coque sablée au cacao et des éclats d'un dôme de sucre soufflé ultra-brillant.",
    category: 'desserts',
    price: 10,
    tags: ['Fruité', 'Esthétique'],
    prepTime: 9,
    techMetaphor: "L'enrobage agréable qui rend la structure du code (et des calories) merveilleuse à consommer.",
    healthIndicators: { difficulty: 2 }
  },
  {
    id: 'dessert-stackoverflow',
    name: "Chocolate Stack Overflow",
    description: "Moelleux au chocolat noir intense au cœur coulant, surmonté d'une pile vertigineuse de crème glacée à la vanille bourbon.",
    category: 'desserts',
    price: 12,
    tags: ['Gourmand', 'Chaud-Froid'],
    prepTime: 11,
    techMetaphor: "Une récursion gourmande infinie de chocolat qui finit par dépasser les limites de la mémoire physique de votre gourmandises.",
    healthIndicators: { difficulty: 3 }
  },
  {
    id: 'dessert-cookies',
    name: "Cookies Session Hijacking",
    description: "Cookie géant tiède truffé de pépites de chocolat blanc et noir croquantes, nappé d'une sauce caramel au beurre salé volée à la cuisine.",
    category: 'desserts',
    price: 9,
    tags: ['Gourmand', 'Chocolat'],
    prepTime: 6,
    techMetaphor: "Vole immédiatement l'exclusivité de votre session cognitive avec ses jetons de caramel collants.",
    healthIndicators: { difficulty: 1 }
  },

  // --- DRINKS ---
  {
    id: 'drink-404',
    name: "Cocktail 404 (Not Found)",
    description: "Un cocktail énigmatique translucide, frais et pétillant. Livré avec sa fiole de sérum d'agrumes magique qui change instantanément la couleur et le goût.",
    category: 'drinks',
    price: 14,
    tags: ['Alcool', 'Expérimental'],
    prepTime: 5,
    techMetaphor: "La ressource finale n'est jamais celle qu'on attend. Rendu dynamique suite à la compilation.",
    healthIndicators: { difficulty: 3 }
  },
  {
    id: 'drink-terminal',
    name: "Terminal Tonic fluorescent",
    description: "Gin premium infusé aux zestes de citron vert, baie de genièvre, et un tonic spécial riche en quinine qui brille d'un bleu magique sous les néons UV du restaurant.",
    category: 'drinks',
    price: 13,
    tags: ['Alcool', 'Lumineux'],
    prepTime: 4,
    techMetaphor: "Une ligne de commande liquide rafraîchissante qui illumine votre terminal intérieur.",
    healthIndicators: { difficulty: 2 }
  },
  {
    id: 'drink-binary',
    name: "Binary Beer Craft IPA",
    description: "Une bière artisanale IPA locale, brassée avec du houblon Chinook et Citra. Fraîche, extrêmement fruitée et amère juste ce qu'il faut.",
    category: 'drinks',
    price: 8,
    tags: ['Bière', 'Zéro-Déchet'],
    prepTime: 3,
    techMetaphor: "Composée uniquement de 0 (eau pure) et de 1 (houblon de choix). Pas de compromis.",
    healthIndicators: { difficulty: 1 }
  }
];

export const RESTAURANT_TABLES: RestaurantTable[] = [
  // Zone: Mainframe Hub (Center of the action, server racks nearby)
  { id: 't1', name: 'Terminal Mainframe 01', seats: 2, x: 25, y: 30, isRound: true, zone: 'Mainframe Hub', status: 'available' },
  { id: 't2', name: 'Terminal Mainframe 02', seats: 4, x: 45, y: 30, isRound: false, zone: 'Mainframe Hub', status: 'occupied' },
  { id: 't3', name: 'Terminal Mainframe 03', seats: 2, x: 65, y: 30, isRound: true, zone: 'Mainframe Hub', status: 'available' },

  // Zone: The Sandbox (Casual couches and high desks in private corner)
  { id: 't4', name: 'Sandbox Cabin 04', seats: 6, x: 15, y: 65, isRound: false, zone: 'The Sandbox', status: 'available' },
  { id: 't5', name: 'Sandbox Table 05', seats: 2, x: 35, y: 65, isRound: true, zone: 'The Sandbox', status: 'available' },

  // Zone: SSH Tunnel Booth (Intimate, soundproof and completely isolated)
  { id: 't6', name: 'SSH Tunnel 06 (Privé)', seats: 2, x: 55, y: 65, isRound: false, zone: 'SSH Tunnel Booth', status: 'available' },
  { id: 't7', name: 'SSH Tunnel 07 (Privé)', seats: 4, x: 75, y: 65, isRound: false, zone: 'SSH Tunnel Booth', status: 'occupied' },

  // Zone: Fiber Optic Lounge (Elegant bar seats with custom light effects)
  { id: 't8', name: 'Console Fibre A', seats: 1, x: 90, y: 25, isRound: true, zone: 'Fiber Optic Lounge', status: 'available' },
  { id: 't9', name: 'Console Fibre B', seats: 1, x: 90, y: 40, isRound: true, zone: 'Fiber Optic Lounge', status: 'available' },
  { id: 't10', name: 'Console Fibre C', seats: 1, x: 90, y: 55, isRound: true, zone: 'Fiber Optic Lounge', status: 'occupied' },
  { id: 't11', name: 'Console Fibre D', seats: 1, x: 90, y: 70, isRound: true, zone: 'Fiber Optic Lounge', status: 'available' },
];

export const GEEK_REVIEWS: GeekReview[] = [
  {
    id: 'rev-linus',
    author: 'Linus T.',
    role: 'Créateur de Git & OS Rebel',
    avatarSeed: 'linus',
    rating: 5,
    comment: "Aucun bug constaté. Les Root Access Ribs s'effondrent comme un dépôt Git parfaitement mergé. Le serveur gère la charge réseau à la perfection. Aucune fuite de mémoire à la fin du repas.",
    techStack: ['Linux', 'C', 'Git'],
    date: 'Hier, 21:04'
  },
  {
    id: 'rev-ada',
    author: 'Ada L.',
    role: 'Pionnière de l\'Algorithme',
    avatarSeed: 'ada',
    rating: 5,
    comment: "La structure de la table Sandbox 4 est idéalement récursive. On y mange dans une logique mathématique somptueuse. Les desserts Syntax Sugar sont un chef-d'œuvre de compilation.",
    techStack: ['Analytical Engine', 'Loops', 'Ada'],
    date: 'Il y a 3 jours'
  },
  {
    id: 'rev-guido',
    author: 'Guido V.',
    role: 'Dictateur Bénévole à Vie (Python)',
    avatarSeed: 'guido',
    rating: 4.8,
    comment: "C'est propre, indentation parfaite des chaises et des tables. Pas d'accolades inutiles dans le décor, juste du minimalisme pur. Le SQL Injection Stew est magnifiquement injecté sans faille de sécurité.",
    techStack: ['Python', 'Django', 'C-Python'],
    date: 'Le week-end dernier'
  },
  {
    id: 'rev-mr-robot',
    author: 'Elliot Alderson',
    role: 'Ingénieur en Cyber-sécurité',
    avatarSeed: 'elliot',
    rating: 5,
    comment: "Le Cocktail 404 m'a permis d'éviter un crash cognitif majeur. L'ambiance tamisée et l'absence totale de trackers publicitaires physiques me rassurent au plus haut point. Je reviens chaque fois après un hack nocturne.",
    techStack: ['Kali Linux', 'Rust', 'Exploitation'],
    date: '12-05-2026'
  }
];
