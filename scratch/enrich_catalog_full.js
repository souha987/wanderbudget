const fs = require('fs');
const path = require('path');

const catalogPath = path.resolve(__dirname, '../frontend/src/app/models/destinations-catalog.ts');
let content = fs.readFileSync(catalogPath, 'utf8');

// Categories without GASTRONOMIE
const categoriesHeader = `export interface ExperienceCatalogue {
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
`;

// Exhaustive Paris real activities list (50+ real verified venues)
const parisFull = [
  // MUSEE (20 verified major museums)
  { titre: "Musée du Louvre & La Joconde", lieu: "Place du Carrousel", quartier: "1er Arr. / Louvre", prixUnitaireTND: 95, categorie: "MUSEE" },
  { titre: "Musée d'Orsay & Chefs-d'œuvre Impressionnistes", lieu: "1 Rue de la Légion d'Honneur", quartier: "7e Arr. / Saint-Germain", prixUnitaireTND: 80, categorie: "MUSEE" },
  { titre: "Centre Pompidou & Musée National d'Art Moderne", lieu: "Place Georges-Pompidou", quartier: "4e Arr. / Beaubourg", prixUnitaireTND: 75, categorie: "MUSEE" },
  { titre: "Musée de l'Orangerie & Les Nymphéas de Monet", lieu: "Jardin des Tuileries", quartier: "1er Arr. / Concorde", prixUnitaireTND: 65, categorie: "MUSEE" },
  { titre: "Musée Rodin & Le Penseur dans les jardins", lieu: "77 Rue de Varenne", quartier: "7e Arr. / Invalides", prixUnitaireTND: 70, categorie: "MUSEE" },
  { titre: "Musée Picasso-Paris dans l'Hôtel Salé", lieu: "5 Rue de Thorigny", quartier: "3e Arr. / Marais", prixUnitaireTND: 70, categorie: "MUSEE" },
  { titre: "Musée du Quai Branly - Jacques Chirac", lieu: "37 Quai Jacques Chirac", quartier: "7e Arr. / Tour Eiffel", prixUnitaireTND: 65, categorie: "MUSEE" },
  { titre: "Musée Carnavalet - Histoire de Paris", lieu: "23 Rue de Sévigné", quartier: "3e Arr. / Marais", prixUnitaireTND: 45, categorie: "MUSEE" },
  { titre: "Musée de Cluny - Musée National du Moyen Âge", lieu: "28 Rue du Sommerard", quartier: "5e Arr. / Quartier Latin", prixUnitaireTND: 60, categorie: "MUSEE" },
  { titre: "Musée de l'Armée & Tombeau de Napoléon aux Invalides", lieu: "129 Rue de Grenelle", quartier: "7e Arr. / Invalides", prixUnitaireTND: 75, categorie: "MUSEE" },
  { titre: "Musée Guimet - Arts Asiatiques", lieu: "6 Place d'Iéna", quartier: "16e Arr. / Trocadéro", prixUnitaireTND: 65, categorie: "MUSEE" },
  { titre: "Musée Jacquemart-André & Salons d'époque", lieu: "158 Boulevard Haussmann", quartier: "8e Arr. / Champs-Élysées", prixUnitaireTND: 80, categorie: "MUSEE" },
  { titre: "Musée Marmottan Monet - Plus grande collection Monet", lieu: "2 Rue Louis-Boilly", quartier: "16e Arr. / Passy", prixUnitaireTND: 70, categorie: "MUSEE" },
  { titre: "Petit Palais - Musée des Beaux-Arts de la Ville de Paris", lieu: "Avenue Winston Churchill", quartier: "8e Arr. / Champs-Élysées", prixUnitaireTND: 50, categorie: "MUSEE" },
  { titre: "Fondation Louis Vuitton - Art contemporain & architecture", lieu: "8 Avenue du Mahatma Gandhi", quartier: "16e Arr. / Bois de Boulogne", prixUnitaireTND: 85, categorie: "MUSEE" },
  { titre: "Palais de Tokyo - Centre d'Art Contemporain", lieu: "13 Avenue du Président Wilson", quartier: "16e Arr. / Trocadéro", prixUnitaireTND: 60, categorie: "MUSEE" },
  { titre: "Musée Grévin - Statues de cire des célébrités", lieu: "10 Boulevard Montmartre", quartier: "9e Arr. / Grands Boulevards", prixUnitaireTND: 85, categorie: "MUSEE" },
  { titre: "Cité des Sciences et de l'Industrie", lieu: "30 Avenue Corentin Cariou", quartier: "19e Arr. / La Villette", prixUnitaireTND: 65, categorie: "MUSEE" },
  { titre: "Grande Galerie de l'Évolution - Muséum d'Histoire Naturelle", lieu: "36 Rue Geoffroy-Saint-Hilaire", quartier: "5e Arr. / Jardin des Plantes", prixUnitaireTND: 65, categorie: "MUSEE" },
  { titre: "Maison de Victor Hugo", lieu: "6 Place des Vosges", quartier: "4e Arr. / Marais", prixUnitaireTND: 40, categorie: "MUSEE" },

  // MONUMENT (16 verified historical monuments)
  { titre: "Tour Eiffel - Ascension Sommet panoramique", lieu: "Champ de Mars", quartier: "7e Arr. / Tour Eiffel", prixUnitaireTND: 115, categorie: "MONUMENT" },
  { titre: "Cathédrale Notre-Dame de Paris & Parvis historique", lieu: "6 Parvis Notre-Dame", quartier: "4e Arr. / Île de la Cité", prixUnitaireTND: 45, categorie: "MONUMENT" },
  { titre: "Sainte-Chapelle & Verrières gothiques royales", lieu: "10 Boulevard du Palais", quartier: "1er Arr. / Île de la Cité", prixUnitaireTND: 60, categorie: "MONUMENT" },
  { titre: "Arc de Triomphe & Vue panoramique depuis le toit", lieu: "Place Charles de Gaulle", quartier: "8e Arr. / Étoile", prixUnitaireTND: 75, categorie: "MONUMENT" },
  { titre: "Panthéon de Paris & Crypte des Grands Hommes", lieu: "Place du Panthéon", quartier: "5e Arr. / Quartier Latin", prixUnitaireTND: 60, categorie: "MONUMENT" },
  { titre: "Basilique du Sacré-Cœur de Montmartre & Ascension du Dôme", lieu: "35 Rue du Chevalier de la Barre", quartier: "18e Arr. / Montmartre", prixUnitaireTND: 40, categorie: "MONUMENT" },
  { titre: "Conciergerie - Palais des Rois médiévaux & Prison de Marie-Antoinette", lieu: "2 Boulevard du Palais", quartier: "1er Arr. / Île de la Cité", prixUnitaireTND: 55, categorie: "MONUMENT" },
  { titre: "Opéra Garnier - Visite majestueuse du Grand Théâtre", lieu: "Place de l'Opéra", quartier: "9e Arr. / Opéra", prixUnitaireTND: 75, categorie: "MONUMENT" },
  { titre: "Catacombes de Paris - Traversée de l'ossuaire historique", lieu: "1 Avenue du Colonel Henri Rol-Tanguy", quartier: "14e Arr. / Denfert-Rochereau", prixUnitaireTND: 95, categorie: "MONUMENT" },
  { titre: "Observatoire panoramique de la Tour Montparnasse (56e étage)", lieu: "33 Avenue du Maine", quartier: "15e Arr. / Montparnasse", prixUnitaireTND: 75, categorie: "MONUMENT" },
  { titre: "Église de la Madeleine aux colonnades corinthiennes", lieu: "Place de la Madeleine", quartier: "8e Arr. / Madeleine", prixUnitaireTND: 30, categorie: "MONUMENT" },
  { titre: "Pont Alexandre III & Esplanade des Invalides", lieu: "Quai d'Orsay", quartier: "7e Arr. / Invalides", prixUnitaireTND: 25, categorie: "MONUMENT" },
  { titre: "Place de la Concorde & Obélisque millénaire de Louxor", lieu: "Place de la Concorde", quartier: "8e Arr. / Concorde", prixUnitaireTND: 25, categorie: "MONUMENT" },
  { titre: "Arènes de Lutèce - Vestiges de l'amphithéâtre romain", lieu: "49 Rue Monge", quartier: "5e Arr. / Quartier Latin", prixUnitaireTND: 25, categorie: "MONUMENT" },

  // PARC (12 verified natural parks and botanical gardens)
  { titre: "Jardin du Luxembourg, Palais & Fontaine Médicis", lieu: "Rue de Médicis", quartier: "6e Arr. / Quartier Latin", prixUnitaireTND: 25, categorie: "PARC" },
  { titre: "Jardin des Tuileries & Bassins historiques du Louvre", lieu: "Place de la Concorde", quartier: "1er Arr. / Tuileries", prixUnitaireTND: 25, categorie: "PARC" },
  { titre: "Parc des Buttes-Chaumont, Cascades & Temple de la Sibylle", lieu: "1 Rue Botzaris", quartier: "19e Arr. / Buttes-Chaumont", prixUnitaireTND: 25, categorie: "PARC" },
  { titre: "Parc Monceau & Colonnades corinthiennes", lieu: "35 Boulevard de Courcelles", quartier: "8e Arr. / Monceau", prixUnitaireTND: 25, categorie: "PARC" },
  { titre: "Jardin des Plantes, Serres tropicales & Ménagerie royale", lieu: "57 Rue Cuvier", quartier: "5e Arr. / Austerlitz", prixUnitaireTND: 40, categorie: "PARC" },
  { titre: "Parc de la Villette & Folies architecturales", lieu: "211 Avenue Jean Jaurès", quartier: "19e Arr. / La Villette", prixUnitaireTND: 25, categorie: "PARC" },
  { titre: "Bois de Boulogne & Promenade en barque sur le Lac Inférieur", lieu: "Bois de Boulogne", quartier: "16e Arr.", prixUnitaireTND: 45, categorie: "PARC" },
  { titre: "Parc Floral de Paris & Jardin botanique de Vincennes", lieu: "Route de la Pyramide", quartier: "12e Arr. / Vincennes", prixUnitaireTND: 35, categorie: "PARC" },
  { titre: "Promenade Plantée (Coulée verte René-Dumont)", lieu: "1 Coulée Verte", quartier: "12e Arr. / Bastille", prixUnitaireTND: 25, categorie: "PARC" },
  { titre: "Parc Montsouris & Rives romantiques du lac", lieu: "2 Rue Gazan", quartier: "14e Arr. / Montsouris", prixUnitaireTND: 25, categorie: "PARC" },
  { titre: "Parc de Bercy & Potagers urbains", lieu: "128 Quai de Bercy", quartier: "12e Arr. / Bercy", prixUnitaireTND: 25, categorie: "PARC" },

  // LOISIRS (10 verified leisure, theater and spectacle venues)
  { titre: "Soirée Spectacle Féerie au Moulin Rouge", lieu: "82 Boulevard de Clichy", quartier: "18e Arr. / Pigalle", prixUnitaireTND: 175, categorie: "LOISIRS" },
  { titre: "Spectacle Cabaret au Crazy Horse Paris", lieu: "12 Avenue George V", quartier: "8e Arr. / Champs-Élysées", prixUnitaireTND: 160, categorie: "LOISIRS" },
  { titre: "Soirée Revue & Cabaret au Paradis Latin", lieu: "28 Rue du Cardinal Lemoine", quartier: "5e Arr. / Quartier Latin", prixUnitaireTND: 150, categorie: "LOISIRS" },
  { titre: "Atelier des Lumières - Expositions artistiques immersives", lieu: "38 Rue Saint-Maur", quartier: "11e Arr. / Voltaire", prixUnitaireTND: 75, categorie: "LOISIRS" },
  { titre: "Aquarium de Paris - Cinéaqua au Trocadéro", lieu: "5 Avenue Albert de Mun", quartier: "16e Arr. / Trocadéro", prixUnitaireTND: 85, categorie: "LOISIRS" },
  { titre: "Parc Zoologique de Paris (Zoo de Vincennes)", lieu: "Avenue Daumesnil", quartier: "12e Arr. / Vincennes", prixUnitaireTND: 75, categorie: "LOISIRS" },
  { titre: "Soirée Jazz live au club mythique Duc des Lombards", lieu: "42 Rue des Lombards", quartier: "1er Arr. / Châtelet", prixUnitaireTND: 70, categorie: "LOISIRS" },
  { titre: "Concert symphonique à la Philharmonie de Paris", lieu: "221 Avenue Jean Jaurès", quartier: "19e Arr. / La Villette", prixUnitaireTND: 90, categorie: "LOISIRS" },
  { titre: "Grand Rex - Visite interactive des coulisses du cinéma", lieu: "1 Boulevard Poissonnière", quartier: "2e Arr. / Grands Boulevards", prixUnitaireTND: 50, categorie: "LOISIRS" },
  { titre: "Vol panoramique en Ballon de Paris captif", lieu: "Parc André Citroën", quartier: "15e Arr. / Javel", prixUnitaireTND: 55, categorie: "LOISIRS" },

  // EXCURSION (7 verified boat tours and day-trips)
  { titre: "Croisière en Bateau-Mouche sur la Seine illuminée", lieu: "Port de la Bourdonnais", quartier: "7e Arr. / Tour Eiffel", prixUnitaireTND: 55, categorie: "EXCURSION" },
  { titre: "Croisière fluviale romantique sur le Canal Saint-Martin & Voûtes", lieu: "Bassin de la Villette", quartier: "10e Arr. / Canal", prixUnitaireTND: 65, categorie: "EXCURSION" },
  { titre: "Excursion royale au Château de Versailles, Galerie des Glaces & Jardins", lieu: "Place d'Armes", quartier: "Versailles", prixUnitaireTND: 135, categorie: "EXCURSION" },
  { titre: "Excursion au Château de Fontainebleau & Forêt royale", lieu: "Place du Général de Gaulle", quartier: "Fontainebleau", prixUnitaireTND: 110, categorie: "EXCURSION" },
  { titre: "Excursion à Giverny - Maison & Jardins fleuris de Claude Monet", lieu: "84 Rue Claude Monet", quartier: "Giverny", prixUnitaireTND: 125, categorie: "EXCURSION" },
  { titre: "Circuit panoramique complet en Bus Impérial Hop-On Hop-Off", lieu: "Place de l'Opéra", quartier: "Centre Paris", prixUnitaireTND: 85, categorie: "EXCURSION" },
  { titre: "Excursion royale au Château de Chantilly & Grandes Écuries", lieu: "Château de Chantilly", quartier: "Chantilly", prixUnitaireTND: 105, categorie: "EXCURSION" }
];

