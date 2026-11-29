import { Component, OnInit, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { VoyageService } from '../../services/voyage.service';
import { ExternalApiService, TravelPlanEstimationDto } from '../../services/external-api.service';
import { Voyage, Activite } from '../../models/voyage.model';
import {
  DESTINATIONS_ALPHABETIQUES,
  DestinationItem,
  ExperienceCatalogue,
  CATEGORIES_EXPERIENCES,
  CategorieExperience,
  determinerCategorie,
  getActivitesPourDestination
} from '../../models/destinations-catalog';

@Component({
  selector: 'app-voyage-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './voyage-form.component.html',
  styleUrl: './voyage-form.component.css'
})
export class VoyageFormComponent implements OnInit {
  isEditMode = signal<boolean>(false);
  voyageId = signal<number | null>(null);
  isLoading = signal<boolean>(false);
  isSubmitting = signal<boolean>(false);
  errorMessage = signal<string | null>(null);

  // Liste alphabétique complète et dédoublonnée des destinations mondiales
  listeDestinations = DESTINATIONS_ALPHABETIQUES;

  // Mode de sélection de la destination : 'liste' | 'manuel'
  modeDestination = signal<'liste' | 'manuel'>('liste');
  destinationSelectionnee: string = '';

  // Modèle du formulaire
  destination: string = '';
  dateDepartInput: string = ''; // Format yyyy-MM-dd pour le input HTML
  dateRetourInput: string = ''; // Format yyyy-MM-dd pour le input HTML
  private _budgetTND = signal<number>(3500);
  get budgetTND(): number {
    return this._budgetTND();
  }
  set budgetTND(val: number) {
    const num = Number(val);
    this._budgetTND.set(isNaN(num) ? 0 : num);
  }
  nbVoyageurs: number = 2;
  styleVoyage: 'ECO' | 'STANDARD' | 'CONFORT' = 'STANDARD';
  private estimationDebounceTimer: any;

  // Estimation temps réel via le Service Interne 2 (SmartTravelPlannerService)
  estimationOrchestrateur = signal<TravelPlanEstimationDto | null>(null);
  isLoadingEstimation = signal<boolean>(false);

  // Coordonnées GPS résolues automatiquement (aucun champ affiché à l'utilisateur)
  private resolvedLat: number = 41.9028;
  private resolvedLon: number = 12.4964;

  // Catalogue d'activités pour la destination courante
  activitesDisponibles = signal<ExperienceCatalogue[]>([]);

  // Catégories d'activités (Exigence Expériences Ciblées)
  categories = CATEGORIES_EXPERIENCES;
  selectedCategorie = signal<string>('ALL');

  // Activités filtrées par catégorie sélectionnée
  activitesFiltrees = computed(() => {
    const cat = this.selectedCategorie();
    const all = this.activitesDisponibles();
    if (cat === 'ALL') {
      return all;
    }
    return all.filter(a => a.categorie === cat);
  });

  // Nombre d'activités réelles disponibles par catégorie
  nombreParCategorie = computed(() => {
    const all = this.activitesDisponibles();
    const counts: Record<string, number> = { ALL: all.length };
    for (const c of this.categories) {
      if (c.code !== 'ALL') {
        counts[c.code] = all.filter(a => a.categorie === c.code).length;
      }
    }
    return counts;
  });

  // Formulaire d'ajout d'une activité personnalisée
  nouvelleActiviteTitre: string = '';
  nouvelleActiviteLieu: string = '';
  nouvelleActiviteQuartier: string = '';
  nouvelleActiviteCategorie: string = 'MONUMENT';
  nouvelleActivitePrix: number = 50;
  nouvelleActiviteNbPart: number = 2;
  afficherFormAjoutPerso = signal<boolean>(false);

  // Calculs financiers réactifs en temps réel
  totalActivitesSelectionnees = computed(() => {
    return this.activitesDisponibles()
      .filter(a => a.selectionne)
      .reduce((sum, a) => {
        const nb = (a.nbParticipants && a.nbParticipants > 0) ? a.nbParticipants : 1;
        return sum + (a.prixUnitaireTND * nb);
      }, 0);
  });

  soldeRestant = computed(() => {
    return this._budgetTND() - this.totalActivitesSelectionnees();
  });

  pourcentageBudgetConsomme = computed(() => {
    const budget = this._budgetTND();
    if (!budget || budget <= 0) return this.totalActivitesSelectionnees() > 0 ? 100 : 0;
    const pct = Math.round((this.totalActivitesSelectionnees() / budget) * 100);
    return pct > 100 ? 100 : pct;
  });

  alerteCode = computed<'VERT' | 'ORANGE' | 'ROUGE'>(() => {
    const solde = this.soldeRestant();
    if (solde < 0) return 'ROUGE';
    const pct = this.pourcentageBudgetConsomme();
    if (pct >= 80) return 'ORANGE';
    return 'VERT';
  });

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private voyageService: VoyageService,
    private externalApi: ExternalApiService
  ) {}

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.isEditMode.set(true);
      this.voyageId.set(Number(idParam));
      this.chargerVoyage(Number(idParam));
    } else {
      // Destination par défaut : première de la liste (ex: Rome ou Paris)
      const defaultDest = this.listeDestinations.find(d => d.nom === 'Rome') || this.listeDestinations[0];
      if (defaultDest) {
        this.appliquerDestination(defaultDest);
      }

      // Dates par défaut : dans 15 jours pour 7 jours
      const today = new Date();
      const dep = new Date(today);
      dep.setDate(dep.getDate() + 15);
      const ret = new Date(dep);
      ret.setDate(ret.getDate() + 7);

      this.dateDepartInput = this.formatDateForInput(dep);
      this.dateRetourInput = this.formatDateForInput(ret);
      this.calculerEstimationOrchestrateur();
    }
  }

  planifierEstimationOrchestrateur(): void {
    clearTimeout(this.estimationDebounceTimer);
    this.estimationDebounceTimer = setTimeout(() => {
      this.calculerEstimationOrchestrateur();
    }, 350);
  }

  calculerEstimationOrchestrateur(): void {
    const dest = this.destination?.trim();
    if (!dest) return;

    this.resoudreCoordonnees(dest);
    let nbJours = 5;
    if (this.dateDepartInput && this.dateRetourInput) {
      const d1 = new Date(this.dateDepartInput);
      const d2 = new Date(this.dateRetourInput);
      const diff = Math.round((d2.getTime() - d1.getTime()) / (1000 * 3600 * 24)) + 1;
      if (!isNaN(diff) && diff > 0) {
        nbJours = Math.min(diff, 30);
      }
    }

    this.isLoadingEstimation.set(true);
    this.externalApi.estimerPlan({
      destination: dest,
      latitude: this.resolvedLat,
      longitude: this.resolvedLon,
      nombreJours: nbJours,
      nombreVoyageurs: this.nbVoyageurs || 1,
      styleVoyage: this.styleVoyage,
      budgetPrevuTND: this.budgetTND
    }).subscribe({
      next: (res) => {
        this.estimationOrchestrateur.set(res);
        this.isLoadingEstimation.set(false);
      },
      error: () => this.isLoadingEstimation.set(false)
    });
  }

  chargerVoyage(id: number): void {
    this.isLoading.set(true);
    this.voyageService.getVoyageById(id).subscribe({
      next: (v) => {
        this.destination = v.destination;
        this.budgetTND = v.budgetTND;
        this.nbVoyageurs = v.nbVoyageurs;
        this.resolvedLat = v.latitude || 48.8566;
        this.resolvedLon = v.longitude || 2.3522;

        this.dateDepartInput = this.convertirDateVersInput(v.dateDepart);
        this.dateRetourInput = this.convertirDateVersInput(v.dateRetour);

        // Vérifier si la destination est dans la liste
        const match = this.listeDestinations.find(d => d.nom.toLowerCase() === v.destination.toLowerCase());
        if (match) {
          this.destinationSelectionnee = match.nom;
          this.modeDestination.set('liste');
        } else {
          this.modeDestination.set('manuel');
        }

        // Si le voyage a déjà des activités, les charger
        if (v.activites && v.activites.length > 0) {
          const acts: ExperienceCatalogue[] = v.activites.map((a, idx) => ({
            id: 'saved-' + (a.id || idx),
            titre: a.titre,
            lieu: a.lieu || v.destination,
            quartier: a.quartier || 'Centre-ville',
            prixUnitaireTND: a.prixUnitaire || (a.coutEstime ? Math.round((a.coutEstime / (a.nbParticipants || 1)) * 10) / 10 : 50),
            categorie: a.categorie || determinerCategorie(a.titre, a.lieu || ''),
            nbParticipants: a.nbParticipants || this.nbVoyageurs,
            selectionne: true
          }));
          this.activitesDisponibles.set(acts);
        } else {
          this.chargerActivitesPourDestination(v.destination);
        }

        this.isLoading.set(false);
        this.calculerEstimationOrchestrateur();
      },
      error: () => {
        this.errorMessage.set('Impossible de charger le voyage.');
        this.isLoading.set(false);
      }
    });
  }

  // Sélection depuis la liste déroulante des destinations
  onChangementDestinationListe(nomVille: string): void {
    if (!nomVille) return;
    const dest = this.listeDestinations.find(d => d.nom === nomVille);
    if (dest) {
      this.appliquerDestination(dest);
      this.planifierEstimationOrchestrateur();
    }
  }

  // Changement en saisie manuelle libre
  onSaisieManuelleDestination(): void {
    if (this.destination.trim()) {
      this.resoudreCoordonnees(this.destination.trim());
      this.chargerActivitesPourDestination(this.destination.trim());
      this.planifierEstimationOrchestrateur();
    }
  }

  appliquerDestination(item: DestinationItem): void {
    this.destination = item.nom;
    this.destinationSelectionnee = item.nom;
    this.resolvedLat = item.lat;
    this.resolvedLon = item.lon;
    if (!this.isEditMode()) {
      this.budgetTND = item.budgetDefaut;
    }
    this.chargerActivitesPourDestination(item.nom);
  }

  chargerActivitesPourDestination(dest: string): void {
    const experiences = getActivitesPourDestination(dest, this.nbVoyageurs);
    this.activitesDisponibles.set(experiences);
  }

  // Mise à jour du nombre de voyageurs : propage par défaut aux activités
  onChangementNbVoyageurs(): void {
    if (this.nbVoyageurs < 1) this.nbVoyageurs = 1;
    this.nouvelleActiviteNbPart = this.nbVoyageurs;

    // Met à jour le nombre de participants des activités dont le nombre était aligné
    this.activitesDisponibles.update(list =>
      list.map(act => ({
        ...act,
        nbParticipants: this.nbVoyageurs
      }))
    );
  }

  selectionnerCategorie(code: string): void {
    this.selectedCategorie.set(code);
  }

  getCategorieBadge(code?: string): { nom: string; icone: string; cssClass: string } {
    const found = this.categories.find(c => c.code === code);
    if (found && found.code !== 'ALL') {
      return { nom: found.nom, icone: found.icone, cssClass: 'badge-' + found.code.toLowerCase() };
    }
    return { nom: 'Monument & Histoire', icone: 'bi-building', cssClass: 'badge-monument' };
  }

  toggleActiviteSelection(act: ExperienceCatalogue): void {
    act.selectionne = !act.selectionne;
    this.activitesDisponibles.update(list => [...list]);
  }

  ajusterParticipantsActivite(act: ExperienceCatalogue, delta: number): void {
    const current = act.nbParticipants || this.nbVoyageurs || 1;
    const nouveau = current + delta;
    if (nouveau >= 1) {
      act.nbParticipants = nouveau;
      this.activitesDisponibles.update(list => [...list]);
    }
  }

  ajouterActivitePersonnalisee(): void {
    if (!this.nouvelleActiviteTitre.trim()) return;

    const cat = this.nouvelleActiviteCategorie || (this.selectedCategorie() !== 'ALL' ? this.selectedCategorie() : 'MONUMENT');

    const nouvelle: ExperienceCatalogue = {
      id: 'custom-' + Date.now(),
      titre: this.nouvelleActiviteTitre.trim(),
      lieu: this.nouvelleActiviteLieu.trim() || this.destination,
      quartier: this.nouvelleActiviteQuartier.trim() || 'Centre-ville',
      categorie: cat,
      prixUnitaireTND: this.nouvelleActivitePrix > 0 ? this.nouvelleActivitePrix : 40,
      nbParticipants: this.nouvelleActiviteNbPart > 0 ? this.nouvelleActiviteNbPart : this.nbVoyageurs,
      selectionne: true
    };

    this.activitesDisponibles.update(list => [nouvelle, ...list]);

    // Reset du formulaire d'ajout
    this.nouvelleActiviteTitre = '';
    this.nouvelleActiviteLieu = '';
    this.nouvelleActiviteQuartier = '';
    this.nouvelleActivitePrix = 50;
    this.afficherFormAjoutPerso.set(false);
  }

  soumettreFormulaire(): void {
    this.errorMessage.set(null);

    const destFinale = this.destination.trim();
    if (!destFinale) {
      this.errorMessage.set('Veuillez renseigner ou sélectionner une destination.');
      return;
    }

    if (!this.dateDepartInput || !this.dateRetourInput) {
      this.errorMessage.set('Veuillez renseigner les dates de départ et de retour.');
      return;
    }

    if (new Date(this.dateRetourInput) < new Date(this.dateDepartInput)) {
      this.errorMessage.set('La date de retour doit être égale ou postérieure à la date de départ.');
      return;
    }

    if (this.budgetTND <= 0) {
      this.errorMessage.set('Le budget alloué doit être supérieur à 0 TND.');
      return;
    }

    if (this.nbVoyageurs < 1) {
      this.errorMessage.set('Le nombre de voyageurs doit être au moins de 1.');
      return;
    }

    // Résolution automatique des coordonnées si nécessaire
    this.resoudreCoordonnees(destFinale);

    // Conversion des expériences sélectionnées en entités Activite pour Spring Boot
    const activitesFinales: Activite[] = this.activitesDisponibles()
      .filter(a => a.selectionne)
      .map((a, idx) => {
        const nb = (a.nbParticipants && a.nbParticipants > 0) ? a.nbParticipants : this.nbVoyageurs;
        const total = Math.round(a.prixUnitaireTND * nb * 100.0) / 100.0;
        return {
          jour: (idx % 7) + 1,
          titre: a.titre,
          lieu: a.lieu,
          quartier: a.quartier,
          categorie: a.categorie || 'MONUMENT',
          prixUnitaire: a.prixUnitaireTND,
          nbParticipants: nb,
          coutEstime: total
        };
      });

    const payload: Voyage = {
      destination: destFinale,
      dateDepart: this.convertirDateVersBackend(this.dateDepartInput),
      dateRetour: this.convertirDateVersBackend(this.dateRetourInput),
      budgetTND: this.budgetTND,
      nbVoyageurs: this.nbVoyageurs,
      latitude: this.resolvedLat,
      longitude: this.resolvedLon,
      activites: activitesFinales
    };

    this.isSubmitting.set(true);

    if (this.isEditMode() && this.voyageId()) {
      this.voyageService.updateVoyage(this.voyageId()!, payload).subscribe({
        next: () => {
          this.isSubmitting.set(false);
          this.router.navigate(['/voyages', this.voyageId()], { queryParams: { style: this.styleVoyage } });
        },
        error: () => {
          this.errorMessage.set('Erreur lors de la mise à jour du voyage.');
          this.isSubmitting.set(false);
        }
      });
    } else {
      this.voyageService.createVoyage(payload).subscribe({
        next: (created) => {
          this.isSubmitting.set(false);
          this.router.navigate(['/voyages', created.id], { queryParams: { style: this.styleVoyage } });
        },
        error: () => {
          this.errorMessage.set('Erreur lors de la création du voyage.');
          this.isSubmitting.set(false);
        }
      });
    }
  }

  private resoudreCoordonnees(dest: string): void {
    const match = this.listeDestinations.find(d =>
      d.nom.toLowerCase() === dest.toLowerCase() || dest.toLowerCase().includes(d.nom.toLowerCase())
    );
    if (match) {
      this.resolvedLat = match.lat;
      this.resolvedLon = match.lon;
    }
  }

  // Convertit yyyy-MM-dd -> dd/MM/yyyy
  private convertirDateVersBackend(inputDate: string): string {
    const [y, m, d] = inputDate.split('-');
    return `${d}/${m}/${y}`;
  }

  // Convertit dd/MM/yyyy -> yyyy-MM-dd
  private convertirDateVersInput(backendDate: string): string {
    if (!backendDate) return '';
    const [d, m, y] = backendDate.split('/');
    return `${y}-${m.padStart(2, '0')}-${d.padStart(2, '0')}`;
  }

  private formatDateForInput(date: Date): string {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }
}
