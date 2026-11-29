import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { VoyageService } from '../../services/voyage.service';
import { ExternalApiService, DeviseResponse } from '../../services/external-api.service';
import { AuthService } from '../../services/auth.service';
import { Voyage } from '../../models/voyage.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  private voyageService = inject(VoyageService);
  private apiService = inject(ExternalApiService);
  authService = inject(AuthService);

  voyages = signal<Voyage[]>([]);
  isLoading = signal<boolean>(true);
  errorMessage = signal<string | null>(null);

  // Widget Devises Rapide
  quickMontant: number = 2000;
  quickDeviseResult = signal<DeviseResponse | null>(null);
  isLoadingQuickDevise = signal<boolean>(false);

  // Date du jour
  currentDateStr = new Intl.DateTimeFormat('fr-FR', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  }).format(new Date());

  // Photos des destinations
  photosMap: { [key: string]: string } = {
    'kyoto': 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=500&q=80',
    'istanbul': 'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=500&q=80',
    'paris': 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=500&q=80',
    'tokyo': 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=500&q=80',
    'rome': 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=500&q=80',
    'santorin': 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=500&q=80',
    'bali': 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=500&q=80',
    'barcelone': 'https://images.unsplash.com/photo-1583422409516-2895a77efded?auto=format&fit=crop&w=500&q=80',
    'new york': 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=500&q=80'
  };

  // KPIs Calculés
  kpis = computed(() => {
    const list = this.voyages();
    let totalBudget = 0;
    let totalDepenses = 0;
    let totalActivites = 0;

    list.forEach(v => {
      totalBudget += v.budgetTND || 0;
      if (v.activites) {
        v.activites.forEach(a => {
          totalDepenses += a.coutEstime || 0;
          totalActivites++;
        });
      }
    });

    const solde = totalBudget - totalDepenses;
    const ratio = totalBudget > 0 ? Math.round((totalDepenses / totalBudget) * 100) : 0;

    return {
      nbVoyages: list.length,
      totalBudget,
      totalDepenses,
      solde,
      ratio,
      totalActivites
    };
  });

  // Données pour le Graphique de Répartition du Budget
  topDestinationsBudget = computed(() => {
    return [...this.voyages()]
      .sort((a, b) => (b.budgetTND || 0) - (a.budgetTND || 0))
      .slice(0, 5)
      .map(v => {
        const depenses = v.activites ? v.activites.reduce((sum, a) => sum + (a.coutEstime || 0), 0) : 0;
        const pct = v.budgetTND > 0 ? Math.min(100, Math.round((depenses / v.budgetTND) * 100)) : 0;
        return {
          id: v.id,
          nom: v.destination,
          budget: v.budgetTND,
          depenses,
          pourcentage: pct
        };
      });
  });

  ngOnInit(): void {
    this.chargerDonnees();
    this.actualiserDevises();
  }

  chargerDonnees(): void {
    this.isLoading.set(true);
    this.errorMessage.set(null);
    this.voyageService.getVoyages().subscribe({
      next: (data) => {
        this.voyages.set(data);
        this.isLoading.set(false);
      },
      error: () => {
        this.errorMessage.set('Connexion au serveur de données en cours...');
        this.isLoading.set(false);
      }
    });
  }

  actualiserDevises(): void {
    if (!this.quickMontant || this.quickMontant <= 0) return;
    this.isLoadingQuickDevise.set(true);
    this.apiService.convertirDevise(this.quickMontant).subscribe({
      next: (res) => {
        this.quickDeviseResult.set(res);
        this.isLoadingQuickDevise.set(false);
      },
      error: () => {
        this.isLoadingQuickDevise.set(false);
      }
    });
  }

  getDepensesVoyage(v: Voyage): number {
    return v.activites ? v.activites.reduce((sum, a) => sum + (a.coutEstime || 0), 0) : 0;
  }

  getPourcentageVoyage(v: Voyage): number {
    const dep = this.getDepensesVoyage(v);
    if (!v.budgetTND || v.budgetTND <= 0) return 0;
    return Math.min(100, Math.round((dep / v.budgetTND) * 100));
  }

  getPhoto(dest: string): string {
    return this.photosMap[dest.toLowerCase()] || 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=500&q=80';
  }
}