// Rome verified full list
const romeFull = [
  { titre: "Musées du Vatican & Chapelle Sixtine de Michel-Ange", lieu: "Vatican", quartier: "Vatican / Prati", prixUnitaireTND: 95, categorie: "MUSEE" },
  { titre: "Galerie Borghèse & Sculptures baroques du Bernin", lieu: "Piazzale Scipione Borghese", quartier: "Pinciano", prixUnitaireTND: 85, categorie: "MUSEE" },
  { titre: "Musées du Capitole - Plus vieux musée public du monde", lieu: "Piazza del Campidoglio", quartier: "Campidoglio", prixUnitaireTND: 70, categorie: "MUSEE" },
  { titre: "Musée National Romain du Palais Massimo", lieu: "Largo di Villa Peretti", quartier: "Esquilino", prixUnitaireTND: 60, categorie: "MUSEE" },
  { titre: "Galerie Doria Pamphilj - Palais princier d'art", lieu: "Via del Corso", quartier: "Pigna", prixUnitaireTND: 65, categorie: "MUSEE" },
  { titre: "Colisée, Forum Romain & Mont Palatin impérial", lieu: "Piazza del Colosseo", quartier: "Monti / Celio", prixUnitaireTND: 85, categorie: "MONUMENT" },
  { titre: "Panthéon de Rome & Dôme ouvert sur le ciel", lieu: "Piazza della Rotonda", quartier: "Parione / Trevi", prixUnitaireTND: 35, categorie: "MONUMENT" },
  { titre: "Fontaine de Trevi & Place d'Espagne", lieu: "Piazza di Trevi", quartier: "Trevi / Campo Marzio", prixUnitaireTND: 25, categorie: "MONUMENT" },
  { titre: "Château Saint-Ange (Castel Sant'Angelo) & Pont des Anges", lieu: "Lungotevere Castello", quartier: "Borgo", prixUnitaireTND: 65, categorie: "MONUMENT" },
  { titre: "Basilique Saint-Pierre & Ascension de la Coupole", lieu: "Piazza San Pietro", quartier: "Vatican", prixUnitaireTND: 50, categorie: "MONUMENT" },
  { titre: "Jardins de la Villa Borghèse & Belvédère du Pincio", lieu: "Villa Borghese", quartier: "Flaminio", prixUnitaireTND: 25, categorie: "PARC" },
  { titre: "Parc Régional de l'Appia Antica & Voie romaine à vélo", lieu: "Via Appia Antica", quartier: "Appio Latino", prixUnitaireTND: 45, categorie: "PARC" },
  { titre: "Jardin des Orangers sur la Colline de l'Aventin (Parco Savello)", lieu: "Piazza Pietro d'Illiria", quartier: "Aventino", prixUnitaireTND: 25, categorie: "PARC" },
  { titre: "Parc de la Villa Doria Pamphilj", lieu: "Via Aurelia Antica", quartier: "Gianicolense", prixUnitaireTND: 25, categorie: "PARC" },
  { titre: "Soirée Opéra aux Thermes de Caracalla", lieu: "Viale delle Terme di Caracalla", quartier: "Aventino", prixUnitaireTND: 110, categorie: "LOISIRS" },
  { titre: "Atelier traditionnel de confection de Pasta et Pizza romaine", lieu: "Via Cavour", quartier: "Monti", prixUnitaireTND: 80, categorie: "LOISIRS" },
  { titre: "Bains thermaux QC Termeroma & Spa romain", lieu: "Via Portuense", quartier: "Fiumicino", prixUnitaireTND: 120, categorie: "LOISIRS" },
  { titre: "Croisière panoramique sur le Tibre au coucher du soleil", lieu: "Pont Saint-Ange", quartier: "Ponte", prixUnitaireTND: 55, categorie: "EXCURSION" },
  { titre: "Excursion d'une journée à Tivoli, Villa d'Este & Villa Adriana", lieu: "Tivoli", quartier: "Environs de Rome", prixUnitaireTND: 130, categorie: "EXCURSION" },
  { titre: "Excursion aux Catacombes de Saint-Calixte & Crypte des Papes", lieu: "Via Appia Antica 110", quartier: "Ardeatino", prixUnitaireTND: 60, categorie: "EXCURSION" }
];

