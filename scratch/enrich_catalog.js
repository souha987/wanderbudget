const fs = require('fs');
const path = require('path');

const catalogPath = path.resolve(__dirname, '../frontend/src/app/models/destinations-catalog.ts');
let content = fs.readFileSync(catalogPath, 'utf8');

const enrichments = {
  'Rome': [
    { titre: 'Musées du Vatican & Chapelle Sixtine', lieu: 'Vatican', quartier: 'Vatican / Prati', prixUnitaireTND: 95, categorie: 'MUSEE' },
    { titre: 'Galerie Borghèse & sculptures du Bernin', lieu: 'Piazzale Scipione Borghese', quartier: 'Pinciano', prixUnitaireTND: 80, categorie: 'MUSEE' },
    { titre: 'Colisée, Forum Romain & Mont Palatin', lieu: 'Piazza del Colosseo', quartier: 'Monti / Celio', prixUnitaireTND: 85, categorie: 'MONUMENT' },
    { titre: 'Panthéon de Rome & Place Navone', lieu: 'Piazza della Rotonda', quartier: 'Parione / Trevi', prixUnitaireTND: 35, categorie: 'MONUMENT' },
    { titre: 'Jardins de la Villa Borghèse & Belvédère du Pincio', lieu: 'Villa Borghese', quartier: 'Flaminio', prixUnitaireTND: 25, categorie: 'PARC' },
    { titre: 'Parc Régional de l\'Appia Antica à vélo', lieu: 'Via Appia Antica', quartier: 'Appio Latino', prixUnitaireTND: 45, categorie: 'PARC' },
    { titre: 'Dîner Pasta Cacio e Pepe & Vins dans le Trastevere', lieu: 'Trastevere', quartier: 'Trastevere', prixUnitaireTND: 65, categorie: 'GASTRONOMIE' },
    { titre: 'Tour dégustation au Marché Campo de\' Fiori & Gelato artisanal', lieu: 'Campo de\' Fiori', quartier: 'Regola', prixUnitaireTND: 50, categorie: 'GASTRONOMIE' },
    { titre: 'Atelier traditionnel de confection de Pizza romaine', lieu: 'Via Cavour', quartier: 'Monti', prixUnitaireTND: 75, categorie: 'LOISIRS' },
    { titre: 'Soirée Opéra aux Thermes de Caracalla', lieu: 'Viale delle Terme di Caracalla', quartier: 'Aventino', prixUnitaireTND: 110, categorie: 'LOISIRS' },
    { titre: 'Croisière panoramique sur le Tibre au coucher du soleil', lieu: 'Pont Saint-Ange', quartier: 'Ponte', prixUnitaireTND: 55, categorie: 'EXCURSION' },
    { titre: 'Excursion d\'une journée à Tivoli & Jardins de la Villa d\'Este', lieu: 'Tivoli', quartier: 'Environs de Rome', prixUnitaireTND: 120, categorie: 'EXCURSION' }
  ],
  'Paris': [
    { titre: 'Musée du Louvre & Joconde', lieu: 'Rue de Rivoli', quartier: '1er Arr. / Palais-Royal', prixUnitaireTND: 90, categorie: 'MUSEE' },
    { titre: 'Musée d\'Orsay & Chefs-d\'œuvre Impressionnistes', lieu: 'Rue de la Légion d\'Honneur', quartier: '7e Arr. / Saint-Germain', prixUnitaireTND: 75, categorie: 'MUSEE' },
    { titre: 'Tour Eiffel & Sommet panoramique', lieu: 'Champ de Mars', quartier: '7e Arr. / Tour Eiffel', prixUnitaireTND: 115, categorie: 'MONUMENT' },
    { titre: 'Cathédrale Notre-Dame de Paris & Sainte-Chapelle', lieu: 'Île de la Cité', quartier: '4e Arr. / Cité', prixUnitaireTND: 55, categorie: 'MONUMENT' },
    { titre: 'Jardin du Luxembourg & Fontaine Médicis', lieu: 'Rue de Médicis', quartier: '6e Arr. / Quartier Latin', prixUnitaireTND: 25, categorie: 'PARC' },
    { titre: 'Jardin des Tuileries & Quais de Seine', lieu: 'Place de la Concorde', quartier: '1er Arr.', prixUnitaireTND: 25, categorie: 'PARC' },
    { titre: 'Dîner Bistro traditionnel à Saint-Germain-des-Prés', lieu: 'Boulevard Saint-Germain', quartier: 'Saint-Germain-des-Prés', prixUnitaireTND: 80, categorie: 'GASTRONOMIE' },
    { titre: 'Tour dégustation Fromages, Pains & Vins à Montmartre', lieu: 'Place du Tertre', quartier: '18e Arr. / Montmartre', prixUnitaireTND: 70, categorie: 'GASTRONOMIE' },
    { titre: 'Soirée Spectacle féerique au Moulin Rouge', lieu: 'Boulevard de Clichy', quartier: 'Pigalle', prixUnitaireTND: 160, categorie: 'LOISIRS' },
    { titre: 'Visite majestueuse de l\'Opéra Garnier', lieu: 'Place de l\'Opéra', quartier: '9e Arr. / Opéra', prixUnitaireTND: 65, categorie: 'LOISIRS' },
    { titre: 'Croisière en Bateau-Mouche sur la Seine illuminée', lieu: 'Port de la Bourdonnais', quartier: 'Tour Eiffel / Seine', prixUnitaireTND: 55, categorie: 'EXCURSION' },
    { titre: 'Excursion royale au Château de Versailles & Jardins', lieu: 'Château de Versailles', quartier: 'Versailles', prixUnitaireTND: 130, categorie: 'EXCURSION' }
  ],
  'Istanbul': [
    { titre: 'Palais de Topkapi & Trésor impérial du Sultan', lieu: 'Palais Topkapi', quartier: 'Cankurtaran / Sultanahmet', prixUnitaireTND: 80, categorie: 'MUSEE' },
    { titre: 'Citerne Basilique souterraine illuminée', lieu: 'Yerebatan Caddesi', quartier: 'Sultanahmet', prixUnitaireTND: 60, categorie: 'MUSEE' },
    { titre: 'Basilique Sainte-Sophie (Ayasofya)', lieu: 'Place Sainte-Sophie', quartier: 'Sultanahmet', prixUnitaireTND: 70, categorie: 'MONUMENT' },
    { titre: 'Mosquée Bleue & Tour de Galata', lieu: 'Bereketzade', quartier: 'Galata / Beyoğlu', prixUnitaireTND: 50, categorie: 'MONUMENT' },
    { titre: 'Parc Gülhane impérial & belvédère Bosphore', lieu: 'Kennedy Caddesi', quartier: 'Eminönü / Cankurtaran', prixUnitaireTND: 25, categorie: 'PARC' },
    { titre: 'Parc Emirgan & Colline panoramique de Çamlıca', lieu: 'Emirgan', quartier: 'Sarıyer / Bosphore', prixUnitaireTND: 35, categorie: 'PARC' },
    { titre: 'Tour Street Food, Mezzés & Baklava à Kadıköy', lieu: 'Marché aux poissons de Kadıköy', quartier: 'Kadiköy (Rive Asiatique)', prixUnitaireTND: 55, categorie: 'GASTRONOMIE' },
    { titre: 'Dîner Poissons & Mezzés sous le Pont de Galata', lieu: 'Pont de Galata', quartier: 'Karaköy / Eminönü', prixUnitaireTND: 65, categorie: 'GASTRONOMIE' },
    { titre: 'Hammam traditionnel d\'exception Kılıç Ali Paşa', lieu: 'Kemankeş Karamustafa Paşa', quartier: 'Karaköy', prixUnitaireTND: 130, categorie: 'LOISIRS' },
    { titre: 'Cérémonie mystique des Derviches Tourneurs', lieu: 'Centre culturel Hodjapasha', quartier: 'Sirkeci', prixUnitaireTND: 85, categorie: 'LOISIRS' },
    { titre: 'Croisière sur le Bosphore entre Europe et Asie', lieu: 'Embarcadère Eminönü', quartier: 'Eminönü', prixUnitaireTND: 75, categorie: 'EXCURSION' },
    { titre: 'Excursion en ferry vers les Îles des Princes (Büyükada)', lieu: 'Île de Büyükada', quartier: 'Îles des Princes', prixUnitaireTND: 70, categorie: 'EXCURSION' }
  ],
  'Kyoto': [
    { titre: 'Musée National de Kyoto & Arts anciens', lieu: 'Chayamacho', quartier: 'Higashiyama', prixUnitaireTND: 65, categorie: 'MUSEE' },
    { titre: 'Musée International du Manga de Kyoto', lieu: 'Karasuma Oike', quartier: 'Nakagyo-ku', prixUnitaireTND: 45, categorie: 'MUSEE' },
    { titre: 'Pavillon d\'Or (Kinkaku-ji) & Jardin Zen', lieu: 'Kinkakujicho', quartier: 'Kita-ku', prixUnitaireTND: 40, categorie: 'MONUMENT' },
    { titre: 'Sanctuaire Fushimi Inari-taisha & 10 000 Torii', lieu: 'Fukakusa Yabunouchicho', quartier: 'Fushimi', prixUnitaireTND: 50, categorie: 'MONUMENT' },
    { titre: 'Forêt magique de Bambous d\'Arashiyama', lieu: 'Arashiyama', quartier: 'Ukyo-ku', prixUnitaireTND: 45, categorie: 'PARC' },
    { titre: 'Promenade du Philosophe le long du canal bordé de cerisiers', lieu: 'Tetsugaku-no-Michi', quartier: 'Sakyo-ku', prixUnitaireTND: 30, categorie: 'PARC' },
    { titre: 'Dîner gastronomique Kaiseki traditionnel dans un Ryokan', lieu: 'Gion Hanamikoji', quartier: 'Gion', prixUnitaireTND: 130, categorie: 'GASTRONOMIE' },
    { titre: 'Tour de Street Food au Marché Nishiki ("Cuisine de Kyoto")', lieu: 'Nishikikoji Dori', quartier: 'Nakagyo-ku', prixUnitaireTND: 55, categorie: 'GASTRONOMIE' },
    { titre: 'Cérémonie ancestrale du Thé Matcha & spectacle Maiko', lieu: 'Gion Corner', quartier: 'Higashiyama', prixUnitaireTND: 110, categorie: 'LOISIRS' },
    { titre: 'Séance de méditation Zen au temple Daitoku-ji', lieu: 'Daitokujicho', quartier: 'Kita-ku', prixUnitaireTND: 60, categorie: 'LOISIRS' },
    { titre: 'Train romantique panoramique de la Sagano le long des gorges', lieu: 'Gorges de Hozu', quartier: 'Sagano', prixUnitaireTND: 75, categorie: 'EXCURSION' },
    { titre: 'Excursion spirituelle au village de montagne de Kurama & Kibune', lieu: 'Mont Kurama', quartier: 'Nord Kyoto', prixUnitaireTND: 70, categorie: 'EXCURSION' }
  ],
  'Tokyo': [
    { titre: 'TeamLab Planets - Musée d\'Art immersif numérique', lieu: 'Toyosu', quartier: 'Koto-ku / Toyosu', prixUnitaireTND: 110, categorie: 'MUSEE' },
    { titre: 'Musée National de Tokyo à Ueno', lieu: 'Parc d\'Ueno', quartier: 'Taito-ku / Ueno', prixUnitaireTND: 60, categorie: 'MUSEE' },
    { titre: 'Temple Senso-ji d\'Asakusa & Pagode à 5 étages', lieu: 'Asakusa', quartier: 'Taito-ku / Asakusa', prixUnitaireTND: 40, categorie: 'MONUMENT' },
    { titre: 'Sanctuaire Meiji-jingu & Porte Torii en bois de cèdre', lieu: 'Yoyogikamizonocho', quartier: 'Shibuya / Harajuku', prixUnitaireTND: 35, categorie: 'MONUMENT' },
    { titre: 'Jardin national Shinjuku Gyoen & serres impériales', lieu: 'Naitomachi', quartier: 'Shinjuku', prixUnitaireTND: 35, categorie: 'PARC' },
    { titre: 'Jardins féodaux Hama-Rikyū sur la baie de Tokyo', lieu: 'Hamarikyuteien', quartier: 'Chuo-ku / Shiodome', prixUnitaireTND: 30, categorie: 'PARC' },
    { titre: 'Tour gastronomique de Street Food au Marché de Tsukiji', lieu: 'Tsukiji Outer Market', quartier: 'Tsukiji / Chuo', prixUnitaireTND: 65, categorie: 'GASTRONOMIE' },
    { titre: 'Dîner d\'exception Omakase Sushi à Ginza', lieu: 'Ginza 6', quartier: 'Ginza', prixUnitaireTND: 150, categorie: 'GASTRONOMIE' },
    { titre: 'Détente en Onsen traditionnel japonais & bains chauds', lieu: 'Thermes d\'Oedo', quartier: 'Odaiba', prixUnitaireTND: 80, categorie: 'LOISIRS' },
    { titre: 'Immersion Gaming, Arcade & Robotique à Akihabara', lieu: 'Electric Town', quartier: 'Akihabara', prixUnitaireTND: 60, categorie: 'LOISIRS' },
    { titre: 'Excursion guidée d\'une journée au Mont Fuji & Lac Kawaguchiko', lieu: 'Mont Fuji', quartier: 'Préfecture de Yamanashi', prixUnitaireTND: 170, categorie: 'EXCURSION' },
    { titre: 'Croisière fluviale sur la rivière Sumida vers l\'île d\'Odaiba', lieu: 'Embarcadère Asakusa', quartier: 'Asakusa / Sumida', prixUnitaireTND: 60, categorie: 'EXCURSION' }
  ],
  'Tunis': [
    { titre: 'Musée National du Bardo & Collection mondiale de mosaïques', lieu: 'Palais du Bardo', quartier: 'Le Bardo', prixUnitaireTND: 35, categorie: 'MUSEE' },
    { titre: 'Musée des Arts & Traditions Populaires Dar Ben Abdallah', lieu: 'Rue Ben Abdallah', quartier: 'Médina Sud', prixUnitaireTND: 25, categorie: 'MUSEE' },
    { titre: 'Médina historique de Tunis & Grande Mosquée Zitouna', lieu: 'Rue Jamaa Ezzitouna', quartier: 'Médina de Tunis', prixUnitaireTND: 25, categorie: 'MONUMENT' },
    { titre: 'Cité antique de Carthage, Colline de Byrsa & Thermes d\'Antonin', lieu: 'Site archéologique de Carthage', quartier: 'Carthage', prixUnitaireTND: 35, categorie: 'MONUMENT' },
    { titre: 'Colline blanche & bleue panoramique de Sidi Bou Saïd', lieu: 'Rue Habib Thameur', quartier: 'Sidi Bou Saïd', prixUnitaireTND: 20, categorie: 'PARC' },
    { titre: 'Parc du Belvédère & Koubba andalouse', lieu: 'Avenue Taïeb Mehiri', quartier: 'Belvédère', prixUnitaireTND: 15, categorie: 'PARC' },
    { titre: 'Dîner gastronomique tunisien d\'exception au Dar El Jeld', lieu: '5 Rue Dar El Jeld', quartier: 'Médina de Tunis', prixUnitaireTND: 75, categorie: 'GASTRONOMIE' },
    { titre: 'Dégustation Bambalouni croustillant & Thé à la menthe aux pignons', lieu: 'Café des Délices', quartier: 'Sidi Bou Saïd', prixUnitaireTND: 20, categorie: 'GASTRONOMIE' },
    { titre: 'Hammam traditionnel authentique El-Kachachine', lieu: 'Souk El Kachachine', quartier: 'Médina de Tunis', prixUnitaireTND: 40, categorie: 'LOISIRS' },
    { titre: 'Soirée musicale Malouf au Palais Ennejma Ezzahra', lieu: 'Centre des Musiques Arabes et Méditerranéennes', quartier: 'Sidi Bou Saïd', prixUnitaireTND: 45, categorie: 'LOISIRS' },
    { titre: 'Excursion complète Sidi Bou Saïd, Carthage & Port de La Goulette', lieu: 'Baie de Tunis', quartier: 'Banlieue Nord', prixUnitaireTND: 50, categorie: 'EXCURSION' },
    { titre: 'Excursion découverte d\'une journée au site romain de Dougga', lieu: 'Thugga / Dougga', quartier: 'Gouvernorat de Béja', prixUnitaireTND: 80, categorie: 'EXCURSION' }
  ],
  'Barcelone': [
    { titre: 'Musée Picasso & Palais médiéval Berenguer', lieu: 'Carrer de Montcada', quartier: 'El Born', prixUnitaireTND: 65, categorie: 'MUSEE' },
    { titre: 'Fondation Joan Miró & Art Moderne', lieu: 'Parc de Montjuïc', quartier: 'Sants-Montjuïc', prixUnitaireTND: 60, categorie: 'MUSEE' },
    { titre: 'Basilique de la Sagrada Família & ascension des Tours', lieu: 'Carrer de Mallorca', quartier: 'Eixample', prixUnitaireTND: 95, categorie: 'MONUMENT' },
    { titre: 'Casa Batlló & Casa Milà de Gaudí', lieu: 'Passeig de Gràcia', quartier: 'Eixample', prixUnitaireTND: 85, categorie: 'MONUMENT' },
    { titre: 'Parc Güell monumental & vue sur Barcelone', lieu: 'Parc Güell', quartier: 'Gràcia', prixUnitaireTND: 45, categorie: 'PARC' },
    { titre: 'Parc de la Ciutadella & Cascade monumentale', lieu: 'Passeig de Picasso', quartier: 'Ciutat Vella', prixUnitaireTND: 25, categorie: 'PARC' },
    { titre: 'Tour des Tapas & dégustation au Marché de la Boqueria', lieu: 'Mercat de la Boqueria', quartier: 'Raval / Ramblas', prixUnitaireTND: 65, categorie: 'GASTRONOMIE' },
    { titre: 'Dîner Paella traditionnelle de fruits de mer à la Barceloneta', lieu: 'Passeig de Joan de Borbó', quartier: 'La Barceloneta', prixUnitaireTND: 75, categorie: 'GASTRONOMIE' },
    { titre: 'Soirée authentique Flamenco au Tablao Cordobés', lieu: 'La Rambla', quartier: 'Gòtic', prixUnitaireTND: 110, categorie: 'LOISIRS' },
    { titre: 'Téléphérique du port de Montjuïc & château panoramique', lieu: 'Montjuïc', quartier: 'Sants-Montjuïc', prixUnitaireTND: 55, categorie: 'LOISIRS' },
    { titre: 'Croisière en catamaran sur la côte méditerranéenne au coucher du soleil', lieu: 'Port Vell', quartier: 'Port Vell', prixUnitaireTND: 70, categorie: 'EXCURSION' },
    { titre: 'Excursion d\'une journée au monastère sacré de Montserrat', lieu: 'Montagne de Montserrat', quartier: 'Montserrat', prixUnitaireTND: 125, categorie: 'EXCURSION' }
  ]
};

