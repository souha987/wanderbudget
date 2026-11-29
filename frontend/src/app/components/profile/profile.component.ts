import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent {
  authService = inject(AuthService);

  prenom = signal<string>(this.authService.currentUser().prenom);
  nom = signal<string>(this.authService.currentUser().nom);
  email = signal<string>(this.authService.currentUser().email);
  villeDepart = signal<string>(this.authService.currentUser().villeDepart);
  devisePreferee = signal<string>(this.authService.currentUser().devisePreferee);

  sauvegardeSucces = signal<boolean>(false);

  enregistrer(): void {
    this.authService.updateProfile({
      prenom: this.prenom(),
      nom: this.nom(),
      email: this.email(),
      villeDepart: this.villeDepart(),
      devisePreferee: this.devisePreferee()
    });

    this.sauvegardeSucces.set(true);
    setTimeout(() => this.sauvegardeSucces.set(false), 3000);
  }
}