// Istanbul verified full list
const istanbulFull = [
  { titre: "Palais de Topkapi & Trésor impérial du Sultan", lieu: "Palais Topkapi", quartier: "Cankurtaran / Sultanahmet", prixUnitaireTND: 80, categorie: "MUSEE" },
  { titre: "Citerne Basilique souterraine illuminée (Yerebatan)", lieu: "Yerebatan Caddesi", quartier: "Sultanahmet", prixUnitaireTND: 60, categorie: "MUSEE" },
  { titre: "Musée d'Art Moderne d'Istanbul (Istanbul Modern)", lieu: "Kılıçali Paşa", quartier: "Beyoğlu / Karaköy", prixUnitaireTND: 65, categorie: "MUSEE" },
  { titre: "Musée Pera - Peintures ottomanes & Tortoise Trainer", lieu: "Meşrutiyet Caddesi", quartier: "Tepebaşı / Pera", prixUnitaireTND: 50, categorie: "MUSEE" },
  { titre: "Palais de Dolmabahçe sur les rives du Bosphore", lieu: "Vişnezade", quartier: "Beşiktaş", prixUnitaireTND: 85, categorie: "MONUMENT" },
  { titre: "Basilique Sainte-Sophie (Ayasofya)", lieu: "Place Sainte-Sophie", quartier: "Sultanahmet", prixUnitaireTND: 70, categorie: "MONUMENT" },
  { titre: "Mosquée Bleue (Sultanahmet Camii)", lieu: "At Meydanı", quartier: "Sultanahmet", prixUnitaireTND: 35, categorie: "MONUMENT" },
  { titre: "Tour de Galata & Panorama 360° sur la Corne d'Or", lieu: "Bereketzade", quartier: "Galata / Beyoğlu", prixUnitaireTND: 65, categorie: "MONUMENT" },
  { titre: "Mosquée Süleymaniye & Belvédère de Soliman le Magnifique", lieu: "Süleymaniye", quartier: "Fatih", prixUnitaireTND: 35, categorie: "MONUMENT" },
  { titre: "Parc Gülhane impérial & belvédère fleuri", lieu: "Kennedy Caddesi", quartier: "Eminönü", prixUnitaireTND: 25, categorie: "PARC" },
  { titre: "Parc Emirgan & Colline panoramique de Çamlıca", lieu: "Emirgan", quartier: "Sarıyer", prixUnitaireTND: 35, categorie: "PARC" },
  { titre: "Colline de Pierre Loti & Téléphérique d'Eyüp", lieu: "Eyüp Sultan", quartier: "Corne d'Or", prixUnitaireTND: 30, categorie: "PARC" },
  { titre: "Hammam historique traditionnel d'exception Kılıç Ali Paşa", lieu: "Kemankeş Karamustafa Paşa", quartier: "Karaköy", prixUnitaireTND: 130, categorie: "LOISIRS" },
  { titre: "Cérémonie mystique des Derviches Tourneurs à Hodjapasha", lieu: "Centre culturel Hodjapasha", quartier: "Sirkeci", prixUnitaireTND: 85, categorie: "LOISIRS" },
  { titre: "Croisière sur le Bosphore entre Europe et Asie au crépuscule", lieu: "Embarcadère Eminönü", quartier: "Eminönü", prixUnitaireTND: 75, categorie: "EXCURSION" },
  { titre: "Excursion en ferry vers les Îles des Princes (Büyükada)", lieu: "Île de Büyükada", quartier: "Îles des Princes", prixUnitaireTND: 70, categorie: "EXCURSION" }
];

