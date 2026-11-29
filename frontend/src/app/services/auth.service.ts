import { Injectable, signal } from '@angular/core';

export interface UserProfile {
  id: string;
  nom: string;
  prenom: string;
  email: string;
  villeDepart: string;
  devisePreferee: string;
  avatarUrl: string;
  isLoggedIn: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly STORAGE_KEY = 'wanderbudget_user_session';

  currentUser = signal<UserProfile>(this.loadUserSession());

  constructor() {}

  private loadUserSession(): UserProfile {
    try {
      const saved = localStorage.getItem(this.STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.warn('Erreur lecture session:', e);
    }

    // Profil par défaut pour une expérience immersive immédiate
    const defaultUser: UserProfile = {
      id: 'usr_wanderer_01',
      nom: 'Ben Salem',
      prenom: 'Amira',
      email: 'amira.bensalem@wanderbudget.tn',
      villeDepart: 'Tunis-Carthage (TUN)',
      devisePreferee: 'TND',
      avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
      isLoggedIn: true
    };

    this.saveUserSession(defaultUser);
    return defaultUser;
  }

  saveUserSession(user: UserProfile): void {
    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(user));
      this.currentUser.set(user);
    } catch (e) {
      console.warn('Erreur sauvegarde session:', e);
    }
  }

  login(email: string, prenom: string = 'Voyageur'): void {
    const updated: UserProfile = {
      ...this.currentUser(),
      email,
      prenom,
      isLoggedIn: true
    };
    this.saveUserSession(updated);
  }

  logout(): void {
    const loggedOut: UserProfile = {
      ...this.currentUser(),
      isLoggedIn: false
    };
    this.saveUserSession(loggedOut);
  }

  updateProfile(data: Partial<UserProfile>): void {
    const updated: UserProfile = {
      ...this.currentUser(),
      ...data
    };
    this.saveUserSession(updated);
  }
}

