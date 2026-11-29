export interface Voyage {
  id?: number;
  destination: string;
  dateDepart: string;   // format dd/MM/yyyy
  dateRetour: string;   // format dd/MM/yyyy
  budgetTND: number;
  nbVoyageurs: number;
  latitude?: number;
  longitude?: number;
  activites?: Activite[];
}

export interface Activite {
  id?: number;
  jour: number;
  titre: string;
  lieu?: string;
  quartier?: string;
  categorie?: string;
  nbParticipants?: number;
  prixUnitaire?: number;
  coutEstime?: number; // Coût total de l'activité
}

export interface DeviseItem {
  code: string;
  nom: string;
  symbole: string;
  drapeau: string;
}

export interface DeviseResult {
  montantTND: number;
  deviseCible?: string;
  nomDevise?: string;
  symboleDevise?: string;
  montantConverti?: number;
  tauxDirect?: number;
  tauxInverse?: number;
  EUR?: number;
  USD?: number;
  GBP?: number;
  MAD?: number;
  devisesDisponibles?: DeviseItem[];
  lastUpdate?: string;
}

export interface MeteoDaily {
  time: string[];
  temperature_2m_max: number[];
  temperature_2m_min: number[];
  precipitation_sum: number[];
  weathercode: number[];
}

export interface MeteoResult {
  latitude?: number;
  longitude?: number;
  timezone?: string;
  daily?: MeteoDaily;
  error?: string;
}

export interface WikiResult {
  titre?: string;
  description?: string;
  extrait?: string;
  imageUrl?: string;
  erreur?: string;
}

// Service Externe 4 : Places & Commodités
export interface PlaceDto {
  nom: string;
  categorie: string;
  adresse: string;
  distanceMetres: number;
  estOuvert: boolean;
  latitude?: number;
  longitude?: number;
}

// Service Interne 1 : Suivi Budgétaire & Alertes
export interface VoyageBudgetSummaryDto {
  voyageId: number;
  destination: string;
  budgetTotalTND: number;
  totalDepensesTND: number;
  soldeRestantTND: number;
  pourcentageConsomme: number;
  nbActivites: number;
  alerteCode: 'VERT' | 'ORANGE' | 'ROUGE';
  alerteMessage: string;
}

// Service Interne 2 : Composite Smart Travel Planner
export interface BudgetVentilationDto {
  hebergementTND: number;
  restaurationTND: number;
  transportTND: number;
  loisirsEtVisitesTND: number;
}

export interface TravelPlanRequest {
  destination: string;
  latitude?: number;
  longitude?: number;
  nombreJours: number;
  nombreVoyageurs: number;
  styleVoyage: 'ECO' | 'STANDARD' | 'CONFORT' | string;
  categorieLieux?: string;
  budgetPrevuTND?: number;
}

export interface TravelPlanEstimationDto {
  destination: string;
  dureeJours: number;
  nombreVoyageurs: number;
  styleVoyage: string;
  deviseLocale: string;
  tauxTND: number;
  budgetEstimeTotalTND: number;
  budgetJournalierMoyenTND: number;
  ventilation: BudgetVentilationDto;
  conditionMeteoResume: string;
  lieuxRecommandes: PlaceDto[];
  avisFinancier: string;
  statutBudgetaire: 'EQUILIBRE' | 'SOUS_ESTIME' | 'GENEREUX' | string;
}

export interface VoyageOrchestratedPlanDto {
  voyage: Voyage;
  budgetSummary: VoyageBudgetSummaryDto;
  estimation: TravelPlanEstimationDto;
  wiki: WikiResult;
  meteo: MeteoResult;
  devise: DeviseResult;
  places: PlaceDto[];
}