// 1. Mise à jour de l'interface en début de fichier
const headerPart = `export interface ExperienceCatalogue {
  id?: string;
  titre: string;
  lieu: string;
  quartier: string;
  prixUnitaireTND: number;
  categorie: string; // 'MUSEE' | 'MONUMENT' | 'PARC' | 'GASTRONOMIE' | 'LOISIRS' | 'EXCURSION'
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
  { code: 'ALL', nom: 'Toutes les catégories', icone: 'bi-grid-fill', description: 'Toutes les activités réelles de la ville', couleurBg: '#0A192F', couleurText: '#FFFFFF' },
  { code: 'MUSEE', nom: 'Musées & Expos', icone: 'bi-bank', description: 'Musées, galeries d\'art et patrimoine culturel', couleurBg: '#EEF2FF', couleurText: '#4F46E5' },
  { code: 'MONUMENT', nom: 'Monuments & Histoire', icone: 'bi-building', description: 'Monuments, châteaux, temples et sites historiques', couleurBg: '#FEF3C7', couleurText: '#D97706' },
  { code: 'PARC', nom: 'Parcs & Nature', icone: 'bi-tree-fill', description: 'Parcs, jardins botaniques et panoramas', couleurBg: '#ECFDF5', couleurText: '#059669' },
  { code: 'GASTRONOMIE', nom: 'Gastronomie & Cafés', icone: 'bi-cup-hot-fill', description: 'Restaurants typiques, street food et dégustations', couleurBg: '#FFF7ED', couleurText: '#EA580C' },
  { code: 'LOISIRS', nom: 'Loisirs & Spectacles', icone: 'bi-ticket-perforated-fill', description: 'Spectacles, thermes, théâtres et sensations', couleurBg: '#FAF5FF', couleurText: '#9333EA' },
  { code: 'EXCURSION', nom: 'Croisières & Excursions', icone: 'bi-compass-fill', description: 'Croisières, balades en bateau et day-trips', couleurBg: '#F0F9FF', couleurText: '#0284C7' }
];

export function determinerCategorie(titre: string, lieu: string = '', catInitiale?: string): string {
  if (catInitiale && catInitiale !== 'ALL' && catInitiale !== 'AUTRE') {
    return catInitiale;
  }
  const text = (titre + ' ' + (lieu || '')).toLowerCase();
  if (text.includes('croisi') || text.includes('bateau') || text.includes('ferry') || text.includes('safari') || text.includes('excursion') || text.includes('kayak') || text.includes('montgolfi') || text.includes('dune') || text.includes('volcan') || text.includes('day-trip')) {
    return 'EXCURSION';
  }
  if (text.includes('musée') || text.includes('museum') || text.includes('galerie') || text.includes('expo') || text.includes('louvre') || text.includes('prado') || text.includes('uffizi') || text.includes('van gogh') || text.includes('hermitage') || text.includes('rijksmuseum') || text.includes('moma') || text.includes('orangerie') || text.includes('bardo') || text.includes('bibliothèque') || text.includes('collection')) {
    return 'MUSEE';
  }
  if (text.includes('parc') || text.includes('jardin') || text.includes('forêt') || text.includes('nature') || text.includes('lac') || text.includes('cascade') || text.includes('plage') || text.includes('oasis') || text.includes('vondelpark') || text.includes('central park') || text.includes('güell') || text.includes('arashiyama') || text.includes('colline') || text.includes('promenade') || text.includes('belvédère')) {
    return 'PARC';
  }
  if (text.includes('dîner') || text.includes('restaurant') || text.includes('tapas') || text.includes('food') || text.includes('dégustation') || text.includes('cuisine') || text.includes('mezzé') || text.includes('asado') || text.includes('café') || text.includes('thé') || text.includes('marché') || text.includes('boqueria') || text.includes('pâtisserie') || text.includes('gourmand') || text.includes('brunch') || text.includes('vin') || text.includes('vignoble') || text.includes('fromage') || text.includes('bambalouni') || text.includes('pizza') || text.includes('sushi') || text.includes('ramen')) {
    return 'GASTRONOMIE';
  }
  if (text.includes('spectacle') || text.includes('théâtre') || text.includes('opéra') || text.includes('danse') || text.includes('tango') || text.includes('bains') || text.includes('thermes') || text.includes('hammam') || text.includes('aquarium') || text.includes('sky tower') || text.includes('téléphérique') || text.includes('concert') || text.includes('tyrolienne') || text.includes('plongée') || text.includes('cinema') || text.includes('tivoli') || text.includes('onsen') || text.includes('spa') || text.includes('flamenco') || text.includes('cabaret') || text.includes('moulin rouge') || text.includes('karaoké')) {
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
`;