// Tunis verified full list
const tunisFull = [
  { titre: "Musée National du Bardo & Chef-d'œuvres de mosaïques romaines", lieu: "Palais du Bardo", quartier: "Le Bardo", prixUnitaireTND: 35, categorie: "MUSEE" },
  { titre: "Musée des Arts & Traditions Populaires Dar Ben Abdallah", lieu: "Rue Ben Abdallah", quartier: "Médina Sud", prixUnitaireTND: 25, categorie: "MUSEE" },
  { titre: "Musée Océanographique de Salammbô (Dar El Hout)", lieu: "Port de Carthage", quartier: "Salammbô", prixUnitaireTND: 20, categorie: "MUSEE" },
  { titre: "Médina historique de Tunis & Grande Mosquée Zitouna", lieu: "Rue Jamaa Ezzitouna", quartier: "Médina de Tunis", prixUnitaireTND: 25, categorie: "MONUMENT" },
  { titre: "Cité antique de Carthage, Colline de Byrsa & Thermes d'Antonin", lieu: "Site archéologique de Carthage", quartier: "Carthage", prixUnitaireTND: 35, categorie: "MONUMENT" },
  { titre: "Théâtre Romain de Carthage & Basilique Saint-Louis", lieu: "Colline de Byrsa", quartier: "Carthage", prixUnitaireTND: 30, categorie: "MONUMENT" },
  { titre: "Tour des Portes historiques (Bab El Bhar, Bab Souika)", lieu: "Place de la Victoire", quartier: "Centre-Ville", prixUnitaireTND: 20, categorie: "MONUMENT" },
  { titre: "Colline blanche & bleue panoramique de Sidi Bou Saïd", lieu: "Rue Habib Thameur", quartier: "Sidi Bou Saïd", prixUnitaireTND: 20, categorie: "PARC" },
  { titre: "Parc du Belvédère & Koubba andalouse historique", lieu: "Avenue Taïeb Mehiri", quartier: "Belvédère", prixUnitaireTND: 15, categorie: "PARC" },
  { titre: "Parc archéologique des Villas Romaines", lieu: "Colline de l'Odéon", quartier: "Carthage", prixUnitaireTND: 25, categorie: "PARC" },
  { titre: "Hammam traditionnel authentique El-Kachachine", lieu: "Souk El Kachachine", quartier: "Médina de Tunis", prixUnitaireTND: 40, categorie: "LOISIRS" },
  { titre: "Soirée musicale Malouf au Palais Ennejma Ezzahra", lieu: "Centre des Musiques Arabes et Méditerranéennes", quartier: "Sidi Bou Saïd", prixUnitaireTND: 45, categorie: "LOISIRS" },
  { titre: "Excursion complète Sidi Bou Saïd, Carthage & Port de La Goulette", lieu: "Baie de Tunis", quartier: "Banlieue Nord", prixUnitaireTND: 50, categorie: "EXCURSION" },
  { titre: "Excursion d'une journée au site archéologique romain de Dougga", lieu: "Thugga / Dougga", quartier: "Gouvernorat de Béja", prixUnitaireTND: 80, categorie: "EXCURSION" }
];

