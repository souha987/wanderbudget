export interface ExperienceCatalogue {
  id?: string;
  titre: string;
  lieu: string;
  quartier: string;
  prixUnitaireTND: number;
  categorie?: string; // 'MUSEE' | 'MONUMENT' | 'PARC' | 'LOISIRS' | 'EXCURSION'
  selectionne?: boolean;
  nbParticipants?: number;
}

export interface CategorieExperience {
  code: string;
  nom: string;
  icone: string;
  description: string;
  couleurBg: string;
  couleurText: string;
}

export const CATEGORIES_EXPERIENCES: CategorieExperience[] = [
  { code: 'ALL', nom: 'Toutes les catégories', icone: 'bi-grid-fill', description: 'Toutes les activités réelles disponibles', couleurBg: '#0A192F', couleurText: '#FFFFFF' },
  { code: 'MUSEE', nom: 'Musées & Expos', icone: 'bi-bank', description: "Musées, galeries d'art et patrimoine culturel", couleurBg: '#EEF2FF', couleurText: '#4F46E5' },
  { code: 'MONUMENT', nom: 'Monuments & Histoire', icone: 'bi-building', description: 'Monuments, châteaux, temples et sites historiques', couleurBg: '#FEF3C7', couleurText: '#D97706' },
  { code: 'PARC', nom: 'Parcs & Nature', icone: 'bi-tree-fill', description: 'Parcs, jardins botaniques et panoramas', couleurBg: '#ECFDF5', couleurText: '#059669' },
  { code: 'LOISIRS', nom: 'Loisirs & Spectacles', icone: 'bi-ticket-perforated-fill', description: 'Spectacles, théâtres, cabarets et sensations', couleurBg: '#FAF5FF', couleurText: '#9333EA' },
  { code: 'EXCURSION', nom: 'Croisières & Excursions', icone: 'bi-compass-fill', description: 'Croisières, balades en bateau et day-trips', couleurBg: '#F0F9FF', couleurText: '#0284C7' }
];

export function determinerCategorie(titre: string, lieu: string = '', catInitiale?: string): string {
  if (catInitiale && catInitiale !== 'ALL' && catInitiale !== 'GASTRONOMIE' && catInitiale !== 'AUTRE') {
    return catInitiale;
  }
  const text = (titre + ' ' + (lieu || '')).toLowerCase();
  if (text.includes('croisi') || text.includes('bateau') || text.includes('ferry') || text.includes('safari') || text.includes('excursion') || text.includes('kayak') || text.includes('montgolfi') || text.includes('dune') || text.includes('volcan') || text.includes('day-trip') || text.includes('circuit')) {
    return 'EXCURSION';
  }
  if (text.includes('musée') || text.includes('museum') || text.includes('galerie') || text.includes('expo') || text.includes('louvre') || text.includes('prado') || text.includes('uffizi') || text.includes('van gogh') || text.includes('hermitage') || text.includes('rijksmuseum') || text.includes('moma') || text.includes('orangerie') || text.includes('bardo') || text.includes('bibliothèque') || text.includes('collection') || text.includes('fondation') || text.includes('carnavalet') || text.includes('rodin') || text.includes('picasso') || text.includes('cluny')) {
    return 'MUSEE';
  }
  if (text.includes('parc') || text.includes('jardin') || text.includes('forêt') || text.includes('nature') || text.includes('lac') || text.includes('cascade') || text.includes('plage') || text.includes('oasis') || text.includes('vondelpark') || text.includes('central park') || text.includes('güell') || text.includes('arashiyama') || text.includes('colline') || text.includes('promenade') || text.includes('belvédère') || text.includes('bois de')) {
    return 'PARC';
  }
  if (text.includes('spectacle') || text.includes('théâtre') || text.includes('opéra') || text.includes('danse') || text.includes('tango') || text.includes('bains') || text.includes('thermes') || text.includes('hammam') || text.includes('aquarium') || text.includes('sky tower') || text.includes('téléphérique') || text.includes('concert') || text.includes('tyrolienne') || text.includes('plongée') || text.includes('cinema') || text.includes('tivoli') || text.includes('onsen') || text.includes('spa') || text.includes('flamenco') || text.includes('cabaret') || text.includes('moulin rouge') || text.includes('karaoké') || text.includes('zoo') || text.includes('lumières') || text.includes('jazz')) {
    return 'LOISIRS';
  }
  return 'MONUMENT';
}