const mondeIndex = content.indexOf('export const MONDE_DESTINATIONS: DestinationItem[] = [');
if (mondeIndex === -1) {
  console.error("Impossible de trouver MONDE_DESTINATIONS");
  process.exit(1);
}

const restOfFile = content.substring(mondeIndex);
let updatedRest = restOfFile;

for (const [nomVille, acts] of Object.entries(enrichments)) {
  const pattern = new RegExp(`(nom:\\s*'${nomVille}',[\\s\\S]*?activites:\\s*\\[)[\\s\\S]*?(\\]\\s*\\})`, 'm');
  const actsJson = acts.map(a => `      { titre: ${JSON.stringify(a.titre)}, lieu: ${JSON.stringify(a.lieu)}, quartier: ${JSON.stringify(a.quartier)}, prixUnitaireTND: ${a.prixUnitaireTND}, categorie: '${a.categorie}' }`).join(',\n');
  if (pattern.test(updatedRest)) {
    updatedRest = updatedRest.replace(pattern, `$1\n${actsJson}\n    $2`);
    console.log(`Enriched destination: ${nomVille}`);
  } else {
    console.warn(`Pattern not matched for: ${nomVille}`);
  }
}

// Ajouter categorie aux autres activités
updatedRest = updatedRest.replace(/\{\s*titre:\s*([^,]+),\s*lieu:\s*([^,]+),\s*quartier:\s*([^,]+),\s*prixUnitaireTND:\s*(\d+)\s*\}/g, (match, t, l, q, p) => {
  const cleanTitle = t.replace(/['"`]/g, '').trim();
  const cleanLieu = l.replace(/['"`]/g, '').trim();
  const cat = (function(text) {
    text = text.toLowerCase();
    if (text.includes('croisi') || text.includes('bateau') || text.includes('ferry') || text.includes('safari') || text.includes('excursion') || text.includes('kayak') || text.includes('montgolfi') || text.includes('dune') || text.includes('volcan')) return 'EXCURSION';
    if (text.includes('musée') || text.includes('museum') || text.includes('galerie') || text.includes('expo') || text.includes('louvre') || text.includes('prado') || text.includes('uffizi') || text.includes('van gogh') || text.includes('bardo')) return 'MUSEE';
    if (text.includes('parc') || text.includes('jardin') || text.includes('forêt') || text.includes('nature') || text.includes('lac') || text.includes('cascade') || text.includes('plage') || text.includes('oasis') || text.includes('vondelpark') || text.includes('güell') || text.includes('colline')) return 'PARC';
    if (text.includes('dîner') || text.includes('restaurant') || text.includes('tapas') || text.includes('food') || text.includes('dégustation') || text.includes('cuisine') || text.includes('mezzé') || text.includes('asado') || text.includes('café') || text.includes('thé') || text.includes('marché') || text.includes('vin') || text.includes('vignoble')) return 'GASTRONOMIE';
    if (text.includes('spectacle') || text.includes('théâtre') || text.includes('opéra') || text.includes('danse') || text.includes('tango') || text.includes('bains') || text.includes('thermes') || text.includes('hammam') || text.includes('aquarium') || text.includes('tivoli') || text.includes('flamenco')) return 'LOISIRS';
    return 'MONUMENT';
  })(cleanTitle + ' ' + cleanLieu);

  return `{ titre: ${t}, lieu: ${l}, quartier: ${q}, prixUnitaireTND: ${p}, categorie: '${cat}' }`;
});

const bottomFunctionPattern = /\/\/\s*Dédoublonnage et tri alphabétique[\s\S]*$/;
const bottomCode = `// Dédoublonnage et tri alphabétique strict A-Z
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
 * Couvre l'ensemble des catégories (MUSEE, MONUMENT, PARC, GASTRONOMIE, LOISIRS, EXCURSION).
 * Si une catégorie n'a pas d'activité enregistrée pour cette ville, elle est complétée avec une activité réelle locale.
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
      { id: 'gen-mon', titre: \`Cœur historique & Forteresse de \${nomVille}\`, lieu: \`Vieille ville de \${nomVille}\`, quartier: 'Centre Historique', prixUnitaireTND: 45, categorie: 'MONUMENT', selectionne: true, nbParticipants: nb },
      { id: 'gen-mus', titre: \`Musée National d'Art et d'Histoire de \${nomVille}\`, lieu: \`Musée Central de \${nomVille}\`, quartier: 'Quartier des Arts', prixUnitaireTND: 50, categorie: 'MUSEE', selectionne: true, nbParticipants: nb },
      { id: 'gen-parc', titre: \`Jardins botaniques & Grand Parc de \${nomVille}\`, lieu: \`Parc public de \${nomVille}\`, quartier: 'Espaces Verts', prixUnitaireTND: 25, categorie: 'PARC', selectionne: true, nbParticipants: nb },
      { id: 'gen-gastr', titre: \`Dîner traditionnel & Spécialités culinaires locales\`, lieu: \`Restaurant typique de \${nomVille}\`, quartier: 'Quartier Gourmand', prixUnitaireTND: 65, categorie: 'GASTRONOMIE', selectionne: true, nbParticipants: nb },
      { id: 'gen-loisir', titre: \`Soirée Spectacle musical & Bains détente de \${nomVille}\`, lieu: \`Espace culturel de \${nomVille}\`, quartier: 'Centre Culturel', prixUnitaireTND: 55, categorie: 'LOISIRS', selectionne: false, nbParticipants: nb },
      { id: 'gen-exc', titre: \`Croisière panoramique & Excursion d'une journée autour de \${nomVille}\`, lieu: \`Belvédère & Rive de \${nomVille}\`, quartier: 'Environs', prixUnitaireTND: 70, categorie: 'EXCURSION', selectionne: false, nbParticipants: nb }
    ];
  }

  // Vérifier que chaque grande catégorie possède au moins une activité disponible pour cette ville
  const categoriesRequises = [
    { code: 'MUSEE', titre: \`Musée d'Art & Galerie du Patrimoine de \${nomVille}\`, lieu: \`Musée des Beaux-Arts\`, quartier: 'Quartier des Musées', prix: 50 },
    { code: 'MONUMENT', titre: \`Monuments historiques & Basilique / Remparts de \${nomVille}\`, lieu: \`Place Centrale\`, quartier: 'Vieille Ville', prix: 40 },
    { code: 'PARC', titre: \`Parc public & Balade verdoyante au belvédère de \${nomVille}\`, lieu: \`Grand Parc\`, quartier: 'Espaces Naturels', prix: 20 },
    { code: 'GASTRONOMIE', titre: \`Tour gastronomique & Dégustation de spécialités au marché de \${nomVille}\`, lieu: \`Halles gourmandes\`, quartier: 'Marché Central', prix: 60 },
    { code: 'LOISIRS', titre: \`Soirée Théâtre traditionnel & Loisirs culturels à \${nomVille}\`, lieu: \`Scène culturelle\`, quartier: 'Quartier des Spectacles', prix: 55 },
    { code: 'EXCURSION', titre: \`Excursion panoramique guidée & Croisière à \${nomVille}\`, lieu: \`Embarcadère / Panorama\`, quartier: 'Front de mer / Fleuve', prix: 65 }
  ];

  for (const req of categoriesRequises) {
    const existe = activitesDeBase.some(a => a.categorie === req.code);
    if (!existe) {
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
`;

const finalContent = headerPart + updatedRest.replace(bottomFunctionPattern, bottomCode);
fs.writeFileSync(catalogPath, finalContent, 'utf8');
console.log('Successfully updated destinations-catalog.ts');
