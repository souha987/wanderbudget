import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import {
  ExternalApiService,
  DeviseResponse,
  DeviseItem,
  MeteoResponse,
  WikiResponse,
  PlaceDto
} from '../../services/external-api.service';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './services.component.html',
  styleUrls: ['./services.component.css']
})
export class ServicesComponent implements OnInit {
  private apiService = inject(ExternalApiService);

  activeTab = signal<'all' | 'external'>('all');

  // --- VILLES DISPONIBLES ---
  villes = [
    { nom: 'Rome', lat: 41.9028, lon: 12.4964, pays: 'Italie' },
    { nom: 'Kyoto', lat: 35.0116, lon: 135.7681, pays: 'Japon' },
    { nom: 'Istanbul', lat: 41.0082, lon: 28.9784, pays: 'Turquie' },
    { nom: 'Paris', lat: 48.8566, lon: 2.3522, pays: 'France' },
    { nom: 'Tokyo', lat: 35.6762, lon: 139.6503, pays: 'Japon' },
    { nom: 'Tunis', lat: 36.8065, lon: 10.1815, pays: 'Tunisie' },
    { nom: 'Santorin', lat: 36.3932, lon: 25.4615, pays: 'Grèce' },
    { nom: 'Bali', lat: -8.4095, lon: 115.1889, pays: 'Indonésie' },
    { nom: 'Barcelone', lat: 41.3879, lon: 2.1699, pays: 'Espagne' }
  ];

  // 1. ER-API Devises (Exigence 6)
  montantDevise: number = 3500;
  deviseChoisie: string = 'EUR';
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
  resultatDevise = signal<DeviseResponse | null>(null);
  isLoadingDevise = signal<boolean>(false);

  // 2. Open-Meteo
  villeSelectionnee = this.villes[0];
  resultatMeteo = signal<MeteoResponse | null>(null);
  isLoadingMeteo = signal<boolean>(false);

  // 3. Wikipedia FR
  wikiQuery: string = 'Rome';
  resultatWiki = signal<WikiResponse | null>(null);
  isLoadingWiki = signal<boolean>(false);

  // 4. Places & Amenities (Service Externe 4 Optimisé - Exigence 5)
  villePlaces = this.villes[0];
  categoriePlaces: string = 'all';
  resultatPlaces = signal<PlaceDto[]>([]);
  isLoadingPlaces = signal<boolean>(false);

  ngOnInit(): void {
    this.calculerDevises();
    this.chargerMeteo();
    this.rechercherWiki();
    this.chargerPlaces();
  }

  // --- Devises ER-API ---
  calculerDevises(): void {
    if (!this.montantDevise || this.montantDevise <= 0) return;
    this.isLoadingDevise.set(true);
    this.apiService.convertirDevise(this.montantDevise, this.deviseChoisie).subscribe({
      next: (res) => {
        this.resultatDevise.set(res);
        if (res.devisesDisponibles && res.devisesDisponibles.length > 0) {
          this.devisesDisponibles = res.devisesDisponibles;
        }
        this.isLoadingDevise.set(false);
      },
      error: () => this.isLoadingDevise.set(false)
    });
  }

  changerDeviseChoisie(devise: string): void {
    this.deviseChoisie = devise;
    this.calculerDevises();
  }

  // --- Météo Open-Meteo ---
  changerVille(v: any): void {
    this.villeSelectionnee = v;
    this.chargerMeteo();
  }

  chargerMeteo(): void {
    this.isLoadingMeteo.set(true);
    const today = new Date();
    const in7Days = new Date();
    in7Days.setDate(today.getDate() + 7);

    const f1 = today.toISOString().split('T')[0];
    const f2 = in7Days.toISOString().split('T')[0];

    this.apiService.getMeteo(this.villeSelectionnee.lat, this.villeSelectionnee.lon, f1, f2).subscribe({
      next: (res) => {
        this.resultatMeteo.set(res);
        this.isLoadingMeteo.set(false);
      },
      error: () => this.isLoadingMeteo.set(false)
    });
  }

  getWeatherIcon(code: number): string {
    if (code === 0) return 'bi-sun-fill text-warning';
    if ([1, 2].includes(code)) return 'bi-cloud-sun text-warning';
    if (code === 3) return 'bi-cloud-fill text-muted';
    if ([45, 48].includes(code)) return 'bi-cloud-fog2 text-muted';
    if ([51, 53, 55, 61, 63, 65].includes(code)) return 'bi-cloud-rain-fill text-info';
    if ([71, 73, 75, 77, 85, 86].includes(code)) return 'bi-snow text-info';
    if ([95, 96, 99].includes(code)) return 'bi-cloud-lightning-rain-fill text-danger';
    return 'bi-sun-fill text-warning';
  }

  getWeatherLabel(code: number): string {
    if (code === 0) return 'Ciel dégagé / Ensoleillé';
    if ([1, 2].includes(code)) return 'Éclaircies passagères';
    if (code === 3) return 'Nuageux';
    if ([45, 48].includes(code)) return 'Brume ou brouillard';
    if ([51, 53, 55].includes(code)) return 'Bruine légère';
    if ([61, 63, 65].includes(code)) return 'Pluie soutenue';
    if ([71, 73, 75].includes(code)) return 'Chutes de neige';
    if ([95, 96, 99].includes(code)) return 'Orage électrique';
    return 'Conditions tempérées';
  }

  // --- Wikipedia FR ---
  rechercherWiki(): void {
    if (!this.wikiQuery || this.wikiQuery.trim().length === 0) return;
    this.isLoadingWiki.set(true);
    this.apiService.getWikiInfo(this.wikiQuery).subscribe({
      next: (res) => {
        this.resultatWiki.set(res);
        this.isLoadingWiki.set(false);
      },
      error: () => this.isLoadingWiki.set(false)
    });
  }

  // --- Places & Commodités (Service Externe 4) ---
  changerVillePlaces(v: any): void {
    this.villePlaces = v;
    this.chargerPlaces();
  }

  changerCategoriePlaces(cat: string): void {
    this.categoriePlaces = cat;
    this.chargerPlaces();
  }

  chargerPlaces(): void {
    this.isLoadingPlaces.set(true);
    this.apiService.getPlaces(
      this.villePlaces.nom,
      this.categoriePlaces,
      this.villePlaces.lat,
      this.villePlaces.lon,
      2500
    ).subscribe({
      next: (places) => {
        this.resultatPlaces.set(places);
        this.isLoadingPlaces.set(false);
      },
      error: () => this.isLoadingPlaces.set(false)
    });
  }

  getCategoryIcon(cat: string): string {
    const c = (cat || '').toLowerCase();
    if (c.includes('pharmacie') || c.includes('santé')) return 'bi-heart-pulse-fill text-danger';
    if (c.includes('resto') || c.includes('restauration') || c.includes('café')) return 'bi-cup-hot-fill text-warning';
    if (c.includes('banque') || c.includes('dab') || c.includes('atm')) return 'bi-credit-card-2-front-fill text-success';
    if (c.includes('culture') || c.includes('monument') || c.includes('attraction')) return 'bi-bank text-primary';
    return 'bi-geo-alt-fill text-terracotta';
  }
}