export interface DestinationItem {
  nom: string;
  pays: string;
  lat: number;
  lon: number;
  budgetDefaut: number;
  activites: ExperienceCatalogue[];
}
export const MONDE_DESTINATIONS: DestinationItem[] = [
  {
    nom: 'Amsterdam',
    pays: 'Pays-Bas',
    lat: 52.3676,
    lon: 4.9041,
    budgetDefaut: 4200,
    activites: [
      { titre: 'Croisière sur les canaux historiques', lieu: 'Canaux du centre', quartier: 'Grachtengordel', prixUnitaireTND: 65, categorie: 'EXCURSION' },
      { titre: 'Visite du Musée Van Gogh', lieu: 'Museumplein', quartier: 'Museumkwartier', prixUnitaireTND: 80, categorie: 'MUSEE' },
      { titre: 'Maison Anne Frank & Quartier Jordaan', lieu: 'Prinsengracht', quartier: 'Jordaan', prixUnitaireTND: 55, categorie: 'MONUMENT' },
      { titre: 'Balade à vélo et dégustation de gouda', lieu: 'Vondelpark', quartier: 'Oud-Zuid', prixUnitaireTND: 45, categorie: 'PARC' }
    ]
  },
  {
    nom: 'Athènes',
    pays: 'Grèce',
    lat: 37.9838,
    lon: 23.7275,
    budgetDefaut: 3200,
    activites: [
      { titre: 'Visite guidée de l\'Acropole & Parthénon', lieu: 'Acropole', quartier: 'Plaka', prixUnitaireTND: 75, categorie: 'LOISIRS' },
      { titre: 'Musée de l\'Acropole moderne', lieu: 'Dionysiou Areopagitou', quartier: 'Makrygianni', prixUnitaireTND: 50, categorie: 'MUSEE' },
      { titre: 'Dîner traditionnel Mezzés & musique Rebetiko', lieu: 'Taverne Plaka', quartier: 'Plaka / Anafiotika', prixUnitaireTND: 60, categorie: 'LOISIRS' },
      { titre: 'Coucher de soleil sur la Colline du Lycabette', lieu: 'Mont Lycabette', quartier: 'Kolonaki', prixUnitaireTND: 35, categorie: 'PARC' }
    ]
  },
  {
    nom: 'Auckland',
    pays: 'Nouvelle-Zélande',
    lat: -36.8485,
    lon: 174.7633,
    budgetDefaut: 6800,
    activites: [
      { titre: 'Montée à la Sky Tower & panorama 360°', lieu: 'Sky Tower', quartier: 'Central Business District', prixUnitaireTND: 85, categorie: 'MONUMENT' },
      { titre: 'Ferry vers l\'île de Waiheke & vignobles', lieu: 'Terminal Ferry', quartier: 'Waitemata Harbour', prixUnitaireTND: 110, categorie: 'EXCURSION' },
      { titre: 'Randonnée sur le volcan Mont Eden', lieu: 'Cratère Maungawhau', quartier: 'Mount Eden', prixUnitaireTND: 30, categorie: 'EXCURSION' }
    ]
  },
  {
    nom: 'Bali',
    pays: 'Indonésie',
    lat: -8.4095,
    lon: 115.1889,
    budgetDefaut: 3600,
    activites: [
      { titre: 'Visite des rizières en terrasse de Tegalalang', lieu: 'Tegalalang', quartier: 'Ubud Nord', prixUnitaireTND: 40, categorie: 'MONUMENT' },
      { titre: 'Temple d\'Uluwatu & Danse traditionnelle Kecak', lieu: 'Falaises d\'Uluwatu', quartier: 'Péninsule de Bukit', prixUnitaireTND: 55, categorie: 'LOISIRS' },
      { titre: 'Sanctuaire de la Forêt Sacrée des Singes', lieu: 'Monkey Forest', quartier: 'Ubud Centre', prixUnitaireTND: 35, categorie: 'PARC' },
      { titre: 'Cours de cuisine balinaise traditionnelle', lieu: 'Maison balinaise', quartier: 'Gianyar', prixUnitaireTND: 70, categorie: 'LOISIRS' }
    ]
  },
  {
    nom: 'Bangkok',
    pays: 'Thaïlande',
    lat: 13.7563,
    lon: 100.5018,
    budgetDefaut: 3100,
    activites: [
      { titre: 'Grand Palais & Temple du Bouddha d\'Émeraude', lieu: 'Grand Palais', quartier: 'Phra Nakhon', prixUnitaireTND: 65, categorie: 'MONUMENT' },
      { titre: 'Temple du Bouddha Couché (Wat Pho) & massage', lieu: 'Wat Pho', quartier: 'Rattanakosin', prixUnitaireTND: 45, categorie: 'MONUMENT' },
      { titre: 'Croisière fluviale en bateau longue-queue sur le Chao Phraya', lieu: 'Fleuve Chao Phraya', quartier: 'Thonburi', prixUnitaireTND: 50, categorie: 'EXCURSION' },
      { titre: 'Tour gastronomique de street food à Chinatown', lieu: 'Yaowarat Road', quartier: 'Chinatown', prixUnitaireTND: 40, categorie: 'LOISIRS' }
    ]
  },
  {
    nom: 'Barcelone',
    pays: 'Espagne',
    lat: 41.3879,
    lon: 2.1699,
    budgetDefaut: 3400,
    activites: [
      { titre: "Musée Picasso & Palais médiéval Berenguer", lieu: "Carrer de Montcada", quartier: "El Born", prixUnitaireTND: 65, categorie: 'MUSEE' },
      { titre: "Fondation Joan Miró & Art Moderne", lieu: "Parc de Montjuïc", quartier: "Sants-Montjuïc", prixUnitaireTND: 60, categorie: 'MUSEE' },
      { titre: "Basilique de la Sagrada Família & ascension des Tours", lieu: "Carrer de Mallorca", quartier: "Eixample", prixUnitaireTND: 95, categorie: 'MONUMENT' },
      { titre: "Casa Batlló & Casa Milà de Gaudí", lieu: "Passeig de Gràcia", quartier: "Eixample", prixUnitaireTND: 85, categorie: 'MONUMENT' },
      { titre: "Parc Güell monumental & vue sur Barcelone", lieu: "Parc Güell", quartier: "Gràcia", prixUnitaireTND: 45, categorie: 'PARC' },
      { titre: "Parc de la Ciutadella & Cascade monumentale", lieu: "Passeig de Picasso", quartier: "Ciutat Vella", prixUnitaireTND: 25, categorie: 'PARC' },
      { titre: "Tour des Tapas & dégustation au Marché de la Boqueria", lieu: "Mercat de la Boqueria", quartier: "Raval / Ramblas", prixUnitaireTND: 65, categorie: 'LOISIRS' },
      { titre: "Dîner Paella traditionnelle de fruits de mer à la Barceloneta", lieu: "Passeig de Joan de Borbó", quartier: "La Barceloneta", prixUnitaireTND: 75, categorie: 'LOISIRS' },
      { titre: "Soirée authentique Flamenco au Tablao Cordobés", lieu: "La Rambla", quartier: "Gòtic", prixUnitaireTND: 110, categorie: 'LOISIRS' },
      { titre: "Téléphérique du port de Montjuïc & château panoramique", lieu: "Montjuïc", quartier: "Sants-Montjuïc", prixUnitaireTND: 55, categorie: 'LOISIRS' },
      { titre: "Croisière en catamaran sur la côte méditerranéenne au coucher du soleil", lieu: "Port Vell", quartier: "Port Vell", prixUnitaireTND: 70, categorie: 'EXCURSION' },
      { titre: "Excursion d'une journée au monastère sacré de Montserrat", lieu: "Montagne de Montserrat", quartier: "Montserrat", prixUnitaireTND: 125, categorie: 'EXCURSION' }
    ]
  },
  {
    nom: 'Berlin',
    pays: 'Allemagne',
    lat: 52.5200,
    lon: 13.4050,
    budgetDefaut: 3700,
    activites: [
      { titre: 'Porte de Brandebourg & Mémorial de l\'Holocauste', lieu: 'Pariser Platz', quartier: 'Mitte', prixUnitaireTND: 35, categorie: 'MONUMENT' },
      { titre: 'Visite de l\'Île aux Musées (Pergame & Neues Museum)', lieu: 'Museumsinsel', quartier: 'Mitte', prixUnitaireTND: 70, categorie: 'MUSEE' },
      { titre: 'Parcours historique du Mur de Berlin & East Side Gallery', lieu: 'Mühlenstraße', quartier: 'Friedrichshain', prixUnitaireTND: 30, categorie: 'PARC' }
    ]
  },
  {
    nom: 'Bucarest',
    pays: 'Roumanie',
    lat: 44.4268,
    lon: 26.1025,
    budgetDefaut: 2400,
    activites: [
      { titre: 'Visite du Palais du Parlement gigantesque', lieu: 'Strada Izvor', quartier: 'Centrul Civic', prixUnitaireTND: 45, categorie: 'MONUMENT' },
      { titre: 'Balade dans le Vieux Centre historique (Lipscani)', lieu: 'Strada Lipscani', quartier: 'Centrul Vechi', prixUnitaireTND: 25, categorie: 'MONUMENT' },
      { titre: 'Détente aux Thermes de Bucarest', lieu: 'Therme Balotesti', quartier: 'Nord Bucarest', prixUnitaireTND: 65, categorie: 'LOISIRS' }
    ]
  },
  {
    nom: 'Budapest',
    pays: 'Hongrie',
    lat: 47.4979,
    lon: 19.0402,
    budgetDefaut: 2800,
    activites: [
      { titre: 'Bains thermaux Széchenyi historiques', lieu: 'Parc Városliget', quartier: 'Zugló', prixUnitaireTND: 75, categorie: 'PARC' },
      { titre: 'Visite du Parlement Hongrois sur le Danube', lieu: 'Kossuth Lajos tér', quartier: 'Belváros', prixUnitaireTND: 60, categorie: 'MONUMENT' },
      { titre: 'Bastion des Pêcheurs & Château de Buda', lieu: 'Colline du Château', quartier: 'Várkerület', prixUnitaireTND: 40, categorie: 'PARC' },
      { titre: 'Croisière nocturne sur le Danube illuminé', lieu: 'Quai Vigadó', quartier: 'Pest', prixUnitaireTND: 50, categorie: 'EXCURSION' }
    ]
  },
  {
    nom: 'Buenos Aires',
    pays: 'Argentine',
    lat: -34.6037,
    lon: -58.3816,
    budgetDefaut: 4600,
    activites: [
      { titre: 'Soirée spectacle de Tango traditionnel & dîner Asado', lieu: 'El Querandí', quartier: 'San Telmo', prixUnitaireTND: 120, categorie: 'LOISIRS' },
      { titre: 'Balade colorée dans la ruelle Caminito', lieu: 'Caminito', quartier: 'La Boca', prixUnitaireTND: 30, categorie: 'MONUMENT' },
      { titre: 'Visite du Cimetière historique de Recoleta (Evita Perón)', lieu: 'Junín 1760', quartier: 'Recoleta', prixUnitaireTND: 40, categorie: 'MONUMENT' }
    ]
  },
  {
    nom: 'Casablanca',
    pays: 'Maroc',
    lat: 33.5731,
    lon: -7.5898,
    budgetDefaut: 2200,
    activites: [
      { titre: 'Visite guidée de la Grande Mosquée Hassan II', lieu: 'Boulevard Sidi Mohammed', quartier: 'Sour Jdid / Corniche', prixUnitaireTND: 45, categorie: 'MONUMENT' },
      { titre: 'Promenade sur la Corniche d\'Aïn Diab & front de mer', lieu: 'Boulevard de la Corniche', quartier: 'Aïn Diab', prixUnitaireTND: 25, categorie: 'MONUMENT' },
      { titre: 'Exploration du quartier des Habous & Pâtisserie Bennis', lieu: 'Place Moulay Youssef', quartier: 'Habous', prixUnitaireTND: 30, categorie: 'PARC' }
    ]
  },
  {
    nom: 'Copenhague',
    pays: 'Danemark',
    lat: 55.6761,
    lon: 12.5683,
    budgetDefaut: 4800,
    activites: [
      { titre: 'Croisière sur les canaux de Nyhavn', lieu: 'Port de Nyhavn', quartier: 'Indre By', prixUnitaireTND: 55, categorie: 'EXCURSION' },
      { titre: 'Entrée aux Jardins de Tivoli féeriques', lieu: 'Vesterbrogade', quartier: 'Vesterbro', prixUnitaireTND: 75, categorie: 'PARC' },
      { titre: 'Statue de la Petite Sirène & Forteresse du Kastellet', lieu: 'Langelinie', quartier: 'Østerbro', prixUnitaireTND: 25, categorie: 'MONUMENT' }
    ]
  },
  {
    nom: 'Doha',
    pays: 'Qatar',
    lat: 25.2854,
    lon: 51.5310,
    budgetDefaut: 5500,
    activites: [
      { titre: 'Musée d\'Art Islamique & Corniche de Doha', lieu: 'Corniche de Doha', quartier: 'Port de Doha', prixUnitaireTND: 50, categorie: 'MUSEE' },
      { titre: 'Flânerie et dîner traditionnel au Souq Waqif', lieu: 'Souq Waqif', quartier: 'Al Souq', prixUnitaireTND: 65, categorie: 'LOISIRS' },
      { titre: 'Excursion safari dans les dunes & Mer Intérieure Khor Al Adaid', lieu: 'Désert de Mesaieed', quartier: 'Sud Qatar', prixUnitaireTND: 140, categorie: 'EXCURSION' }
    ]
  },
  {
    nom: 'Dubaï',
    pays: 'Émirats Arabes Unis',
    lat: 25.2048,
    lon: 55.2708,
    budgetDefaut: 5800,
    activites: [
      { titre: 'Billet At The Top - Burj Khalifa (124e/125e étage)', lieu: 'Burj Khalifa', quartier: 'Downtown Dubai', prixUnitaireTND: 145, categorie: 'MONUMENT' },
      { titre: 'Safari 4x4 dans les dunes rouges, méchoui & spectacle', lieu: 'Désert de Lahbab', quartier: 'Désert de Dubaï', prixUnitaireTND: 160 },
      { titre: 'Croisière en yacht de luxe à Dubai Marina', lieu: 'Marina Promenade', quartier: 'Dubai Marina', prixUnitaireTND: 120, categorie: 'EXCURSION' },
      { titre: 'Visite de l\'Aquarium géant du Dubai Mall & Zoo sous-marin', lieu: 'Dubai Mall', quartier: 'Downtown Dubai', prixUnitaireTND: 95, categorie: 'LOISIRS' }
    ]
  },
  {
    nom: 'Dublin',
    pays: 'Irlande',
    lat: 53.3498,
    lon: -6.2603,
    budgetDefaut: 4100,
    activites: [
      { titre: 'Visite de la Guinness Storehouse & dégustation panoramique', lieu: 'St James\'s Gate', quartier: 'The Liberties', prixUnitaireTND: 85, categorie: 'LOISIRS' },
      { titre: 'Bibliothèque ancienne de Trinity College & Book of Kells', lieu: 'College Green', quartier: 'Centre Sud', prixUnitaireTND: 60, categorie: 'MONUMENT' },
      { titre: 'Soirée musique traditionnelle irlandaise à Temple Bar', lieu: 'Temple Bar', quartier: 'Temple Bar', prixUnitaireTND: 50, categorie: 'MONUMENT' }
    ]
  },
  {
    nom: 'Dubrovnik',
    pays: 'Croatie',
    lat: 42.6507,
    lon: 18.0944,
    budgetDefaut: 3900,
    activites: [
      { titre: 'Tour des Remparts médiévaux de la vieille ville', lieu: 'Porte Pile', quartier: 'Stari Grad', prixUnitaireTND: 80, categorie: 'MONUMENT' },
      { titre: 'Téléphérique du Mont Srd & panorama sur l\'Adriatique', lieu: 'Mont Srd', quartier: 'Ploce', prixUnitaireTND: 55, categorie: 'MONUMENT' },
      { titre: 'Kayak de mer autour de l\'île de Lokrum', lieu: 'Baie de Kolorina', quartier: 'Pile', prixUnitaireTND: 70, categorie: 'EXCURSION' }
    ]
  },
  {
    nom: 'Édimbourg',
    pays: 'Écosse',
    lat: 55.9533,
    lon: -3.1883,
    budgetDefaut: 4300,
    activites: [
      { titre: 'Visite du Château d\'Édimbourg & Joyaux royaux', lieu: 'Castlehill', quartier: 'Old Town', prixUnitaireTND: 85, categorie: 'MONUMENT' },
      { titre: 'Balade historique sur le Royal Mile & Palais de Holyrood', lieu: 'Royal Mile', quartier: 'Old Town / Canongate', prixUnitaireTND: 60, categorie: 'MONUMENT' },
      { titre: 'Ascension d\'Arthur\'s Seat pour la vue panoramique', lieu: 'Holyrood Park', quartier: 'Holyrood', prixUnitaireTND: 25, categorie: 'MONUMENT' }
    ]
  },
  {
    nom: 'Florence',
    pays: 'Italie',
    lat: 43.7696,
    lon: 11.2558,
    budgetDefaut: 3600,
    activites: [
      { titre: 'Galerie des Offices (Uffizi) & chefs-d\'œuvre de la Renaissance', lieu: 'Piazzale degli Uffizi', quartier: 'Centro Storico', prixUnitaireTND: 90, categorie: 'MUSEE' },
      { titre: 'Cathédrale Santa Maria del Fiore & Dôme de Brunelleschi', lieu: 'Piazza del Duomo', quartier: 'San Giovanni', prixUnitaireTND: 70, categorie: 'LOISIRS' },
      { titre: 'Galerie de l\'Académie & Statue du David de Michel-Ange', lieu: 'Via Ricasoli', quartier: 'San Marco', prixUnitaireTND: 65, categorie: 'MUSEE' },
      { titre: 'Balade sur le Ponte Vecchio & coucher de soleil à Piazzale Michelangelo', lieu: 'Piazzale Michelangelo', quartier: 'Oltrarno', prixUnitaireTND: 30, categorie: 'MONUMENT' }
    ]
  },
  {
    nom: 'Hanoï',
    pays: 'Vietnam',
    lat: 21.0285,
    lon: 105.8542,
    budgetDefaut: 2600,
    activites: [
      { titre: 'Tour du Lac Hoan Kiem & Temple Ngoc Son', lieu: 'Lac Hoan Kiem', quartier: 'Vieux Quartier', prixUnitaireTND: 25, categorie: 'PARC' },
      { titre: 'Spectacle de marionnettes sur l\'eau traditionnel de Thang Long', lieu: '57B Dinh Tien Hoang', quartier: 'Hoan Kiem', prixUnitaireTND: 35, categorie: 'LOISIRS' },
      { titre: 'Dégustation Street food : Pho authentique & Café à l\'œuf', lieu: 'Rue Ta Hien', quartier: 'Vieux Quartier aux 36 rues', prixUnitaireTND: 30, categorie: 'LOISIRS' }
    ]
  },
  {
    nom: 'Istanbul',
    pays: 'Turquie',
    lat: 41.0082,
    lon: 28.9784,
    budgetDefaut: 3200,
    activites: [
      { titre: "Palais de Topkapi & Trésor impérial du Sultan", lieu: "Palais Topkapi", quartier: "Cankurtaran / Sultanahmet", prixUnitaireTND: 80, categorie: 'MUSEE' },
      { titre: "Citerne Basilique souterraine illuminée (Yerebatan)", lieu: "Yerebatan Caddesi", quartier: "Sultanahmet", prixUnitaireTND: 60, categorie: 'MUSEE' },
      { titre: "Musée d'Art Moderne d'Istanbul (Istanbul Modern)", lieu: "Kılıçali Paşa", quartier: "Beyoğlu / Karaköy", prixUnitaireTND: 65, categorie: 'MUSEE' },
      { titre: "Musée Pera - Peintures ottomanes & Tortoise Trainer", lieu: "Meşrutiyet Caddesi", quartier: "Tepebaşı / Pera", prixUnitaireTND: 50, categorie: 'MUSEE' },
      { titre: "Palais de Dolmabahçe sur les rives du Bosphore", lieu: "Vişnezade", quartier: "Beşiktaş", prixUnitaireTND: 85, categorie: 'MONUMENT' },
      { titre: "Basilique Sainte-Sophie (Ayasofya)", lieu: "Place Sainte-Sophie", quartier: "Sultanahmet", prixUnitaireTND: 70, categorie: 'MONUMENT' },
      { titre: "Mosquée Bleue (Sultanahmet Camii)", lieu: "At Meydanı", quartier: "Sultanahmet", prixUnitaireTND: 35, categorie: 'MONUMENT' },
      { titre: "Tour de Galata & Panorama 360° sur la Corne d'Or", lieu: "Bereketzade", quartier: "Galata / Beyoğlu", prixUnitaireTND: 65, categorie: 'MONUMENT' },
      { titre: "Mosquée Süleymaniye & Belvédère de Soliman le Magnifique", lieu: "Süleymaniye", quartier: "Fatih", prixUnitaireTND: 35, categorie: 'MONUMENT' },
      { titre: "Parc Gülhane impérial & belvédère fleuri", lieu: "Kennedy Caddesi", quartier: "Eminönü", prixUnitaireTND: 25, categorie: 'PARC' },
      { titre: "Parc Emirgan & Colline panoramique de Çamlıca", lieu: "Emirgan", quartier: "Sarıyer", prixUnitaireTND: 35, categorie: 'PARC' },
      { titre: "Colline de Pierre Loti & Téléphérique d'Eyüp", lieu: "Eyüp Sultan", quartier: "Corne d'Or", prixUnitaireTND: 30, categorie: 'PARC' },
      { titre: "Hammam historique traditionnel d'exception Kılıç Ali Paşa", lieu: "Kemankeş Karamustafa Paşa", quartier: "Karaköy", prixUnitaireTND: 130, categorie: 'LOISIRS' },
      { titre: "Cérémonie mystique des Derviches Tourneurs à Hodjapasha", lieu: "Centre culturel Hodjapasha", quartier: "Sirkeci", prixUnitaireTND: 85, categorie: 'LOISIRS' },
      { titre: "Croisière sur le Bosphore entre Europe et Asie au crépuscule", lieu: "Embarcadère Eminönü", quartier: "Eminönü", prixUnitaireTND: 75, categorie: 'EXCURSION' },
      { titre: "Excursion en ferry vers les Îles des Princes (Büyükada)", lieu: "Île de Büyükada", quartier: "Îles des Princes", prixUnitaireTND: 70, categorie: 'EXCURSION' }
    ]
  },
  {
    nom: 'Kuala Lumpur',
    pays: 'Malaisie',
    lat: 3.1390,
    lon: 101.6869,
    budgetDefaut: 3000,
    activites: [
      { titre: 'Pass passerelle Petronas Twin Towers', lieu: 'Petronas Towers', quartier: 'KLCC', prixUnitaireTND: 70, categorie: 'MONUMENT' },
      { titre: 'Grottes de Batu & statue monumentale de Murugan', lieu: 'Batu Caves', quartier: 'Gombak', prixUnitaireTND: 30, categorie: 'MONUMENT' },
      { titre: 'Street food nocturne de Jalan Alor', lieu: 'Jalan Alor', quartier: 'Bukit Bintang', prixUnitaireTND: 35, categorie: 'LOISIRS' }
    ]
  },
  {
    nom: 'Kyoto',
    pays: 'Japon',
    lat: 35.0116,
    lon: 135.7681,
    budgetDefaut: 5400,
    activites: [
      { titre: "Musée National de Kyoto & Arts anciens", lieu: "Chayamacho", quartier: "Higashiyama", prixUnitaireTND: 65, categorie: 'MUSEE' },
      { titre: "Musée International du Manga de Kyoto", lieu: "Karasuma Oike", quartier: "Nakagyo-ku", prixUnitaireTND: 45, categorie: 'MUSEE' },
      { titre: "Pavillon d'Or (Kinkaku-ji) & Jardin Zen", lieu: "Kinkakujicho", quartier: "Kita-ku", prixUnitaireTND: 40, categorie: 'MONUMENT' },
      { titre: "Sanctuaire Fushimi Inari-taisha & 10 000 Torii", lieu: "Fukakusa Yabunouchicho", quartier: "Fushimi", prixUnitaireTND: 50, categorie: 'MONUMENT' },
      { titre: "Forêt magique de Bambous d'Arashiyama", lieu: "Arashiyama", quartier: "Ukyo-ku", prixUnitaireTND: 45, categorie: 'PARC' },
      { titre: "Promenade du Philosophe le long du canal bordé de cerisiers", lieu: "Tetsugaku-no-Michi", quartier: "Sakyo-ku", prixUnitaireTND: 30, categorie: 'PARC' },
      { titre: "Dîner gastronomique Kaiseki traditionnel dans un Ryokan", lieu: "Gion Hanamikoji", quartier: "Gion", prixUnitaireTND: 130, categorie: 'LOISIRS' },
      { titre: "Tour de Street Food au Marché Nishiki (\"Cuisine de Kyoto\")", lieu: "Nishikikoji Dori", quartier: "Nakagyo-ku", prixUnitaireTND: 55, categorie: 'LOISIRS' },
      { titre: "Cérémonie ancestrale du Thé Matcha & spectacle Maiko", lieu: "Gion Corner", quartier: "Higashiyama", prixUnitaireTND: 110, categorie: 'LOISIRS' },
      { titre: "Séance de méditation Zen au temple Daitoku-ji", lieu: "Daitokujicho", quartier: "Kita-ku", prixUnitaireTND: 60, categorie: 'LOISIRS' },
      { titre: "Train romantique panoramique de la Sagano le long des gorges", lieu: "Gorges de Hozu", quartier: "Sagano", prixUnitaireTND: 75, categorie: 'EXCURSION' },
      { titre: "Excursion spirituelle au village de montagne de Kurama & Kibune", lieu: "Mont Kurama", quartier: "Nord Kyoto", prixUnitaireTND: 70, categorie: 'EXCURSION' }
    ]
  },
  {
    nom: 'Le Caire',
    pays: 'Égypte',
    lat: 30.0444,
    lon: 31.2357,
    budgetDefaut: 2500,
    activites: [
      { titre: 'Pyramides de Gizeh, Sphinx & balade à dromadaire', lieu: 'Plateau de Gizeh', quartier: 'Al Haram / Gizeh', prixUnitaireTND: 75 },
      { titre: 'Grand Musée Égyptien (GEM) & Trésors de Toutânkhamon', lieu: 'Nouveau Musée', quartier: 'Gizeh', prixUnitaireTND: 80, categorie: 'MUSEE' },
      { titre: 'Balade et marchandage au Bazar Khan el-Khalili', lieu: 'Khan el-Khalili', quartier: 'Le Caire Islamique', prixUnitaireTND: 30, categorie: 'MONUMENT' },
      { titre: 'Félouque au coucher du soleil sur le Nil', lieu: 'Embarcadère Zamalek', quartier: 'Zamalek', prixUnitaireTND: 40, categorie: 'MONUMENT' }
    ]
  },
  {
    nom: 'Le Cap',
    pays: 'Afrique du Sud',
    lat: -33.9249,
    lon: 18.4241,
    budgetDefaut: 4100,
    activites: [
      { titre: 'Téléphérique de Table Mountain & panorama marin', lieu: 'Table Mountain', quartier: 'Tamboerskloof', prixUnitaireTND: 75, categorie: 'MONUMENT' },
      { titre: 'Excursion au Cap de Bonne-Espérance & Manchots de Boulders', lieu: 'Boulders Beach', quartier: 'Simon\'s Town', prixUnitaireTND: 95, categorie: 'EXCURSION' },
      { titre: 'Visite de Robben Island & cellule de Nelson Mandela', lieu: 'Robben Island Gateway', quartier: 'V&A Waterfront', prixUnitaireTND: 85, categorie: 'MONUMENT' }
    ]
  },
  {
    nom: 'Lisbonne',
    pays: 'Portugal',
    lat: 38.7223,
    lon: -9.1393,
    budgetDefaut: 3200,
    activites: [
      { titre: 'Tour de Belém & Monastère des Hiéronymites', lieu: 'Avenida Brasília', quartier: 'Belém', prixUnitaireTND: 65, categorie: 'MONUMENT' },
      { titre: 'Balade en tramway historique 28 dans l\'Alfama', lieu: 'Largo das Portas do Sol', quartier: 'Alfama', prixUnitaireTND: 30, categorie: 'MONUMENT' },
      { titre: 'Dégustation des authentiques Pastéis de Belém', lieu: 'Rua de Belém 84', quartier: 'Belém', prixUnitaireTND: 20, categorie: 'LOISIRS' },
      { titre: 'Soirée Fado mélancolique & dîner traditionnel', lieu: 'Casa de Fado', quartier: 'Bairro Alto', prixUnitaireTND: 75, categorie: 'LOISIRS' }
    ]
  },
  {
    nom: 'Londres',
    pays: 'Royaume-Uni',
    lat: 51.5074,
    lon: -0.1278,
    budgetDefaut: 5200,
    activites: [
      { titre: 'Billet London Eye & vue panoramique sur la Tamise', lieu: 'London Eye', quartier: 'South Bank / Waterloo', prixUnitaireTND: 120, categorie: 'MONUMENT' },
      { titre: 'Visite de la Tour de Londres & Joyaux de la Couronne', lieu: 'Tower of London', quartier: 'City de Londres', prixUnitaireTND: 110, categorie: 'MONUMENT' },
      { titre: 'Entrée British Museum & visite des trésors égyptiens', lieu: 'Great Russell Street', quartier: 'Bloomsbury / Camden', prixUnitaireTND: 50, categorie: 'MUSEE' },
      { titre: 'Croisière sur la Tamise de Westminster à Greenwich', lieu: 'Westminster Pier', quartier: 'Westminster', prixUnitaireTND: 65, categorie: 'EXCURSION' },
      { titre: 'Comédie musicale à West End & dîner à Covent Garden', lieu: 'Théâtre West End', quartier: 'West End / Covent Garden', prixUnitaireTND: 180, categorie: 'LOISIRS' }
    ]
  },
  {
    nom: 'Los Angeles',
    pays: 'États-Unis',
    lat: 34.0522,
    lon: -118.2437,
    budgetDefaut: 6500,
    activites: [
      { titre: 'Pass Universal Studios Hollywood & Studio Tour', lieu: 'Universal City', quartier: 'San Fernando Valley', prixUnitaireTND: 320, categorie: 'MONUMENT' },
      { titre: 'Observatoire Griffith & vue sur le signe Hollywood', lieu: 'Griffith Observatory', quartier: 'Los Feliz', prixUnitaireTND: 40, categorie: 'MONUMENT' },
      { titre: 'Balade à Santa Monica Pier & Venice Beach Boardwalk', lieu: 'Santa Monica Pier', quartier: 'Santa Monica / Venice', prixUnitaireTND: 35, categorie: 'MONUMENT' }
    ]
  },
  {
    nom: 'Madrid',
    pays: 'Espagne',
    lat: 40.4168,
    lon: -3.7038,
    budgetDefaut: 3400,
    activites: [
      { titre: 'Musée du Prado & chefs-d\'œuvre de Vélasquez et Goya', lieu: 'Paseo del Prado', quartier: 'Jerónimos', prixUnitaireTND: 70, categorie: 'MUSEE' },
      { titre: 'Visite du Palais Royal de Madrid & Jardins Sabatini', lieu: 'Calle de Bailén', quartier: 'Palacio', prixUnitaireTND: 65, categorie: 'PARC' },
      { titre: 'Tour des Tapas au Marché de San Miguel & Puerta del Sol', lieu: 'Mercado de San Miguel', quartier: 'Centro / Sol', prixUnitaireTND: 55, categorie: 'LOISIRS' },
      { titre: 'Barque au Parc du Retiro & Palais de Cristal', lieu: 'Parque del Retiro', quartier: 'Retiro', prixUnitaireTND: 25, categorie: 'PARC' }
    ]
  },
  {
    nom: 'Maldives',
    pays: 'Maldives',
    lat: 4.1755,
    lon: 73.5093,
    budgetDefaut: 7500,
    activites: [
      { titre: 'Plongée avec masque et tuba avec tortues & raies manta', lieu: 'Atoll de Malé Sud', quartier: 'Atoll Malé', prixUnitaireTND: 160, categorie: 'MONUMENT' },
      { titre: 'Croisière au coucher du soleil & observation des dauphins', lieu: 'Lagon de Malé', quartier: 'Malé Nord', prixUnitaireTND: 120, categorie: 'EXCURSION' },
      { titre: 'Pique-nique exclusif sur un banc de sable désert', lieu: 'Sandbank Atoll', quartier: 'Kaafu', prixUnitaireTND: 180, categorie: 'MONUMENT' }
    ]
  },
  {
    nom: 'Marrakech',
    pays: 'Maroc',
    lat: 31.6295,
    lon: -7.9811,
    budgetDefaut: 2400,
    activites: [
      { titre: 'Visite du Jardin Majorelle & Musée Yves Saint Laurent', lieu: 'Rue Yves Saint Laurent', quartier: 'Guéliz', prixUnitaireTND: 50, categorie: 'MUSEE' },
      { titre: 'Spectacle et dîner à la Place Jemaa el-Fna', lieu: 'Place Jemaa el-Fna', quartier: 'Médina', prixUnitaireTND: 40, categorie: 'PARC' },
      { titre: 'Palais de la Bahia & Tombeaux Saadiens', lieu: 'Avenue Imam El Ghazali', quartier: 'Mellah / Médina', prixUnitaireTND: 35, categorie: 'MONUMENT' },
      { titre: 'Balade en dromadaire et thé à la menthe dans la Palmeraie', lieu: 'Palmeraie de Marrakech', quartier: 'Palmeraie', prixUnitaireTND: 45, categorie: 'LOISIRS' }
    ]
  },
  {
    nom: 'Mexico',
    pays: 'Mexique',
    lat: 19.4326,
    lon: -99.1332,
    budgetDefaut: 3600,
    activites: [
      { titre: 'Excursion aux Pyramides de Teotihuacan & Soleil', lieu: 'Teotihuacan', quartier: 'Nord Vallée', prixUnitaireTND: 70, categorie: 'EXCURSION' },
      { titre: 'Musée Frida Kahlo (Casa Azul) & Coyoacán', lieu: 'Calle Londres 247', quartier: 'Coyoacán', prixUnitaireTND: 55, categorie: 'MUSEE' },
      { titre: 'Tour en barque colorée Trajinera à Xochimilco', lieu: 'Canaux de Xochimilco', quartier: 'Xochimilco', prixUnitaireTND: 40, categorie: 'MONUMENT' }
    ]
  },
  {
    nom: 'Milan',
    pays: 'Italie',
    lat: 45.4642,
    lon: 9.1900,
    budgetDefaut: 3800,
    activites: [
      { titre: 'Toits et terrasses du Dôme de Milan (Duomo)', lieu: 'Piazza del Duomo', quartier: 'Centro Storico', prixUnitaireTND: 75, categorie: 'MONUMENT' },
      { titre: 'Visite de La Cène de Léonard de Vinci', lieu: 'Santa Maria delle Grazie', quartier: 'Magenta', prixUnitaireTND: 80, categorie: 'LOISIRS' },
      { titre: 'Flânerie sous la Galleria Vittorio Emanuele II & Aperitivo Navigli', lieu: 'Naviglio Grande', quartier: 'Navigli', prixUnitaireTND: 50, categorie: 'MONUMENT' }
    ]
  },
  {
    nom: 'Montréal',
    pays: 'Canada',
    lat: 45.5017,
    lon: -73.5673,
    budgetDefaut: 5100,
    activites: [
      { titre: 'Basilique Notre-Dame & Vieux-Montréal historique', lieu: 'Rue Notre-Dame Ouest', quartier: 'Vieux-Montréal', prixUnitaireTND: 45, categorie: 'MONUMENT' },
      { titre: 'Belvédère du Mont-Royal & promenade nature', lieu: 'Parc du Mont-Royal', quartier: 'Plateau-Mont-Royal', prixUnitaireTND: 25, categorie: 'PARC' },
      { titre: 'Dégustation Poutine authentique & Bagels de Montréal', lieu: 'Boulevard Saint-Laurent', quartier: 'Mile End', prixUnitaireTND: 35, categorie: 'LOISIRS' }
    ]
  },
  {
    nom: 'Nairobi',
    pays: 'Kenya',
    lat: -1.2921,
    lon: 36.8219,
    budgetDefaut: 4400,
    activites: [
      { titre: 'Safari matinal au Parc National de Nairobi', lieu: 'Nairobi National Park', quartier: 'Langata', prixUnitaireTND: 130, categorie: 'EXCURSION' },
      { titre: 'Centre des Girafes & orphelinat des éléphants Sheldrick', lieu: 'Duma Road', quartier: 'Karen', prixUnitaireTND: 70, categorie: 'MONUMENT' },
      { titre: 'Musée Karen Blixen (Out of Africa)', lieu: 'Karen Road', quartier: 'Karen', prixUnitaireTND: 45, categorie: 'MUSEE' }
    ]
  },
  {
    nom: 'New York',
    pays: 'États-Unis',
    lat: 40.7128,
    lon: -74.0060,
    budgetDefaut: 6900,
    activites: [
      { titre: 'Observatoire Summit One Vanderbilt ou Empire State', lieu: 'Grand Central / 42nd St', quartier: 'Midtown Manhattan', prixUnitaireTND: 155, categorie: 'MONUMENT' },
      { titre: 'Ferry Statue de la Liberté & Musée d\'Ellis Island', lieu: 'Battery Park', quartier: 'Lower Manhattan', prixUnitaireTND: 90, categorie: 'EXCURSION' },
      { titre: 'Metropolitan Museum of Art (The Met)', lieu: '1000 Fifth Avenue', quartier: 'Upper East Side', prixUnitaireTND: 95, categorie: 'MUSEE' },
      { titre: 'Balade guidée à Central Park & High Line aérienne', lieu: 'Central Park', quartier: 'Manhattan', prixUnitaireTND: 45, categorie: 'MONUMENT' },
      { titre: 'Traversée du Pont de Brooklyn & DUMBO', lieu: 'Brooklyn Bridge', quartier: 'DUMBO / Brooklyn', prixUnitaireTND: 30, categorie: 'MONUMENT' }
    ]
  },
  {
    nom: 'Nice',
    pays: 'France',
    lat: 43.7102,
    lon: 7.2620,
    budgetDefaut: 3900,
    activites: [
      { titre: 'Balade sur la Promenade des Anglais & Colline du Château', lieu: 'Promenade des Anglais', quartier: 'Vieux-Nice', prixUnitaireTND: 30, categorie: 'PARC' },
      { titre: 'Marché aux fleurs du Cours Saleya & dégustation Socca', lieu: 'Cours Saleya', quartier: 'Vieux-Nice', prixUnitaireTND: 35, categorie: 'LOISIRS' },
      { titre: 'Excursion à Èze Village médiéval & Parfumerie Fragonard', lieu: 'Èze Village', quartier: 'Corniche', prixUnitaireTND: 60, categorie: 'EXCURSION' }
    ]
  },
  {
    nom: 'Oslo',
    pays: 'Norvège',
    lat: 59.9139,
    lon: 10.7522,
    budgetDefaut: 5200,
    activites: [
      { titre: 'Opéra d\'Oslo & marche sur le toit de marbre', lieu: 'Kirsten Flagstads Plass', quartier: 'Sentrum / Bjørvika', prixUnitaireTND: 35, categorie: 'LOISIRS' },
      { titre: 'Musée MUNCH & chef-d\'œuvre Le Cri', lieu: 'Edvard Munchs Plass', quartier: 'Bjørvika', prixUnitaireTND: 65, categorie: 'MUSEE' },
      { titre: 'Parc de sculptures Vigeland en plein air', lieu: 'Frogner Park', quartier: 'Frogner', prixUnitaireTND: 25, categorie: 'PARC' }
    ]
  },
  {
    nom: 'Paris',
    pays: 'France',
    lat: 48.8566,
    lon: 2.3522,
    budgetDefaut: 4500,
    activites: [
      { titre: "Musée du Louvre & La Joconde", lieu: "Place du Carrousel", quartier: "1er Arr. / Louvre", prixUnitaireTND: 95, categorie: 'MUSEE' },
      { titre: "Musée d'Orsay & Chefs-d'œuvre Impressionnistes", lieu: "1 Rue de la Légion d'Honneur", quartier: "7e Arr. / Saint-Germain", prixUnitaireTND: 80, categorie: 'MUSEE' },
      { titre: "Centre Pompidou & Musée National d'Art Moderne", lieu: "Place Georges-Pompidou", quartier: "4e Arr. / Beaubourg", prixUnitaireTND: 75, categorie: 'MUSEE' },
      { titre: "Musée de l'Orangerie & Les Nymphéas de Monet", lieu: "Jardin des Tuileries", quartier: "1er Arr. / Concorde", prixUnitaireTND: 65, categorie: 'MUSEE' },
      { titre: "Musée Rodin & Le Penseur dans les jardins", lieu: "77 Rue de Varenne", quartier: "7e Arr. / Invalides", prixUnitaireTND: 70, categorie: 'MUSEE' },
      { titre: "Musée Picasso-Paris dans l'Hôtel Salé", lieu: "5 Rue de Thorigny", quartier: "3e Arr. / Marais", prixUnitaireTND: 70, categorie: 'MUSEE' },
      { titre: "Musée du Quai Branly - Jacques Chirac", lieu: "37 Quai Jacques Chirac", quartier: "7e Arr. / Tour Eiffel", prixUnitaireTND: 65, categorie: 'MUSEE' },
      { titre: "Musée Carnavalet - Histoire de Paris", lieu: "23 Rue de Sévigné", quartier: "3e Arr. / Marais", prixUnitaireTND: 45, categorie: 'MUSEE' },
      { titre: "Musée de Cluny - Musée National du Moyen Âge", lieu: "28 Rue du Sommerard", quartier: "5e Arr. / Quartier Latin", prixUnitaireTND: 60, categorie: 'MUSEE' },
      { titre: "Musée de l'Armée & Tombeau de Napoléon aux Invalides", lieu: "129 Rue de Grenelle", quartier: "7e Arr. / Invalides", prixUnitaireTND: 75, categorie: 'MUSEE' },
      { titre: "Musée Guimet - Arts Asiatiques", lieu: "6 Place d'Iéna", quartier: "16e Arr. / Trocadéro", prixUnitaireTND: 65, categorie: 'MUSEE' },
      { titre: "Musée Jacquemart-André & Salons d'époque", lieu: "158 Boulevard Haussmann", quartier: "8e Arr. / Champs-Élysées", prixUnitaireTND: 80, categorie: 'MUSEE' },
      { titre: "Musée Marmottan Monet - Plus grande collection Monet", lieu: "2 Rue Louis-Boilly", quartier: "16e Arr. / Passy", prixUnitaireTND: 70, categorie: 'MUSEE' },
      { titre: "Petit Palais - Musée des Beaux-Arts de la Ville de Paris", lieu: "Avenue Winston Churchill", quartier: "8e Arr. / Champs-Élysées", prixUnitaireTND: 50, categorie: 'MUSEE' },
      { titre: "Fondation Louis Vuitton - Art contemporain & architecture", lieu: "8 Avenue du Mahatma Gandhi", quartier: "16e Arr. / Bois de Boulogne", prixUnitaireTND: 85, categorie: 'MUSEE' },
      { titre: "Palais de Tokyo - Centre d'Art Contemporain", lieu: "13 Avenue du Président Wilson", quartier: "16e Arr. / Trocadéro", prixUnitaireTND: 60, categorie: 'MUSEE' },
      { titre: "Musée Grévin - Statues de cire des célébrités", lieu: "10 Boulevard Montmartre", quartier: "9e Arr. / Grands Boulevards", prixUnitaireTND: 85, categorie: 'MUSEE' },
      { titre: "Cité des Sciences et de l'Industrie", lieu: "30 Avenue Corentin Cariou", quartier: "19e Arr. / La Villette", prixUnitaireTND: 65, categorie: 'MUSEE' },
      { titre: "Grande Galerie de l'Évolution - Muséum d'Histoire Naturelle", lieu: "36 Rue Geoffroy-Saint-Hilaire", quartier: "5e Arr. / Jardin des Plantes", prixUnitaireTND: 65, categorie: 'MUSEE' },
      { titre: "Maison de Victor Hugo", lieu: "6 Place des Vosges", quartier: "4e Arr. / Marais", prixUnitaireTND: 40, categorie: 'MUSEE' },
      { titre: "Tour Eiffel - Ascension Sommet panoramique", lieu: "Champ de Mars", quartier: "7e Arr. / Tour Eiffel", prixUnitaireTND: 115, categorie: 'MONUMENT' },
      { titre: "Cathédrale Notre-Dame de Paris & Parvis historique", lieu: "6 Parvis Notre-Dame", quartier: "4e Arr. / Île de la Cité", prixUnitaireTND: 45, categorie: 'MONUMENT' },
      { titre: "Sainte-Chapelle & Verrières gothiques royales", lieu: "10 Boulevard du Palais", quartier: "1er Arr. / Île de la Cité", prixUnitaireTND: 60, categorie: 'MONUMENT' },
      { titre: "Arc de Triomphe & Vue panoramique depuis le toit", lieu: "Place Charles de Gaulle", quartier: "8e Arr. / Étoile", prixUnitaireTND: 75, categorie: 'MONUMENT' },
      { titre: "Panthéon de Paris & Crypte des Grands Hommes", lieu: "Place du Panthéon", quartier: "5e Arr. / Quartier Latin", prixUnitaireTND: 60, categorie: 'MONUMENT' },
      { titre: "Basilique du Sacré-Cœur de Montmartre & Ascension du Dôme", lieu: "35 Rue du Chevalier de la Barre", quartier: "18e Arr. / Montmartre", prixUnitaireTND: 40, categorie: 'MONUMENT' },
      { titre: "Conciergerie - Palais des Rois médiévaux & Prison de Marie-Antoinette", lieu: "2 Boulevard du Palais", quartier: "1er Arr. / Île de la Cité", prixUnitaireTND: 55, categorie: 'MONUMENT' },
      { titre: "Opéra Garnier - Visite majestueuse du Grand Théâtre", lieu: "Place de l'Opéra", quartier: "9e Arr. / Opéra", prixUnitaireTND: 75, categorie: 'MONUMENT' },
      { titre: "Catacombes de Paris - Traversée de l'ossuaire historique", lieu: "1 Avenue du Colonel Henri Rol-Tanguy", quartier: "14e Arr. / Denfert-Rochereau", prixUnitaireTND: 95, categorie: 'MONUMENT' },
      { titre: "Observatoire panoramique de la Tour Montparnasse (56e étage)", lieu: "33 Avenue du Maine", quartier: "15e Arr. / Montparnasse", prixUnitaireTND: 75, categorie: 'MONUMENT' },
      { titre: "Église de la Madeleine aux colonnades corinthiennes", lieu: "Place de la Madeleine", quartier: "8e Arr. / Madeleine", prixUnitaireTND: 30, categorie: 'MONUMENT' },
      { titre: "Pont Alexandre III & Esplanade des Invalides", lieu: "Quai d'Orsay", quartier: "7e Arr. / Invalides", prixUnitaireTND: 25, categorie: 'MONUMENT' },
      { titre: "Place de la Concorde & Obélisque millénaire de Louxor", lieu: "Place de la Concorde", quartier: "8e Arr. / Concorde", prixUnitaireTND: 25, categorie: 'MONUMENT' },
      { titre: "Arènes de Lutèce - Vestiges de l'amphithéâtre romain", lieu: "49 Rue Monge", quartier: "5e Arr. / Quartier Latin", prixUnitaireTND: 25, categorie: 'MONUMENT' },
      { titre: "Jardin du Luxembourg, Palais & Fontaine Médicis", lieu: "Rue de Médicis", quartier: "6e Arr. / Quartier Latin", prixUnitaireTND: 25, categorie: 'PARC' },
      { titre: "Jardin des Tuileries & Bassins historiques du Louvre", lieu: "Place de la Concorde", quartier: "1er Arr. / Tuileries", prixUnitaireTND: 25, categorie: 'PARC' },
      { titre: "Parc des Buttes-Chaumont, Cascades & Temple de la Sibylle", lieu: "1 Rue Botzaris", quartier: "19e Arr. / Buttes-Chaumont", prixUnitaireTND: 25, categorie: 'PARC' },
      { titre: "Parc Monceau & Colonnades corinthiennes", lieu: "35 Boulevard de Courcelles", quartier: "8e Arr. / Monceau", prixUnitaireTND: 25, categorie: 'PARC' },
      { titre: "Jardin des Plantes, Serres tropicales & Ménagerie royale", lieu: "57 Rue Cuvier", quartier: "5e Arr. / Austerlitz", prixUnitaireTND: 40, categorie: 'PARC' },
      { titre: "Parc de la Villette & Folies architecturales", lieu: "211 Avenue Jean Jaurès", quartier: "19e Arr. / La Villette", prixUnitaireTND: 25, categorie: 'PARC' },
      { titre: "Bois de Boulogne & Promenade en barque sur le Lac Inférieur", lieu: "Bois de Boulogne", quartier: "16e Arr.", prixUnitaireTND: 45, categorie: 'PARC' },
      { titre: "Parc Floral de Paris & Jardin botanique de Vincennes", lieu: "Route de la Pyramide", quartier: "12e Arr. / Vincennes", prixUnitaireTND: 35, categorie: 'PARC' },
      { titre: "Promenade Plantée (Coulée verte René-Dumont)", lieu: "1 Coulée Verte", quartier: "12e Arr. / Bastille", prixUnitaireTND: 25, categorie: 'PARC' },
      { titre: "Parc Montsouris & Rives romantiques du lac", lieu: "2 Rue Gazan", quartier: "14e Arr. / Montsouris", prixUnitaireTND: 25, categorie: 'PARC' },
      { titre: "Parc de Bercy & Potagers urbains", lieu: "128 Quai de Bercy", quartier: "12e Arr. / Bercy", prixUnitaireTND: 25, categorie: 'PARC' },
      { titre: "Soirée Spectacle Féerie au Moulin Rouge", lieu: "82 Boulevard de Clichy", quartier: "18e Arr. / Pigalle", prixUnitaireTND: 175, categorie: 'LOISIRS' },
      { titre: "Spectacle Cabaret au Crazy Horse Paris", lieu: "12 Avenue George V", quartier: "8e Arr. / Champs-Élysées", prixUnitaireTND: 160, categorie: 'LOISIRS' },
      { titre: "Soirée Revue & Cabaret au Paradis Latin", lieu: "28 Rue du Cardinal Lemoine", quartier: "5e Arr. / Quartier Latin", prixUnitaireTND: 150, categorie: 'LOISIRS' },
      { titre: "Atelier des Lumières - Expositions artistiques immersives", lieu: "38 Rue Saint-Maur", quartier: "11e Arr. / Voltaire", prixUnitaireTND: 75, categorie: 'LOISIRS' },
      { titre: "Aquarium de Paris - Cinéaqua au Trocadéro", lieu: "5 Avenue Albert de Mun", quartier: "16e Arr. / Trocadéro", prixUnitaireTND: 85, categorie: 'LOISIRS' },
      { titre: "Parc Zoologique de Paris (Zoo de Vincennes)", lieu: "Avenue Daumesnil", quartier: "12e Arr. / Vincennes", prixUnitaireTND: 75, categorie: 'LOISIRS' },
      { titre: "Soirée Jazz live au club mythique Duc des Lombards", lieu: "42 Rue des Lombards", quartier: "1er Arr. / Châtelet", prixUnitaireTND: 70, categorie: 'LOISIRS' },
      { titre: "Concert symphonique à la Philharmonie de Paris", lieu: "221 Avenue Jean Jaurès", quartier: "19e Arr. / La Villette", prixUnitaireTND: 90, categorie: 'LOISIRS' },
      { titre: "Grand Rex - Visite interactive des coulisses du cinéma", lieu: "1 Boulevard Poissonnière", quartier: "2e Arr. / Grands Boulevards", prixUnitaireTND: 50, categorie: 'LOISIRS' },
      { titre: "Vol panoramique en Ballon de Paris captif", lieu: "Parc André Citroën", quartier: "15e Arr. / Javel", prixUnitaireTND: 55, categorie: 'LOISIRS' },
      { titre: "Croisière en Bateau-Mouche sur la Seine illuminée", lieu: "Port de la Bourdonnais", quartier: "7e Arr. / Tour Eiffel", prixUnitaireTND: 55, categorie: 'EXCURSION' },
      { titre: "Croisière fluviale romantique sur le Canal Saint-Martin & Voûtes", lieu: "Bassin de la Villette", quartier: "10e Arr. / Canal", prixUnitaireTND: 65, categorie: 'EXCURSION' },
      { titre: "Excursion royale au Château de Versailles, Galerie des Glaces & Jardins", lieu: "Place d'Armes", quartier: "Versailles", prixUnitaireTND: 135, categorie: 'EXCURSION' },
      { titre: "Excursion au Château de Fontainebleau & Forêt royale", lieu: "Place du Général de Gaulle", quartier: "Fontainebleau", prixUnitaireTND: 110, categorie: 'EXCURSION' },
      { titre: "Excursion à Giverny - Maison & Jardins fleuris de Claude Monet", lieu: "84 Rue Claude Monet", quartier: "Giverny", prixUnitaireTND: 125, categorie: 'EXCURSION' },
      { titre: "Circuit panoramique complet en Bus Impérial Hop-On Hop-Off", lieu: "Place de l'Opéra", quartier: "Centre Paris", prixUnitaireTND: 85, categorie: 'EXCURSION' },
      { titre: "Excursion royale au Château de Chantilly & Grandes Écuries", lieu: "Château de Chantilly", quartier: "Chantilly", prixUnitaireTND: 105, categorie: 'EXCURSION' }
    ]
  },
  {
    nom: 'Phuket',
    pays: 'Thaïlande',
    lat: 7.8804,
    lon: 98.3923,
    budgetDefaut: 3300,
    activites: [
      { titre: 'Excursion en speedboat aux îles Phi Phi & Maya Bay', lieu: 'Port de Rassada', quartier: 'Mer d\'Andaman', prixUnitaireTND: 140, categorie: 'EXCURSION' },
      { titre: 'Visite du Grand Bouddha de Phuket sur la colline de Nakkerd', lieu: 'Colline de Nakkerd', quartier: 'Chalong', prixUnitaireTND: 35, categorie: 'PARC' },
      { titre: 'Coucher de soleil féerique au Promthep Cape', lieu: 'Promthep Cape', quartier: 'Rawai', prixUnitaireTND: 25, categorie: 'MONUMENT' }
    ]
  },
  {
    nom: 'Prague',
    pays: 'République Tchèque',
    lat: 50.0755,
    lon: 14.4378,
    budgetDefaut: 3000,
    activites: [
      { titre: 'Château de Prague & Cathédrale Saint-Guy', lieu: 'Hradčany', quartier: 'Hradčany', prixUnitaireTND: 65, categorie: 'LOISIRS' },
      { titre: 'Pont Charles historique & Place de la Vieille-Ville', lieu: 'Pont Charles', quartier: 'Staré Město', prixUnitaireTND: 30, categorie: 'PARC' },
      { titre: 'Horloge astronomique médiévale & quartier juif Josefov', lieu: 'Staroměstské nám.', quartier: 'Josefov', prixUnitaireTND: 45, categorie: 'MONUMENT' },
      { titre: 'Dîner médiéval avec spectacle & bière tchèque artisanale', lieu: 'Taverne médiévale', quartier: 'Malá Strana', prixUnitaireTND: 70, categorie: 'LOISIRS' }
    ]
  },
  {
    nom: 'Rio de Janeiro',
    pays: 'Brésil',
    lat: -22.9068,
    lon: -43.1729,
    budgetDefaut: 4400,
    activites: [
      { titre: 'Train du Corcovado & Statue du Christ Rédempteur', lieu: 'Mont Corcovado', quartier: 'Parc National de Tijuca', prixUnitaireTND: 90, categorie: 'MONUMENT' },
      { titre: 'Téléphérique du Pain de Sucre (Pão de Açúcar)', lieu: 'Praia Vermelha', quartier: 'Urca', prixUnitaireTND: 85, categorie: 'MONUMENT' },
      { titre: 'Journée plage à Copacabana & Ipanema', lieu: 'Avenida Atlântica', quartier: 'Copacabana', prixUnitaireTND: 25, categorie: 'PARC' }
    ]
  },
  {
    nom: 'Rome',
    pays: 'Italie',
    lat: 41.9028,
    lon: 12.4964,
    budgetDefaut: 3800,
    activites: [
      { titre: "Musées du Vatican & Chapelle Sixtine de Michel-Ange", lieu: "Vatican", quartier: "Vatican / Prati", prixUnitaireTND: 95, categorie: 'MUSEE' },
      { titre: "Galerie Borghèse & Sculptures baroques du Bernin", lieu: "Piazzale Scipione Borghese", quartier: "Pinciano", prixUnitaireTND: 85, categorie: 'MUSEE' },
      { titre: "Musées du Capitole - Plus vieux musée public du monde", lieu: "Piazza del Campidoglio", quartier: "Campidoglio", prixUnitaireTND: 70, categorie: 'MUSEE' },
      { titre: "Musée National Romain du Palais Massimo", lieu: "Largo di Villa Peretti", quartier: "Esquilino", prixUnitaireTND: 60, categorie: 'MUSEE' },
      { titre: "Galerie Doria Pamphilj - Palais princier d'art", lieu: "Via del Corso", quartier: "Pigna", prixUnitaireTND: 65, categorie: 'MUSEE' },
      { titre: "Colisée, Forum Romain & Mont Palatin impérial", lieu: "Piazza del Colosseo", quartier: "Monti / Celio", prixUnitaireTND: 85, categorie: 'MONUMENT' },
      { titre: "Panthéon de Rome & Dôme ouvert sur le ciel", lieu: "Piazza della Rotonda", quartier: "Parione / Trevi", prixUnitaireTND: 35, categorie: 'MONUMENT' },
      { titre: "Fontaine de Trevi & Place d'Espagne", lieu: "Piazza di Trevi", quartier: "Trevi / Campo Marzio", prixUnitaireTND: 25, categorie: 'MONUMENT' },
      { titre: "Château Saint-Ange (Castel Sant'Angelo) & Pont des Anges", lieu: "Lungotevere Castello", quartier: "Borgo", prixUnitaireTND: 65, categorie: 'MONUMENT' },
      { titre: "Basilique Saint-Pierre & Ascension de la Coupole", lieu: "Piazza San Pietro", quartier: "Vatican", prixUnitaireTND: 50, categorie: 'MONUMENT' },
      { titre: "Jardins de la Villa Borghèse & Belvédère du Pincio", lieu: "Villa Borghese", quartier: "Flaminio", prixUnitaireTND: 25, categorie: 'PARC' },
      { titre: "Parc Régional de l'Appia Antica & Voie romaine à vélo", lieu: "Via Appia Antica", quartier: "Appio Latino", prixUnitaireTND: 45, categorie: 'PARC' },
      { titre: "Jardin des Orangers sur la Colline de l'Aventin (Parco Savello)", lieu: "Piazza Pietro d'Illiria", quartier: "Aventino", prixUnitaireTND: 25, categorie: 'PARC' },
      { titre: "Parc de la Villa Doria Pamphilj", lieu: "Via Aurelia Antica", quartier: "Gianicolense", prixUnitaireTND: 25, categorie: 'PARC' },
      { titre: "Soirée Opéra aux Thermes de Caracalla", lieu: "Viale delle Terme di Caracalla", quartier: "Aventino", prixUnitaireTND: 110, categorie: 'LOISIRS' },
      { titre: "Atelier traditionnel de confection de Pasta et Pizza romaine", lieu: "Via Cavour", quartier: "Monti", prixUnitaireTND: 80, categorie: 'LOISIRS' },
      { titre: "Bains thermaux QC Termeroma & Spa romain", lieu: "Via Portuense", quartier: "Fiumicino", prixUnitaireTND: 120, categorie: 'LOISIRS' },
      { titre: "Croisière panoramique sur le Tibre au coucher du soleil", lieu: "Pont Saint-Ange", quartier: "Ponte", prixUnitaireTND: 55, categorie: 'EXCURSION' },
      { titre: "Excursion d'une journée à Tivoli, Villa d'Este & Villa Adriana", lieu: "Tivoli", quartier: "Environs de Rome", prixUnitaireTND: 130, categorie: 'EXCURSION' },
      { titre: "Excursion aux Catacombes de Saint-Calixte & Crypte des Papes", lieu: "Via Appia Antica 110", quartier: "Ardeatino", prixUnitaireTND: 60, categorie: 'EXCURSION' }
    ]
  },
  {
    nom: 'San Francisco',
    pays: 'États-Unis',
    lat: 37.7749,
    lon: -122.4194,
    budgetDefaut: 6800,
    activites: [
      { titre: 'Ferry et visite audio-guidée de la Prison d\'Alcatraz', lieu: 'Pier 33 Alcatraz Landing', quartier: 'The Embarcadero', prixUnitaireTND: 130, categorie: 'EXCURSION' },
      { titre: 'Traversée à vélo du Golden Gate Bridge jusqu\'à Sausalito', lieu: 'Golden Gate Bridge', quartier: 'Presidio', prixUnitaireTND: 70, categorie: 'MONUMENT' },
      { titre: 'Balade en Cable Car historique & Fisherman\'s Wharf', lieu: 'Powell Street Turnaround', quartier: 'Fisherman\'s Wharf', prixUnitaireTND: 40, categorie: 'MONUMENT' }
    ]
  },
  {
    nom: 'Santorin',
    pays: 'Grèce',
    lat: 36.3932,
    lon: 25.4615,
    budgetDefaut: 4100,
    activites: [
      { titre: 'Coucher de soleil légendaire à Oia & dômes bleus', lieu: 'Village d\'Oia', quartier: 'Oia Nord', prixUnitaireTND: 35, categorie: 'MONUMENT' },
      { titre: 'Croisière en catamaran vers la Caldeira & sources chaudes', lieu: 'Port d\'Ammoudi', quartier: 'Caldeira', prixUnitaireTND: 140, categorie: 'EXCURSION' },
      { titre: 'Dégustation de vin volcanique Assyrtiko au domaine Santo Wines', lieu: 'Domaine Santo Wines', quartier: 'Pyrgos', prixUnitaireTND: 65, categorie: 'EXCURSION' }
    ]
  },
  {
    nom: 'Séoul',
    pays: 'Corée du Sud',
    lat: 37.5665,
    lon: 126.9780,
    budgetDefaut: 4600,
    activites: [
      { titre: 'Palais Gyeongbokgung & relève de la garde royale en Hanbok', lieu: 'Gyeongbokgung', quartier: 'Jongno-gu', prixUnitaireTND: 45, categorie: 'MONUMENT' },
      { titre: 'Village traditionnel hanok de Bukchon', lieu: 'Bukchon Hanok Village', quartier: 'Samcheong-dong', prixUnitaireTND: 30, categorie: 'MONUMENT' },
      { titre: 'Barbecue coréen & street food nocturne au marché de Gwangjang', lieu: 'Gwangjang Market', quartier: 'Dongdaemun', prixUnitaireTND: 50, categorie: 'LOISIRS' },
      { titre: 'Tour N Seoul sur la montagne Namsan', lieu: 'Namsan Mountain', quartier: 'Yongsan-gu', prixUnitaireTND: 40, categorie: 'MONUMENT' }
    ]
  },
  {
    nom: 'Séville',
    pays: 'Espagne',
    lat: 37.3891,
    lon: -5.9845,
    budgetDefaut: 3100,
    activites: [
      { titre: 'Palais Royal de l\'Alcazar de Séville & jardins royaux', lieu: 'Patio de Banderas', quartier: 'Santa Cruz', prixUnitaireTND: 65, categorie: 'PARC' },
      { titre: 'Cathédrale de Séville & montée à la Tour Giralda', lieu: 'Plaza del Triunfo', quartier: 'Santa Cruz', prixUnitaireTND: 55, categorie: 'LOISIRS' },
      { titre: 'Spectacle de Flamenco traditionnel à Triana', lieu: 'Tablao Flamenco', quartier: 'Triana', prixUnitaireTND: 70, categorie: 'LOISIRS' },
      { titre: 'Plaza de España & Parc de María Luisa', lieu: 'Plaza de España', quartier: 'El Prado', prixUnitaireTND: 25, categorie: 'PARC' }
    ]
  },
  {
    nom: 'Singapour',
    pays: 'Singapour',
    lat: 1.3521,
    lon: 103.8198,
    budgetDefaut: 5600,
    activites: [
      { titre: 'Gardens by the Bay : Cloud Forest, Flower Dome & Supertrees', lieu: 'Gardens by the Bay', quartier: 'Marina Bay', prixUnitaireTND: 110 },
      { titre: 'Plateforme d\'observation Marina Bay Sands Skypark 57e étage', lieu: 'Marina Bay Sands', quartier: 'Downtown Core', prixUnitaireTND: 85, categorie: 'MONUMENT' },
      { titre: 'Dîner street food étoilé au Hawker Centre de Lau Pa Sat', lieu: 'Lau Pa Sat', quartier: 'Financial District', prixUnitaireTND: 40, categorie: 'LOISIRS' }
    ]
  },
  {
    nom: 'Stockholm',
    pays: 'Suède',
    lat: 59.3293,
    lon: 18.0686,
    budgetDefaut: 4900,
    activites: [
      { titre: 'Musée Vasa & navire de guerre royal du XVIIe siècle', lieu: 'Galärvarvsvägen', quartier: 'Djurgården', prixUnitaireTND: 70, categorie: 'MUSEE' },
      { titre: 'Visite de la vieille ville médiévale Gamla Stan', lieu: 'Stortorget', quartier: 'Gamla Stan', prixUnitaireTND: 30, categorie: 'MONUMENT' },
      { titre: 'Bateau dans l\'archipel aux 30 000 îles de Stockholm', lieu: 'Strömkajen', quartier: 'Archipel', prixUnitaireTND: 75, categorie: 'EXCURSION' }
    ]
  },
  {
    nom: 'Sydney',
    pays: 'Australie',
    lat: -33.8688,
    lon: 151.2093,
    budgetDefaut: 6700,
    activites: [
      { titre: 'Visite guidée de l\'Opéra de Sydney', lieu: 'Bennelong Point', quartier: 'Sydney CBD', prixUnitaireTND: 100, categorie: 'LOISIRS' },
      { titre: 'Croisière dans la baie de Sydney Harbour & Harbour Bridge', lieu: 'Circular Quay', quartier: 'The Rocks', prixUnitaireTND: 85, categorie: 'EXCURSION' },
      { titre: 'Sentier côtier de Bondi Beach à Coogee', lieu: 'Bondi Beach', quartier: 'Eastern Suburbs', prixUnitaireTND: 30, categorie: 'MONUMENT' }
    ]
  },
  {
    nom: 'Tokyo',
    pays: 'Japon',
    lat: 35.6762,
    lon: 139.6503,
    budgetDefaut: 6200,
    activites: [
      { titre: "TeamLab Planets - Musée d'Art immersif numérique", lieu: "Toyosu", quartier: "Koto-ku / Toyosu", prixUnitaireTND: 110, categorie: 'MUSEE' },
      { titre: "Musée National de Tokyo à Ueno", lieu: "Parc d'Ueno", quartier: "Taito-ku / Ueno", prixUnitaireTND: 60, categorie: 'MUSEE' },
      { titre: "Temple Senso-ji d'Asakusa & Pagode à 5 étages", lieu: "Asakusa", quartier: "Taito-ku / Asakusa", prixUnitaireTND: 40, categorie: 'MONUMENT' },
      { titre: "Sanctuaire Meiji-jingu & Porte Torii en bois de cèdre", lieu: "Yoyogikamizonocho", quartier: "Shibuya / Harajuku", prixUnitaireTND: 35, categorie: 'MONUMENT' },
      { titre: "Jardin national Shinjuku Gyoen & serres impériales", lieu: "Naitomachi", quartier: "Shinjuku", prixUnitaireTND: 35, categorie: 'PARC' },
      { titre: "Jardins féodaux Hama-Rikyū sur la baie de Tokyo", lieu: "Hamarikyuteien", quartier: "Chuo-ku / Shiodome", prixUnitaireTND: 30, categorie: 'PARC' },
      { titre: "Tour gastronomique de Street Food au Marché de Tsukiji", lieu: "Tsukiji Outer Market", quartier: "Tsukiji / Chuo", prixUnitaireTND: 65, categorie: 'LOISIRS' },
      { titre: "Dîner d'exception Omakase Sushi à Ginza", lieu: "Ginza 6", quartier: "Ginza", prixUnitaireTND: 150, categorie: 'LOISIRS' },
      { titre: "Détente en Onsen traditionnel japonais & bains chauds", lieu: "Thermes d'Oedo", quartier: "Odaiba", prixUnitaireTND: 80, categorie: 'LOISIRS' },
      { titre: "Immersion Gaming, Arcade & Robotique à Akihabara", lieu: "Electric Town", quartier: "Akihabara", prixUnitaireTND: 60, categorie: 'LOISIRS' },
      { titre: "Excursion guidée d'une journée au Mont Fuji & Lac Kawaguchiko", lieu: "Mont Fuji", quartier: "Préfecture de Yamanashi", prixUnitaireTND: 170, categorie: 'EXCURSION' },
      { titre: "Croisière fluviale sur la rivière Sumida vers l'île d'Odaiba", lieu: "Embarcadère Asakusa", quartier: "Asakusa / Sumida", prixUnitaireTND: 60, categorie: 'EXCURSION' }
    ]
  },
  {
    nom: 'Toronto',
    pays: 'Canada',
    lat: 43.6532,
    lon: -79.3832,
    budgetDefaut: 5400,
    activites: [
      { titre: 'Montée à la Tour CN & plancher de verre vertigineux', lieu: 'CN Tower', quartier: 'Downtown Toronto', prixUnitaireTND: 115, categorie: 'MONUMENT' },
      { titre: 'Ferry vers les îles de Toronto & vue sur la skyline', lieu: 'Jack Layton Ferry Terminal', quartier: 'Toronto Islands', prixUnitaireTND: 35, categorie: 'EXCURSION' },
      { titre: 'Excursion à la journée aux Chutes du Niagara', lieu: 'Chutes du Niagara', quartier: 'Région de Niagara', prixUnitaireTND: 160, categorie: 'EXCURSION' }
    ]
  },
  {
    nom: 'Tunis',
    pays: 'Tunisie',
    lat: 36.8065,
    lon: 10.1815,
    budgetDefaut: 1200,
    activites: [
      { titre: "Musée National du Bardo & Chef-d'œuvres de mosaïques romaines", lieu: "Palais du Bardo", quartier: "Le Bardo", prixUnitaireTND: 35, categorie: 'MUSEE' },
      { titre: "Musée des Arts & Traditions Populaires Dar Ben Abdallah", lieu: "Rue Ben Abdallah", quartier: "Médina Sud", prixUnitaireTND: 25, categorie: 'MUSEE' },
      { titre: "Musée Océanographique de Salammbô (Dar El Hout)", lieu: "Port de Carthage", quartier: "Salammbô", prixUnitaireTND: 20, categorie: 'MUSEE' },
      { titre: "Médina historique de Tunis & Grande Mosquée Zitouna", lieu: "Rue Jamaa Ezzitouna", quartier: "Médina de Tunis", prixUnitaireTND: 25, categorie: 'MONUMENT' },
      { titre: "Cité antique de Carthage, Colline de Byrsa & Thermes d'Antonin", lieu: "Site archéologique de Carthage", quartier: "Carthage", prixUnitaireTND: 35, categorie: 'MONUMENT' },
      { titre: "Théâtre Romain de Carthage & Basilique Saint-Louis", lieu: "Colline de Byrsa", quartier: "Carthage", prixUnitaireTND: 30, categorie: 'MONUMENT' },
      { titre: "Tour des Portes historiques (Bab El Bhar, Bab Souika)", lieu: "Place de la Victoire", quartier: "Centre-Ville", prixUnitaireTND: 20, categorie: 'MONUMENT' },
      { titre: "Colline blanche & bleue panoramique de Sidi Bou Saïd", lieu: "Rue Habib Thameur", quartier: "Sidi Bou Saïd", prixUnitaireTND: 20, categorie: 'PARC' },
      { titre: "Parc du Belvédère & Koubba andalouse historique", lieu: "Avenue Taïeb Mehiri", quartier: "Belvédère", prixUnitaireTND: 15, categorie: 'PARC' },
      { titre: "Parc archéologique des Villas Romaines", lieu: "Colline de l'Odéon", quartier: "Carthage", prixUnitaireTND: 25, categorie: 'PARC' },
      { titre: "Hammam traditionnel authentique El-Kachachine", lieu: "Souk El Kachachine", quartier: "Médina de Tunis", prixUnitaireTND: 40, categorie: 'LOISIRS' },
      { titre: "Soirée musicale Malouf au Palais Ennejma Ezzahra", lieu: "Centre des Musiques Arabes et Méditerranéennes", quartier: "Sidi Bou Saïd", prixUnitaireTND: 45, categorie: 'LOISIRS' },
      { titre: "Excursion complète Sidi Bou Saïd, Carthage & Port de La Goulette", lieu: "Baie de Tunis", quartier: "Banlieue Nord", prixUnitaireTND: 50, categorie: 'EXCURSION' },
      { titre: "Excursion d'une journée au site archéologique romain de Dougga", lieu: "Thugga / Dougga", quartier: "Gouvernorat de Béja", prixUnitaireTND: 80, categorie: 'EXCURSION' }
    ]
  },
  {
    nom: 'Varsovie',
    pays: 'Pologne',
    lat: 52.2297,
    lon: 21.0122,
    budgetDefaut: 2700,
    activites: [
      { titre: 'Visite de la Vieille Ville reconstruite & Château Royal', lieu: 'Plac Zamkowy', quartier: 'Stare Miasto', prixUnitaireTND: 50, categorie: 'PARC' },
      { titre: 'Musée POLIN d\'Histoire des Juifs polonais', lieu: 'Ulica Anielewicza 6', quartier: 'Muranów', prixUnitaireTND: 45, categorie: 'MUSEE' },
      { titre: 'Concert intime de piano Frédéric Chopin & verre d\'hydromel', lieu: 'Maison Chopin', quartier: 'Nowy Świat', prixUnitaireTND: 60, categorie: 'MONUMENT' }
    ]
  },
  {
    nom: 'Venise',
    pays: 'Italie',
    lat: 45.4408,
    lon: 12.3155,
    budgetDefaut: 4200,
    activites: [
      { titre: 'Balade romantique en Gondole sur le Grand Canal', lieu: 'Bacino Orseolo', quartier: 'San Marco', prixUnitaireTND: 130, categorie: 'MONUMENT' },
      { titre: 'Basilique Saint-Marc & Palais des Doges coupe-file', lieu: 'Piazza San Marco', quartier: 'San Marco', prixUnitaireTND: 95, categorie: 'MONUMENT' },
      { titre: 'Excursion en vaporetto aux îles de Murano (verre) & Burano (dentelle)', lieu: 'Fondamente Nove', quartier: 'Lagune de Venise', prixUnitaireTND: 65, categorie: 'EXCURSION' },
      { titre: 'Tour des Cicchetti vénitiens & Spritz dans les Bacari traditionnels', lieu: 'Pont du Rialto', quartier: 'San Polo', prixUnitaireTND: 50, categorie: 'MONUMENT' }
    ]
  },
  {
    nom: 'Vienne',
    pays: 'Autriche',
    lat: 48.2082,
    lon: 16.3738,
    budgetDefaut: 3900,
    activites: [
      { titre: 'Visite du Château de Schönbrunn & Jardins impériaux', lieu: 'Schönbrunner Schloßstraße', quartier: 'Hietzing', prixUnitaireTND: 80, categorie: 'PARC' },
      { titre: 'Palais du Belvédère & Le Baiser de Gustav Klimt', lieu: 'Prinz-Eugen-Straße', quartier: 'Landstraße', prixUnitaireTND: 70, categorie: 'MONUMENT' },
      { titre: 'Café viennois historique & Sachertorte authentique', lieu: 'Café Central', quartier: 'Innere Stadt', prixUnitaireTND: 40, categorie: 'LOISIRS' },
      { titre: 'Concert classique Mozart & Strauss dans une église baroque', lieu: 'Église Saint-Charles', quartier: 'Karlsplatz', prixUnitaireTND: 95, categorie: 'MONUMENT' }
    ]
  },
  {
    nom: 'Zagreb',
    pays: 'Croatie',
    lat: 45.8150,
    lon: 15.9819,
    budgetDefaut: 2600,
    activites: [
      { titre: 'Funiculaire historique & Tour Lotrščak', lieu: 'Tomićeva ulica', quartier: 'Gornji Grad', prixUnitaireTND: 25, categorie: 'MONUMENT' },
      { titre: 'Musée insolite des Cœurs Brisés (Broken Relationships)', lieu: 'Ćirilometodska 2', quartier: 'Haute-Ville', prixUnitaireTND: 35, categorie: 'MUSEE' },
      { titre: 'Marché coloré de Dolac & dégustation de spécialités croates', lieu: 'Tržnica Dolac', quartier: 'Kaptol', prixUnitaireTND: 30, categorie: 'PARC' }
    ]
  },
  {
    nom: 'Zanzibar',
    pays: 'Tanzanie',
    lat: -6.1659,
    lon: 39.2026,
    budgetDefaut: 3800,
    activites: [
      { titre: 'Visite guidée historique de Stone Town & Maison de Freddie Mercury', lieu: 'Kenyatta Road', quartier: 'Stone Town', prixUnitaireTND: 45, categorie: 'MONUMENT' },
      { titre: 'Safari Blue : boutre traditionnel, snorkeling & banc de sable', lieu: 'Baie de Fumba', quartier: 'Sud-Ouest Zanzibar', prixUnitaireTND: 140 },
      { titre: 'Tour des Épices parfumées (Spice Tour) & plantation tropicale', lieu: 'Plantation de Kizimbani', quartier: 'Kizimbani', prixUnitaireTND: 40, categorie: 'MONUMENT' }
    ]
  }
];

