import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { VoyageService } from '../../services/voyage.service';
import { ExternalApiService } from '../../services/external-api.service';
import { Voyage } from '../../models/voyage.model';

@Component({
  selector: 'app-destinations',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './destinations.component.html',
  styleUrls: ['./destinations.component.css']
})
export class DestinationsComponent implements OnInit {
  private voyageService = inject(VoyageService);
  private apiService = inject(ExternalApiService);

  voyages = signal<Voyage[]>([]);
  isLoading = signal<boolean>(true);
  errorMessage = signal<string | null>(null);

  searchQuery = signal<string>('');
  selectedFilter = signal<string>('all');
  favorites = signal<{ [id: number]: boolean }>({});
  convertedEur = signal<{ [id: number]: number }>({});

  photosMap: { [key: string]: string } = {
    'kyoto': 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1000&q=80',
    'istanbul': 'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=1000&q=80',
    'paris': 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1000&q=80',
    'tokyo': 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=1000&q=80',
    'rome': 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=1000&q=80',
    'santorin': 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=1000&q=80',
    'bali': 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1000&q=80',
    'barcelone': 'https://images.unsplash.com/photo-1583422409516-2895a77efded?auto=format&fit=crop&w=1000&q=80',
    'new york': 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=1000&q=80'
  };

  countriesMap: { [key: string]: string } = {
    'kyoto': 'Japon',
    'tokyo': 'Japon',
    'istanbul': 'Turquie',
    'paris': 'France',
    'rome': 'Italie',
    'santorin': 'Grèce',
    'bali': 'Indonésie',
    'barcelone': 'Espagne',
    'new york': 'États-Unis'
  };

  weatherSnippets: { [key: string]: { temp: string, icon: string } } = {
    'kyoto': { temp: '18°C', icon: 'bi-sun-fill' },
    'tokyo': { temp: '17°C', icon: 'bi-cloud-sun' },
    'istanbul': { temp: '15°C', icon: 'bi-cloud-sun' },
    'paris': { temp: '12°C', icon: 'bi-cloud-rain' },
    'rome': { temp: '19°C', icon: 'bi-sun-fill' },
    'santorin': { temp: '22°C', icon: 'bi-sun-fill' },
    'bali': { temp: '29°C', icon: 'bi-brightness-high-fill' },
    'barcelone': { temp: '20°C', icon: 'bi-sun-fill' },
    'new york': { temp: '14°C', icon: 'bi-cloud-fill' }
  };

  filteredVoyages = computed(() => {
    let list = this.voyages();
    const q = this.searchQuery().trim().toLowerCase();
    const filter = this.selectedFilter();

    if (q) {
      list = list.filter(v =>
        v.destination.toLowerCase().includes(q) ||
        this.getCountry(v.destination).toLowerCase().includes(q)
      );
    }

    if (filter === 'asia') {
      list = list.filter(v => ['kyoto', 'tokyo', 'bali'].includes(v.destination.toLowerCase()));
    } else if (filter === 'europe') {
      list = list.filter(v => ['paris', 'rome', 'santorin', 'barcelone', 'istanbul'].includes(v.destination.toLowerCase()));
    } else if (filter === 'america') {
      list = list.filter(v => ['new york'].includes(v.destination.toLowerCase()));
    } else if (filter === 'budget') {
      list = list.filter(v => v.budgetTND <= 3500);
    }

    return list;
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
        this.errorMessage.set('Impossible de charger les destinations pour le moment.');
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

  getPhoto(dest: string): string {
    return this.photosMap[dest.toLowerCase()] || 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1000&q=80';
  }

  getCountry(dest: string): string {
    return this.countriesMap[dest.toLowerCase()] || 'Monde';
  }

  getWeather(dest: string): { temp: string, icon: string } {
    return this.weatherSnippets[dest.toLowerCase()] || { temp: '20°C', icon: 'bi-sun-fill' };
  }

  toggleFavorite(id: number | undefined, event: Event): void {
    event.stopPropagation();
    event.preventDefault();
    if (!id) return;
    this.favorites.update(favs => ({ ...favs, [id]: !favs[id] }));
  }

  calculerDuree(depart: string, retour: string): number {
    try {
      const p1 = depart.split('/');
      const p2 = retour.split('/');
      if (p1.length === 3 && p2.length === 3) {
        const d1 = new Date(parseInt(p1[2]), parseInt(p1[1]) - 1, parseInt(p1[0]));
        const d2 = new Date(parseInt(p2[2]), parseInt(p2[1]) - 1, parseInt(p2[0]));
        const diff = Math.round((d2.getTime() - d1.getTime()) / (1000 * 3600 * 24));
        return diff > 0 ? diff : 7;
      }
    } catch {
      return 7;
    }
    return 7;
  }
}
