import { Component, OnInit, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { VoyageService } from '../../services/voyage.service';
import { ExternalApiService, TravelPlanEstimationDto } from '../../services/external-api.service';
import {
  Activite,
  DeviseResult,
  MeteoResult,
  Voyage,
  WikiResult,
  PlaceDto,
  VoyageBudgetSummaryDto,
  DeviseItem
} from '../../models/voyage.model';
import {
  CATEGORIES_EXPERIENCES,
  CategorieExperience,
  ExperienceCatalogue,
  getActivitesPourDestination,
  determinerCategorie
} from '../../models/destinations-catalog';

@Component({
  selector: 'app-voyage-detail',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './voyage-detail.component.html',
  styleUrl: './voyage-detail.component.css'
})
export class VoyageDetailComponent implements OnInit {
  voyage = signal<Voyage | null>(null);
  activites = signal<Activite[]>([]);
  wikiInfo = signal<WikiResult | null>(null);
  deviseInfo = signal<DeviseResult | null>(null);
  meteoInfo = signal<MeteoResult | null>(null);
  budgetSummary = signal<VoyageBudgetSummaryDto | null>(null);
  estimationPlan = signal<TravelPlanEstimationDto | null>(null);
  styleVoyage = signal<string>('STANDARD');
  placesCommodites = signal<PlaceDto[]>([]);
  selectedCategoriePlaces = signal<string>('all');

  isLoadingVoyage = signal(true);
  isLoadingMeteo = signal(false);
  isLoadingDevise = signal(false);
  isLoadingWiki = signal(false);
  isLoadingPlaces = signal(false);
  errorMessage = signal<string | null>(null);

  // Sélecteur de devise cible
  deviseCible = signal<string>('EUR');
  devisesDisponibles: DeviseItem[] = [
    { code: 'EUR', nom: 'Euro', symbole: '€', drapeau: '🇪🇺' },
    { code: 'USD', nom: 'Dollar Américain', symbole: '$', drapeau: '🇺🇸' },
    { code: 'GBP', nom: 'Livre Sterling', symbole: '£', drapeau: '🇬🇧' },
    { code: 'MAD', nom: 'Dirham Marocain', symbole: 'DH', drapeau: '🇲🇦' },
    { code: 'SAR', nom: 'Riyal Saoudien', symbole: 'SAR', drapeau: '🇸🇦' },
    { code: 'AED', nom: 'Dirham des Émirats', symbole: 'AED', drapeau: '🇦🇪' },
    { code: 'TRY', nom: 'Livre Turque', symbole: '₺', drapeau: '🇹🇷' },
    { code: 'JPY', nom: 'Yen Japonais', symbole: '¥', drapeau: '🇯🇵' },
    { code: 'CAD', nom: 'Dollar Canadien', symbole: 'C$', drapeau: '🇨🇦' },
    { code: 'CHF', nom: 'Franc Suisse', symbole: 'CHF', drapeau: '🇨🇭' },
    { code: 'DZD', nom: 'Dinar Algérien', symbole: 'DA', drapeau: '🇩🇿' },
    { code: 'QAR', nom: 'Riyal Qatari', symbole: 'QAR', drapeau: '🇶🇦' }
  ];

  // Contrôle d'affichage du volet d'ajout : MASQUÉ PAR DÉFAUT
  afficherModuleAjout = signal<boolean>(false);

  // Activité en cours de modification inline
  activiteEnEdition = signal<number | null>(null);
  editTitre: string = '';
  editLieu: string = '';
  editQuartier: string = '';
  editPrixUnitaire: number = 0;
  editNbParticipants: number = 1;
  editJour: number = 1;

  // Calcul du nombre total de jours du voyage pour le sélecteur
  joursVoyage = computed(() => {
    const v = this.voyage();
    if (!v || !v.dateDepart || !v.dateRetour) return [1, 2, 3, 4, 5, 6, 7];
    try {
      const pDep = v.dateDepart.split('/');
      const pRet = v.dateRetour.split('/');
      const d1 = new Date(Number(pDep[2]), Number(pDep[1]) - 1, Number(pDep[0]));
      const d2 = new Date(Number(pRet[2]), Number(pRet[1]) - 1, Number(pRet[0]));
      const diffDays = Math.max(1, Math.round((d2.getTime() - d1.getTime()) / (1000 * 3600 * 24)) + 1);
      return Array.from({ length: Math.min(diffDays, 30) }, (_, i) => i + 1);
    } catch {
      return [1, 2, 3, 4, 5, 6, 7];
    }
  });

  // Catégories & Catalogue d'activités réelles de la destination
  categories = CATEGORIES_EXPERIENCES;
  selectedCategorieActivite = signal<string>('ALL');
  modeAjoutActivite = signal<'catalogue' | 'personnalise'>('catalogue');
  catalogueActivitesDestination = signal<ExperienceCatalogue[]>([]);

  // Activités réelles filtrées selon la catégorie choisie
  catalogueActivitesFiltrees = computed(() => {
    const cat = this.selectedCategorieActivite();
    const all = this.catalogueActivitesDestination();
    if (cat === 'ALL') {
      return all;
    }
    return all.filter(a => a.categorie === cat);
  });

  // Compteurs par catégorie dans le catalogue de cette destination
  nombreParCategorieCatalogue = computed(() => {
    const all = this.catalogueActivitesDestination();
    const map: Record<string, number> = { ALL: all.length };
    for (const c of this.categories) {
      if (c.code !== 'ALL') {
        map[c.code] = all.filter(a => a.categorie === c.code).length;
      }
    }
    return map;
  });

  // Paramètres d'ajout depuis le catalogue
  jourSelectionneCatalogue: number = 1;
  participantsSelectionnesCatalogue: number = 2;

  // Formulaire d'ajout d'activité personnalisée
  nouveauJour: number = 1;
  nouveauTitre: string = '';
  nouveauLieu: string = '';
  nouveauQuartier: string = '';
  nouvelleCategorie: string = 'MONUMENT';
  nouveauPrixUnitaire: number = 40;
  nouveauxParticipants: number = 2;
  isAddingActivite = signal(false);

  // Calcul du coût total estimé de la nouvelle activité en cours de saisie
  coutNouvelleActivite = computed(() => {
    const prix = this.nouveauPrixUnitaire || 0;
    const part = this.nouveauxParticipants || 1;
    return prix * part;
  });

  // Calculs de budget
  totalDepenseActivites = computed(() => {
    return this.activites().reduce((sum, a) => {
      if (a.coutEstime !== undefined && a.coutEstime !== null && a.coutEstime > 0) {
        return sum + a.coutEstime;
      }
      const p = a.prixUnitaire || 0;
      const nb = a.nbParticipants || 1;
      return sum + (p * nb);
    }, 0);
  });

  budgetRestant = computed(() => {
    const v = this.voyage();
    if (!v) return 0;
    return v.budgetTND - this.totalDepenseActivites();
  });

  pourcentageUtilise = computed(() => {
    const v = this.voyage();
    if (!v || v.budgetTND <= 0) return 0;
    const pct = Math.round((this.totalDepenseActivites() / v.budgetTND) * 100);
    return pct > 100 ? 100 : pct;
  });

  // Groupement des activités par jour
  activitesParJour = computed(() => {
    const map = new Map<number, Activite[]>();
    for (const act of this.activites()) {
      const jour = act.jour || 1;
      if (!map.has(jour)) {
        map.set(jour, []);
      }
      map.get(jour)!.push(act);
    }
    return Array.from(map.entries()).sort((a, b) => a[0] - b[0]);
  });

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private voyageService: VoyageService,
    private externalApi: ExternalApiService
  ) {}

  ngOnInit(): void {
    const styleParam = this.route.snapshot.queryParamMap.get('style');
    if (styleParam) {
      this.styleVoyage.set(styleParam.toUpperCase());
    }
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (id) {
      this.chargerVoyage(id);
    }
  }

  changerStyleVoyage(style: string): void {
    this.styleVoyage.set(style);
    const v = this.voyage();
    if (v?.id) {
      this.externalApi.getOrchestratedVoyagePlan(
        v.id,
        this.styleVoyage(),
        this.deviseCible(),
        this.selectedCategoriePlaces()
      ).subscribe({
        next: (plan) => {
          this.estimationPlan.set(plan.estimation);
        }
      });
    }
  }

  chargerVoyage(id: number): void {
    this.isLoadingVoyage.set(true);
    // Appel unique à l'Orchestrateur SOA (SmartTravelPlannerService)
    // qui agrège VoyageBudgetService + Météo + Devises + Wikipédia + Lieux
    this.externalApi.getOrchestratedVoyagePlan(
      id,
      this.styleVoyage(),
      this.deviseCible(),
      this.selectedCategoriePlaces()
    ).subscribe({
      next: (plan) => {
        const data = plan.voyage;
        this.voyage.set(data);
        this.activites.set(data.activites || []);
        this.nouveauxParticipants = data.nbVoyageurs || 2;
        this.participantsSelectionnesCatalogue = data.nbVoyageurs || 2;

        this.budgetSummary.set(plan.budgetSummary);
        this.estimationPlan.set(plan.estimation);
        this.wikiInfo.set(plan.wiki);
        this.meteoInfo.set(plan.meteo);
        this.deviseInfo.set(plan.devise);
        if (plan.devise?.devisesDisponibles && plan.devise.devisesDisponibles.length > 0) {
          this.devisesDisponibles = plan.devise.devisesDisponibles;
        }
        this.placesCommodites.set(plan.places || []);

        // Chargement du catalogue d'activités réelles par catégories de la destination
        const acts = getActivitesPourDestination(data.destination, data.nbVoyageurs || 2);
        this.catalogueActivitesDestination.set(acts);

        this.isLoadingVoyage.set(false);
      },
      error: () => {
        this.errorMessage.set('Voyage introuvable.');
        this.isLoadingVoyage.set(false);
      }
    });
  }

  chargerBudgetSummary(id: number): void {
    this.voyageService.getBudgetSummary(id).subscribe({
      next: (summary) => this.budgetSummary.set(summary),
      error: (e) => console.warn('Impossible de charger le budget summary:', e)
    });
  }

  chargerPlaces(destination: string, lat?: number, lon?: number): void {
    this.isLoadingPlaces.set(true);
    this.externalApi.getPlaces(destination, this.selectedCategoriePlaces(), lat, lon, 2500).subscribe({
      next: (places) => {
        this.placesCommodites.set(places);
        this.isLoadingPlaces.set(false);
      },
      error: () => this.isLoadingPlaces.set(false)
    });
  }

  filtrerCategoriePlaces(cat: string): void {
    this.selectedCategoriePlaces.set(cat);
    const v = this.voyage();
    if (v) {
      this.chargerPlaces(v.destination, v.latitude, v.longitude);
    }
  }

  chargerWiki(destination: string): void {
    this.isLoadingWiki.set(true);
    this.externalApi.getWikiInfo(destination).subscribe({
      next: (res) => {
        this.wikiInfo.set(res);
        this.isLoadingWiki.set(false);
      },
      error: () => this.isLoadingWiki.set(false)
    });
  }

  chargerDevises(montantTND: number): void {
    this.isLoadingDevise.set(true);
    this.externalApi.convertirDevise(montantTND, this.deviseCible()).subscribe({
      next: (res) => {
        this.deviseInfo.set(res);
        if (res.devisesDisponibles && res.devisesDisponibles.length > 0) {
          this.devisesDisponibles = res.devisesDisponibles;
        }
        this.isLoadingDevise.set(false);
      },
      error: () => this.isLoadingDevise.set(false)
    });
  }

  changerDeviseCible(nouvelleDevise: string): void {
    this.deviseCible.set(nouvelleDevise);
    const v = this.voyage();
    if (v) {
      this.chargerDevises(v.budgetTND);
    }
  }

  chargerMeteo(lat: number, lon: number, dateDepart: string, dateRetour: string): void {
    this.isLoadingMeteo.set(true);
    this.externalApi.getMeteo(lat, lon, dateDepart, dateRetour).subscribe({
      next: (res) => {
        this.meteoInfo.set(res);
        this.isLoadingMeteo.set(false);
      },
      error: () => this.isLoadingMeteo.set(false)
    });
  }

  selectionnerCategorieActivite(code: string): void {
    this.selectedCategorieActivite.set(code);
  }

  getCategorieBadge(code?: string): { nom: string; icone: string; cssClass: string } {
    const found = this.categories.find(c => c.code === code);
    if (found && found.code !== 'ALL') {
      return { nom: found.nom, icone: found.icone, cssClass: 'badge-' + found.code.toLowerCase() };
    }
    return { nom: 'Monument & Histoire', icone: 'bi-building', cssClass: 'badge-monument' };
  }

  estDejaDansVoyage(titre: string): boolean {
    return this.activites().some(a => a.titre.trim().toLowerCase() === titre.trim().toLowerCase());
  }

  ajouterDepuisCatalogue(exp: ExperienceCatalogue): void {
    const v = this.voyage();
    if (!v || !v.id) return;

    const participants = (this.participantsSelectionnesCatalogue && this.participantsSelectionnesCatalogue > 0)
      ? this.participantsSelectionnesCatalogue
      : (v.nbVoyageurs || 1);
    const prix = (exp.prixUnitaireTND !== undefined && exp.prixUnitaireTND >= 0) ? exp.prixUnitaireTND : 40;
    const total = prix * participants;

    const nouvelleActivite: Activite = {
      jour: this.jourSelectionneCatalogue || 1,
      titre: exp.titre,
      lieu: exp.lieu,
      quartier: exp.quartier,
      categorie: exp.categorie || 'MONUMENT',
      prixUnitaire: prix,
      nbParticipants: participants,
      coutEstime: total
    };

    this.isAddingActivite.set(true);
    this.voyageService.addActivite(v.id, nouvelleActivite).subscribe({
      next: (created) => {
        this.activites.update(list => [...list, created]);
        this.isAddingActivite.set(false);
        if (v.id) this.chargerBudgetSummary(v.id);
      },
      error: () => {
        alert('Erreur lors de l’ajout de l’activité.');
        this.isAddingActivite.set(false);
      }
    });
  }

  ajouterActivite(): void {
    const v = this.voyage();
    if (!v || !v.id) return;

    if (!this.nouveauTitre.trim()) {
      alert('Veuillez saisir un nom pour l’activité.');
      return;
    }

    const participants = (this.nouveauxParticipants && this.nouveauxParticipants > 0)
      ? this.nouveauxParticipants
      : (v.nbVoyageurs || 1);
    const prix = (this.nouveauPrixUnitaire !== undefined && this.nouveauPrixUnitaire >= 0)
      ? this.nouveauPrixUnitaire
      : 40;
    const total = prix * participants;

    const nouvelleActivite: Activite = {
      jour: this.nouveauJour || 1,
      titre: this.nouveauTitre.trim(),
      lieu: this.nouveauLieu.trim() || v.destination,
      quartier: this.nouveauQuartier.trim() || 'Centre-ville',
      categorie: this.nouvelleCategorie || 'MONUMENT',
      prixUnitaire: prix,
      nbParticipants: participants,
      coutEstime: total
    };

    this.isAddingActivite.set(true);
    this.voyageService.addActivite(v.id, nouvelleActivite).subscribe({
      next: (created) => {
        this.activites.update(list => [...list, created]);
        this.nouveauTitre = '';
        this.nouveauLieu = '';
        this.nouveauQuartier = '';
        this.nouveauPrixUnitaire = 40;
        this.isAddingActivite.set(false);
        if (v.id) this.chargerBudgetSummary(v.id);
      },
      error: () => {
        alert('Erreur lors de l’ajout de l’activité.');
        this.isAddingActivite.set(false);
      }
    });
  }

  ouvrirAjoutPourJour(jour: number): void {
    this.jourSelectionneCatalogue = jour;
    this.nouveauJour = jour;
    this.afficherModuleAjout.set(true);
  }

  demarrerEditionActivite(act: Activite): void {
    if (!act.id) return;
    this.activiteEnEdition.set(act.id);
    this.editTitre = act.titre;
    this.editLieu = act.lieu || '';
    this.editQuartier = act.quartier || '';
    this.editPrixUnitaire = act.prixUnitaire || 40;
    this.editNbParticipants = act.nbParticipants || 1;
    this.editJour = act.jour || 1;
  }

  annulerEditionActivite(): void {
    this.activiteEnEdition.set(null);
  }

  sauvegarderEditionActivite(act: Activite): void {
    const v = this.voyage();
    if (!v || !v.id || !act.id) return;

    const payload: Activite = {
      ...act,
      titre: this.editTitre.trim() || act.titre,
      lieu: this.editLieu.trim() || act.lieu,
      quartier: this.editQuartier.trim() || act.quartier,
      prixUnitaire: this.editPrixUnitaire,
      nbParticipants: this.editNbParticipants,
      jour: this.editJour,
      coutEstime: (this.editPrixUnitaire || 0) * (this.editNbParticipants || 1)
    };

    this.voyageService.updateActivite(v.id, act.id, payload).subscribe({
      next: (updated) => {
        this.activites.update(list => list.map(a => a.id === updated.id ? updated : a));
        this.activiteEnEdition.set(null);
        if (v.id) this.chargerBudgetSummary(v.id);
      },
      error: () => {
        alert('Erreur lors de la mise à jour de l’activité.');
      }
    });
  }

  deplacerActiviteVersJour(act: Activite, nouveauJour: number): void {
    const v = this.voyage();
    if (!v || !v.id || !act.id || act.jour === nouveauJour) return;

    const payload: Activite = {
      ...act,
      jour: nouveauJour
    };

    this.voyageService.updateActivite(v.id, act.id, payload).subscribe({
      next: (updated) => {
        this.activites.update(list => list.map(a => a.id === updated.id ? updated : a));
        if (v.id) this.chargerBudgetSummary(v.id);
      },
      error: () => {
        alert('Erreur lors du déplacement de l’activité.');
      }
    });
  }

  supprimerActivite(actId?: number): void {
    const v = this.voyage();
    if (!v || !v.id || !actId) return;

    if (confirm('Voulez-vous supprimer cette activité ?')) {
      this.voyageService.deleteActivite(v.id, actId).subscribe({
        next: () => {
          this.activites.update(list => list.filter(a => a.id !== actId));
          if (v.id) this.chargerBudgetSummary(v.id);
        },
        error: () => alert('Erreur lors de la suppression.')
      });
    }
  }

  supprimerVoyage(): void {
    const v = this.voyage();
    if (!v || !v.id) return;

    if (confirm(`Confirmez-vous la suppression du voyage à ${v.destination} ?`)) {
      this.voyageService.deleteVoyage(v.id).subscribe({
        next: () => this.router.navigate(['/voyages']),
        error: () => alert('Erreur lors de la suppression.')
      });
    }
  }

  getPlaceCategoryIcon(cat: string): string {
    const c = (cat || '').toLowerCase();
    if (c.includes('pharmacie') || c.includes('santé')) return 'bi-heart-pulse-fill text-danger';
    if (c.includes('resto') || c.includes('café') || c.includes('restauration')) return 'bi-cup-hot-fill text-warning';
    if (c.includes('banque') || c.includes('dab') || c.includes('atm')) return 'bi-credit-card-2-front-fill text-success';
    return 'bi-bank text-primary';
  }

  getWeatherIcon(code: number): string {
    if (code === 0) return 'bi-sun-fill text-warning';
    if (code >= 1 && code <= 3) return 'bi-cloud-sun-fill text-primary';
    if (code >= 45 && code <= 48) return 'bi-cloud-fog2-fill text-secondary';
    if (code >= 51 && code <= 67) return 'bi-cloud-drizzle-fill text-primary';
    if (code >= 71 && code <= 77) return 'bi-snow text-info';
    if (code >= 80 && code <= 82) return 'bi-cloud-rain-heavy-fill text-primary';
    if (code >= 95) return 'bi-cloud-lightning-rain-fill text-danger';
    return 'bi-cloud-fill text-muted';
  }

  getWeatherLabel(code: number): string {
    if (code === 0) return 'Ensoleillé';
    if (code === 1 || code === 2) return 'Éclaircies';
    if (code === 3) return 'Nuageux';
    if (code >= 45 && code <= 48) return 'Brumeux';
    if (code >= 51 && code <= 67) return 'Pluie fine';
    if (code >= 71 && code <= 77) return 'Neige';
    if (code >= 80 && code <= 82) return 'Averses';
    if (code >= 95) return 'Orages';
    return 'Variable';
  }
}
