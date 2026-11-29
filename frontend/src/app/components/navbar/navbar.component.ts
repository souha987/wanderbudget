import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router, NavigationEnd } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { filter } from 'rxjs/operators';
import { ExternalApiService, DeviseResponse, DeviseItem } from '../../services/external-api.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent {
  private apiService = inject(ExternalApiService);
  private router = inject(Router);

  isMobileMenuOpen = signal<boolean>(false);
  isHomePage = signal<boolean>(true);

  // Modale Convertisseur de Devises ER-API
  isModalOpen = signal<boolean>(false);
  isLoadingDevise = signal<boolean>(false);
  montantSaisi: number = 1000;
  deviseChoisie: string = 'EUR';
  resultatDevise = signal<DeviseResponse | null>(null);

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

  constructor() {
    this.checkCurrentRoute(this.router.url);
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe((event: any) => {
      this.checkCurrentRoute(event.urlAfterRedirects || event.url);
    });
  }

  private checkCurrentRoute(url: string): void {
    const cleanUrl = url.split('?')[0].split('#')[0];
    this.isHomePage.set(cleanUrl === '/' || cleanUrl === '');
  }

  toggleMobileMenu(): void {
    this.isMobileMenuOpen.update(v => !v);
  }

  closeMobileMenu(): void {
    this.isMobileMenuOpen.set(false);
  }

  openDeviseModal(): void {
    this.isModalOpen.set(true);
    this.closeMobileMenu();
    this.calculerConversion();
  }

  closeDeviseModal(): void {
    this.isModalOpen.set(false);
  }

  onChangementDevise(nouvelleDevise: string): void {
    this.deviseChoisie = nouvelleDevise;
    this.calculerConversion();
  }

  calculerConversion(): void {
    if (!this.montantSaisi || this.montantSaisi <= 0) return;
    this.isLoadingDevise.set(true);
    this.apiService.convertirDevise(this.montantSaisi, this.deviseChoisie).subscribe({
      next: (data) => {
        this.resultatDevise.set(data);
        if (data.devisesDisponibles && data.devisesDisponibles.length > 0) {
          this.devisesDisponibles = data.devisesDisponibles;
        }
        this.isLoadingDevise.set(false);
      },
      error: (err) => {
        console.error('Erreur conversion devises:', err);
        this.isLoadingDevise.set(false);
      }
    });
  }
}