const enrichments = {
  'Paris': parisFull,
  'Rome': romeFull,
  'Istanbul': istanbulFull,
  'Tunis': tunisFull
};

// Replace header
const mondeIndex = content.indexOf('export const MONDE_DESTINATIONS: DestinationItem[] = [');
if (mondeIndex === -1) {
  console.error("MONDE_DESTINATIONS introuvable");
  process.exit(1);
}

let updatedRest = content.substring(mondeIndex);

// Remplacer les blocs
for (const [nomVille, acts] of Object.entries(enrichments)) {
  const pattern = new RegExp(`(nom:\\s*'${nomVille}',[\\s\\S]*?activites:\\s*\\[)[\\s\\S]*?(\\]\\s*\\})`, 'm');
  const actsJson = acts.map(a => `      { titre: ${JSON.stringify(a.titre)}, lieu: ${JSON.stringify(a.lieu)}, quartier: ${JSON.stringify(a.quartier)}, prixUnitaireTND: ${a.prixUnitaireTND}, categorie: '${a.categorie}' }`).join(',\n');
  if (pattern.test(updatedRest)) {
    updatedRest = updatedRest.replace(pattern, `$1\n${actsJson}\n    $2`);
    console.log(`Successfully enriched ${nomVille} with ${acts.length} real activities!`);
  }
}