// Dédoublonnage et tri alphabétique strict A-Z
export const DESTINATIONS_ALPHABETIQUES: DestinationItem[] = (() => {
  const map = new Map<string, DestinationItem>();
  for (const item of MONDE_DESTINATIONS) {
    const key = item.nom.trim().toLowerCase();
    if (!map.has(key)) {
      map.set(key, item);
    }
  }
  return Array.from(map.values()).sort((a, b) => a.nom.localeCompare(b.nom, 'fr', { sensitivity: 'base' }));
})();

/**
 * Retourne les activités réelles par catégories pour une destination donnée.
 * Couvre l'ensemble des 5 catégories de visite et de découverte (MUSEE, MONUMENT, PARC, LOISIRS, EXCURSION).
 */
export function getActivitesPourDestination(
  destination: string,
  nbVoyageurs: number = 2,
  categorie: string = 'ALL'
): ExperienceCatalogue[] {
  if (!destination) return [];
  const destClean = destination.trim().toLowerCase();
  const match = DESTINATIONS_ALPHABETIQUES.find(d =>
    d.nom.toLowerCase() === destClean || destClean.includes(d.nom.toLowerCase())
  );

  const nb = (nbVoyageurs && nbVoyageurs > 0) ? nbVoyageurs : 1;
  const nomVille = match ? match.nom : destination.trim();

  let activitesDeBase: ExperienceCatalogue[] = [];

  if (match && match.activites && match.activites.length > 0) {
    activitesDeBase = match.activites.map((act, idx) => ({
      ...act,
      id: 'act-' + (act.id || idx),
      categorie: determinerCategorie(act.titre, act.lieu, act.categorie),
      selectionne: true,
      nbParticipants: nb
    }));
  } else {
    // Si la ville n'a pas encore de pack spécifique, générer les activités réelles de base
    activitesDeBase = [
      { id: 'gen-mon', titre: `Cœur historique & Forteresse de ${nomVille}`, lieu: `Vieille ville de ${nomVille}`, quartier: 'Centre Historique', prixUnitaireTND: 45, categorie: 'MONUMENT', selectionne: true, nbParticipants: nb },
      { id: 'gen-mus', titre: `Musée National d'Art et d'Histoire de ${nomVille}`, lieu: `Musée Central de ${nomVille}`, quartier: 'Quartier des Arts', prixUnitaireTND: 50, categorie: 'MUSEE', selectionne: true, nbParticipants: nb },
      { id: 'gen-parc', titre: `Jardins botaniques & Grand Parc de ${nomVille}`, lieu: `Parc public de ${nomVille}`, quartier: 'Espaces Verts', prixUnitaireTND: 25, categorie: 'PARC', selectionne: true, nbParticipants: nb },
      { id: 'gen-loisir', titre: `Soirée Spectacle musical & Bains détente de ${nomVille}`, lieu: `Espace culturel de ${nomVille}`, quartier: 'Centre Culturel', prixUnitaireTND: 55, categorie: 'LOISIRS', selectionne: false, nbParticipants: nb },
      { id: 'gen-exc', titre: `Croisière panoramique & Excursion d'une journée autour de ${nomVille}`, lieu: `Belvédère & Rive de ${nomVille}`, quartier: 'Environs', prixUnitaireTND: 70, categorie: 'EXCURSION', selectionne: false, nbParticipants: nb }
    ];
  }

  // Vérifier que chaque grande catégorie possède des activités disponibles pour cette ville
  const categoriesRequises = [
    { code: 'MUSEE', titre: `Musée d'Art & Galerie du Patrimoine de ${nomVille}`, lieu: `Musée des Beaux-Arts`, quartier: 'Quartier des Musées', prix: 50 },
    { code: 'MONUMENT', titre: `Monuments historiques & Basilique / Remparts de ${nomVille}`, lieu: `Place Centrale`, quartier: 'Vieille Ville', prix: 40 },
    { code: 'PARC', titre: `Parc public & Balade verdoyante au belvédère de ${nomVille}`, lieu: `Grand Parc`, quartier: 'Espaces Naturels', prix: 20 },
    { code: 'LOISIRS', titre: `Soirée Théâtre traditionnel & Loisirs culturels à ${nomVille}`, lieu: `Scène culturelle`, quartier: 'Quartier des Spectacles', prix: 55 },
    { code: 'EXCURSION', titre: `Excursion panoramique guidée & Croisière à ${nomVille}`, lieu: `Embarcadère / Panorama`, quartier: 'Front de mer / Fleuve', prix: 65 }
  ];

  for (const req of categoriesRequises) {
    const count = activitesDeBase.filter(a => a.categorie === req.code).length;
    if (count === 0) {
      activitesDeBase.push({
        id: 'suppl-' + req.code.toLowerCase(),
        titre: req.titre,
        lieu: req.lieu,
        quartier: req.quartier,
        prixUnitaireTND: req.prix,
        categorie: req.code,
        selectionne: false,
        nbParticipants: nb
      });
    }
  }

  if (categorie && categorie !== 'ALL') {
    return activitesDeBase.filter(a => a.categorie === categorie);
  }

  return activitesDeBase;
}
