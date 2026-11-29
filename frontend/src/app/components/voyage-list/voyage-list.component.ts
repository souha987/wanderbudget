import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { VoyageService } from '../../services/voyage.service';
import { ExternalApiService } from '../../services/external-api.service';
import { Voyage } from '../../models/voyage.model';

@Component({
  selector: 'app-voyage-list',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './voyage-list.component.html',
  styleUrls: ['./voyage-list.component.css']
})
export class VoyageListComponent implements OnInit {
  private voyageService = inject(VoyageService);
  private apiService = inject(ExternalApiService);

  voyages = signal<Voyage[]>([]);
  isLoading = signal<boolean>(true);
  errorMessage = signal<string | null>(null);

  // Recherche & Tri
  searchQuery = signal<string>('');
  sortBy = signal<'date' | 'budget' | 'destination'>('date');
  convertedEur = signal<{ [id: number]: number }>({});

  photosMap: { [key: string]: string } = {
    'kyoto': 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=600&q=80',
    'istanbul': 'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=600&q=80',
    'paris': 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=600&q=80',
    'tokyo': 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=600&q=80',
    'rome': 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=600&q=80',
    'santorin': 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=600&q=80',
    'bali': 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=600&q=80',
    'barcelone': 'https://images.unsplash.com/photo-1583422409516-2895a77efded?auto=format&fit=crop&w=600&q=80',
    'new york': 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=600&q=80'
  };

  filteredVoyages = computed(() => {
    let list = this.voyages();
    const q = this.searchQuery().trim().toLowerCase();

    if (q) {
      list = list.filter(v => v.destination.toLowerCase().includes(q));
    }

    const sort = this.sortBy();
    return [...list].sort((a, b) => {
      if (sort === 'budget') {
        return (b.budgetTND || 0) - (a.budgetTND || 0);
      }
      if (sort === 'destination') {
        return a.destination.localeCompare(b.destination);
      }
      return 0; // garde l'ordre chronologique des id
    });
  });

  ngOnInit(): void {
    this.chargerVoyages();
  }

  chargerVoyages(): void {
    this.isLoading.set(true);
    this.errorMessage.set(null);
    this.voyageService.getVoyages().subscribe({
      next: (data: Voyage[]) => {
        this.voyages.set(data);
        this.isLoading.set(false);
        this.chargerConversions(data);
      },
      error: () => {
        this.errorMessage.set('Connexion au serveur WanderBudget en cours...');
        this.isLoading.set(false);
      }
    });
  }

  private chargerConversions(list: Voyage[]): void {
    list.forEach(v => {
      if (v.id && v.budgetTND) {
        this.apiService.convertirDevise(v.budgetTND).subscribe({
          next: (res) => {
            if (res && res.EUR && v.id) {
              const eurVal = res.EUR;
              this.convertedEur.update(m => ({ ...m, [v.id!]: eurVal }));
            }
          }
        });
      }
    });
  }

  supprimerVoyage(id: number | undefined, dest: string, event: Event): void {
    event.stopPropagation();
    if (!id) return;
    if (confirm(`Êtes-vous sûr de vouloir supprimer le voyage vers ${dest} ?`)) {
      this.voyageService.deleteVoyage(id).subscribe({
        next: () => {
          this.voyages.update(list => list.filter(v => v.id !== id));
        },
        error: (err) => {
          console.error('Erreur suppression:', err);
          alert('Impossible de supprimer ce voyage.');
        }
      });
    }
  }

  getDepenses(v: Voyage): number {
    return v.activites ? v.activites.reduce((sum, a) => sum + (a.coutEstime || 0), 0) : 0;
  }

  getPourcentage(v: Voyage): number {
    const dep = this.getDepenses(v);
    if (!v.budgetTND || v.budgetTND <= 0) return 0;
    return Math.min(100, Math.round((dep / v.budgetTND) * 100));
  }

  getPhoto(dest: string): string {
    return this.photosMap[dest.toLowerCase()] || 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=600&q=80';
  }
}
