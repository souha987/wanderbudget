import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { VoyageService } from '../../services/voyage.service';
import { ExternalApiService, DeviseResponse, DeviseItem } from '../../services/external-api.service';
import { Voyage } from '../../models/voyage.model';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
  private voyageService = inject(VoyageService);
  private apiService = inject(ExternalApiService);

  voyages = signal<Voyage[]>([]);
  isLoading = signal<boolean>(true);
  errorMessage = signal<string | null>(null);

  // Champs de recherche réels et fonctionnels
  fromLocation: string = 'Tunis (TUN)';
  searchQuery = signal<string>('');
  departDate: string = '2026-11-20';
  returnDate: string = '2026-11-27';
  travelersText: string = '2 Voyageurs';

  activeCategory = signal<string>('all');
  favorites = signal<{ [id: string]: boolean }>({});

  // Devises ER-API
  convertedEur = signal<{ [voyageId: number]: number }>({});
  isDeviseModalOpen = signal<boolean>(false);
  modalMontant: number = 3000;
  modalDeviseChoisie: string = 'EUR';
  modalConversionResult = signal<DeviseResponse | null>(null);
  isLoadingModalDevise = signal<boolean>(false);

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

  // Suggestions Populaires 100% en Dinars Tunisiens (TND)
  aiSuggestions = [
    {
      id: 'bali',
      destination: 'Bali, Indonésie',
      priceTND: 2800,
      image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=400&q=80',
      voyageId: 7
    },
    {
      id: 'santorin',
      destination: 'Santorin, Grèce',
      priceTND: 3900,
      image: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=400&q=80',
      voyageId: 6
    },
    {
      id: 'istanbul',
      destination: 'Istanbul, Turquie',
      priceTND: 3500,
      image: 'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=400&q=80',
      voyageId: 2
    },
    {
      id: 'kyoto',
      destination: 'Kyoto, Japon',
      priceTND: 5600,
      image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=400&q=80',
      voyageId: 1
    }
  ];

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
    const query = this.searchQuery().trim().toLowerCase();
    const cat = this.activeCategory();

    if (query) {
      list = list.filter(v =>
        v.destination.toLowerCase().includes(query) ||
        (this.getCountry(v.destination).toLowerCase().includes(query))
      );
    }

    if (cat === 'asia') {
      list = list.filter(v => {
        const dest = v.destination.toLowerCase();
        return dest.includes('kyoto') || dest.includes('tokyo') || dest.includes('bali');
      });
    } else if (cat === 'europe') {
      list = list.filter(v => {
        const dest = v.destination.toLowerCase();
        return dest.includes('paris') || dest.includes('rome') || dest.includes('santorin') || dest.includes('barcelone') || dest.includes('istanbul');
      });
    } else if (cat === 'budget') {
      list = list.filter(v => v.budgetTND <= 3500);
    } else if (cat === 'long') {
      list = list.filter(v => this.calculerDuree(v.dateDepart, v.dateRetour) >= 7);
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
      next: (data) => {
        this.voyages.set(data);
        this.isLoading.set(false);
        this.chargerConversionsDevises(data);
      },
      error: () => {
        this.errorMessage.set('Connexion au serveur en cours de rétablissement...');
        this.isLoading.set(false);
      }
    });
  }

  private chargerConversionsDevises(voyages: Voyage[]): void {
    voyages.forEach(v => {
      if (v.id && v.budgetTND) {
        this.apiService.convertirDevise(v.budgetTND).subscribe({
          next: (res) => {
            if (res && res.EUR && v.id) {
              const eur = res.EUR;
              this.convertedEur.update(m => ({ ...m, [v.id!]: eur }));
            }
          },
          error: () => {}
        });
      }
    });
  }

  swapLocations(): void {
    const temp = this.fromLocation;
    this.fromLocation = this.searchQuery() || 'Kyoto (Japon)';
    this.searchQuery.set(temp);
  }

  getDestinationPhoto(destination: string): string {
    const key = destination.trim().toLowerCase();
    return this.photosMap[key] || 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1000&q=80';
  }

  getCountry(destination: string): string {
    const key = destination.trim().toLowerCase();
    return this.countriesMap[key] || 'International';
  }

  getWeatherSnippet(destination: string): { temp: string, icon: string } {
    const key = destination.trim().toLowerCase();
    return this.weatherSnippets[key] || { temp: '20°C', icon: 'bi-sun-fill' };
  }

  calculerDuree(depart: string, retour: string): number {
    try {
      const pDep = depart.split('/');
      const pRet = retour.split('/');
      if (pDep.length === 3 && pRet.length === 3) {
        const d1 = new Date(parseInt(pDep[2]), parseInt(pDep[1]) - 1, parseInt(pDep[0]));
        const d2 = new Date(parseInt(pRet[2]), parseInt(pRet[1]) - 1, parseInt(pRet[0]));
        const diff = Math.round((d2.getTime() - d1.getTime()) / (1000 * 3600 * 24));
        return diff > 0 ? diff : 7;
      }
    } catch {
      return 7;
    }
    return 7;
  }

  toggleFavorite(id: string, event: Event): void {
    event.stopPropagation();
    event.preventDefault();
    this.favorites.update(favs => ({
      ...favs,
      [id]: !favs[id]
    }));
  }

  scrollTrack(direction: 'left' | 'right'): void {
    const track = document.getElementById('media-cards-track');
    if (track) {
      const amount = direction === 'left' ? -380 : 380;
      track.scrollBy({ left: amount, behavior: 'smooth' });
    }
  }

  openDeviseModal(): void {
    this.isDeviseModalOpen.set(true);
    this.calculerModalDevise();
  }

  closeDeviseModal(): void {
    this.isDeviseModalOpen.set(false);
  }

  onModalDeviseChange(devise: string): void {
    this.modalDeviseChoisie = devise;
    this.calculerModalDevise();
  }

  calculerModalDevise(): void {
    if (!this.modalMontant || this.modalMontant <= 0) return;
    this.isLoadingModalDevise.set(true);
    this.apiService.convertirDevise(this.modalMontant, this.modalDeviseChoisie).subscribe({
      next: (res) => {
        this.modalConversionResult.set(res);
        if (res.devisesDisponibles && res.devisesDisponibles.length > 0) {
          this.devisesDisponibles = res.devisesDisponibles;
        }
        this.isLoadingModalDevise.set(false);
      },
      error: () => {
        this.isLoadingModalDevise.set(false);
      }
    });
  }
}
