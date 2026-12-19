# 🌍 WanderBudget — Plateforme SOA de Planification & Budget de Voyages

[![WanderBudget CI](https://github.com/souha987/wanderbudget/actions/workflows/ci.yml/badge.svg)](https://github.com/souha987/wanderbudget/actions/workflows/ci.yml)

**WanderBudget** est une application web moderne basée sur une **Architecture Orientée Services (SOA)** permettant aux voyageurs de planifier leurs séjours, de piloter leur budget en **Dinars Tunisiens (TND)** et de consommer des services tiers en temps réel (météo, conversion de devises, données encyclopédiques).

---

## 🎬 Démonstration

https://github.com/user-attachments/assets/af284a8a-560b-46b1-bce5-3c441f9a6bcc

> Une copie locale de la vidéo (H.264, 720p, `faststart`) est également disponible dans [`docs/demo.mp4`](docs/demo.mp4).

---

## 🏗️ Architecture du Projet

Le projet suit les principes SOA en découplant les fonctionnalités métier et en orchestrant plusieurs services internes et externes :

```
wanderbudget/
├── backend/                  # API REST Spring Boot 3.2 (Java 17)
│   ├── src/main/java/com/wanderbudget/
│   │   ├── config/           # Configuration CORS, RestTemplate & DataInitializer
│   │   ├── controller/       # Endpoints REST (Voyages, Activités, Météo, Devises, Wiki)
│   │   ├── model/            # Entités JPA (Voyage, Activite)
│   │   ├── repository/       # Repositories Spring Data JPA (H2 in-memory)
│   │   └── service/          # Services métier et intégrations Web Services
│   └── src/main/resources/   # Configuration application.properties (Port 8080, H2)
│
└── frontend/                 # Client SPA Angular 17 (Standalone Components & Signals)
    ├── src/app/
    │   ├── components/
    │   │   ├── navbar/       # Barre de navigation & Convertisseur rapide TND
    │   │   ├── voyage-list/  # Tableau de bord, statistiques & cartes de voyages
    │   │   ├── voyage-form/  # Formulaire création/édition avec presets GPS
    │   │   └── voyage-detail/# Vue complète : Wiki, Météo, Budget & Planning journalier
    │   ├── models/           # Interfaces TypeScript (Voyage, Activite, DTOs SOA)
    │   └── services/         # Clients HTTP Angular (VoyageService, ExternalApiService)
    └── angular.json
```

---

## 🌐 Services Web & Intégrations SOA

L'application consomme et expose les services suivants :

| Service | Fournisseur / Protocole | Rôle dans l'application | Endpoint Backend |
|---|---|---|---|
| **Gestion des Voyages (`VoyageBudgetService`)** | Service Interne 1 (REST / JPA) | CRUD des voyages, suivi des dépenses en TND, calcul du solde restant et alertes tri-chromatiques | `GET, POST, PUT, DELETE /api/voyages` |
| **Orchestrateur (`SmartTravelPlannerService`)** | Service Interne 2 (Composite) | Agrégation des 4 services externes pour estimer le budget journalier (Hébergement, Repas, Transport, Visites) | `POST /api/planner/estimate` |
| **Prévisions Météo** | **Open-Meteo REST API** (Externe 1) | Températures min/max et conditions météo sur la durée du séjour | `GET /api/meteo?lat=..&lon=..&dateDepart=..&dateRetour=..` |
| **Conversion Multi-Devises**| **ER-API (Exchange Rates)** (Externe 2) | Conversion en direct du budget TND vers EUR (€), USD ($), GBP (£), MAD | `GET /api/devise?montant=..` |
| **Guides & Photos** | **Wikipedia REST API** (Externe 3) | Récupération automatique du résumé et de la photo de couverture | `GET /api/wiki?destination=..` |
| **Lieux & Commodités** | **Places & Amenities API** (Externe 4) | Localisation par catégorie : Pharmacies/Santé, Restaurants, Banques/DAB, Culture | `GET /api/places?destination=..&categorie=..` |

---

## 🚀 Démarrage Rapide

### 1. Prérequis
- **Java 17+** et **Maven**
- **Node.js 18+** et **npm**

### 2. Lancer le Backend (Spring Boot)
```bash
cd backend
mvn spring-boot:run
```
- Le serveur démarre sur **`http://localhost:8082`**.
- Console H2 accessible sur **`http://localhost:8082/h2-console`** (`jdbc:h2:mem:wanderbudgetdb`, utilisateur `sa`, mot de passe vide).
- Des données de test (Istanbul, Paris, Rome) sont automatiquement injectées au démarrage via `DataInitializer`.

### 3. Lancer le Frontend (Angular)
```bash
cd frontend
npm start
```
- L'application est accessible sur **`http://localhost:4200`**.

---

## 🎨 Fonctionnalités Clés du Frontend

1. **Tableau de bord interactif** :
   - Vue d'ensemble avec métriques clés : nombre de voyages, budget cumulé en TND, voyageurs et activités.
   - Recherche en direct par destination.
2. **Fiche détaillée du voyage** :
   - Présentation avec photo et résumé Wikipedia officiel.
   - Jauge dynamique de consommation du budget (vert / orange / rouge si dépassement).
   - Tableau des cours de change en temps réel (EUR, USD, GBP, MAD).
   - Prévisions météo journalières avec icônes adaptées.
   - Planning jour par jour avec ajout et suppression d'activités en un clic.
3. **Formulaire intelligent** :
   - Remplissage rapide par clic sur des destinations populaires (Paris, Istanbul, Rome, Tokyo, Madrid, Tunis, Dubaï...).
   - Injection automatique des coordonnées GPS pour la météo.
4. **Convertisseur express dans la barre de navigation** :
   - Modal accessible depuis n'importe quelle page pour convertir un montant TND instantanément.