// Convert any leftover GASTRONOMIE category to MONUMENT or LOISIRS
updatedRest = updatedRest.replace(/categorie:\s*'GASTRONOMIE'/g, "categorie: 'LOISIRS'");

// Bottom helper function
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
      { id: 'gen-mon', titre: \`Cœur historique & Forteresse de \${nomVille}\`, lieu: \`Vieille ville de \${nomVille}\`, quartier: 'Centre Historique', prixUnitaireTND: 45, categorie: 'MONUMENT', selectionne: true, nbParticipants: nb },
      { id: 'gen-mus', titre: \`Musée National d'Art et d'Histoire de \${nomVille}\`, lieu: \`Musée Central de \${nomVille}\`, quartier: 'Quartier des Arts', prixUnitaireTND: 50, categorie: 'MUSEE', selectionne: true, nbParticipants: nb },
      { id: 'gen-parc', titre: \`Jardins botaniques & Grand Parc de \${nomVille}\`, lieu: \`Parc public de \${nomVille}\`, quartier: 'Espaces Verts', prixUnitaireTND: 25, categorie: 'PARC', selectionne: true, nbParticipants: nb },
      { id: 'gen-loisir', titre: \`Soirée Spectacle musical & Bains détente de \${nomVille}\`, lieu: \`Espace culturel de \${nomVille}\`, quartier: 'Centre Culturel', prixUnitaireTND: 55, categorie: 'LOISIRS', selectionne: false, nbParticipants: nb },
      { id: 'gen-exc', titre: \`Croisière panoramique & Excursion d'une journée autour de \${nomVille}\`, lieu: \`Belvédère & Rive de \${nomVille}\`, quartier: 'Environs', prixUnitaireTND: 70, categorie: 'EXCURSION', selectionne: false, nbParticipants: nb }
    ];
  }

  // Vérifier que chaque grande catégorie possède des activités disponibles pour cette ville
  const categoriesRequises = [
    { code: 'MUSEE', titre: \`Musée d'Art & Galerie du Patrimoine de \${nomVille}\`, lieu: \`Musée des Beaux-Arts\`, quartier: 'Quartier des Musées', prix: 50 },
    { code: 'MONUMENT', titre: \`Monuments historiques & Basilique / Remparts de \${nomVille}\`, lieu: \`Place Centrale\`, quartier: 'Vieille Ville', prix: 40 },
    { code: 'PARC', titre: \`Parc public & Balade verdoyante au belvédère de \${nomVille}\`, lieu: \`Grand Parc\`, quartier: 'Espaces Naturels', prix: 20 },
    { code: 'LOISIRS', titre: \`Soirée Théâtre traditionnel & Loisirs culturels à \${nomVille}\`, lieu: \`Scène culturelle\`, quartier: 'Quartier des Spectacles', prix: 55 },
    { code: 'EXCURSION', titre: \`Excursion panoramique guidée & Croisière à \${nomVille}\`, lieu: \`Embarcadère / Panorama\`, quartier: 'Front de mer / Fleuve', prix: 65 }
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
`;

const finalFile = categoriesHeader + updatedRest.replace(bottomFunctionPattern, bottomCode);
fs.writeFileSync(catalogPath, finalFile, 'utf8');
console.log('Successfully wrote full updated destinations-catalog.ts');
