import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-auth',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './auth.component.html',
  styleUrls: ['./auth.component.css']
})
export class AuthComponent {
  private authService = inject(AuthService);
  private router = inject(Router);

  isRegisterMode = signal<boolean>(false);
  errorMessage = signal<string | null>(null);
  isLoading = signal<boolean>(false);

  // Form Fields
  email: string = 'amira.bensalem@wanderbudget.tn';
  motDePasse: string = 'wander2026';
  prenom: string = 'Amira';
  nom: string = 'Ben Salem';
  villeDepart: string = 'Tunis-Carthage (TUN)';

  toggleMode(register: boolean): void {
    this.isRegisterMode.set(register);
    this.errorMessage.set(null);
  }

  soumettre(): void {
    if (!this.email || !this.motDePasse) {
      this.errorMessage.set('Veuillez renseigner tous les champs obligatoires.');
      return;
    }

    this.isLoading.set(true);
    this.errorMessage.set(null);

    setTimeout(() => {
      if (this.isRegisterMode()) {
        this.authService.updateProfile({
          email: this.email,
          prenom: this.prenom || 'Voyageur',
          nom: this.nom || '',
          villeDepart: this.villeDepart || 'Tunis-Carthage (TUN)',
          isLoggedIn: true
        });
      } else {
        this.authService.login(this.email, this.prenom || 'Amira');
      }

      this.isLoading.set(false);
      this.router.navigate(['/dashboard']);
    }, 400);
  }
}

