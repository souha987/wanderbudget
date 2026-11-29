# 🧭 WanderBudget — Documentation d'Architecture SOA & Spécifications (AGENTS.md)

Ce document formalise l'intégralité de la **logique technique et architecturale** du projet **WanderBudget**, son **état actuel**, ainsi que sa **version cible calibrée pour la soutenance (4 Services Externes Consommés + 2 Services Internes Développés)**.

---

## 📑 Sommaire
1. [Vision Globale du Projet](#1-vision-globale-du-projet)
2. [Partie 1 : Logique de l'Application Existante](#2-partie-1--logique-de-lapplication-existante)
   - 2.1. Pile Technologique & Découpage
   - 2.2. Modèles de Données (JPA / BDD H2)
   - 2.3. Endpoints REST & Services Actuels
   - 2.4. Frontend Angular (Composants & Flux Réactifs)
3. [Partie 2 : Architecture Cible (4 Externes + 2 Internes)](#3-partie-2--architecture-cible-4-externes--2-internes)
   - 3.1. Les 4 Services Externes Consommés
   - 3.2. Les 2 Services Internes Développés (Métier & Orchestration)
   - 3.3. Schéma Global d'Orchestration SOA
4. [Partie 3 : Contrats d'API & Détails d'Implémentation Cible](#4-partie-3--contrats-dapi--détails-dimplémentation-cible)
   - 4.1. Nouveau Service Externe : Places / Lieux par Catégorie
   - 4.2. Nouveau Service Interne : Smart Travel Planner (Composite)
5. [Partie 4 : Argumentaire pour la Soutenance & le Jury SOA](#5-partie-4--argumentaire-pour-la-soutenance--le-jury-soa)

---

## 1. Vision Globale du Projet

**WanderBudget** est une plateforme web conçue selon les principes d'une **Architecture Orientée Services (SOA)**. 
Elle résout la problématique des voyageurs (particulièrement tunisiens) qui souhaitent :
1. Planifier et budgétiser un séjour en **Dinars Tunisiens (TND)** avec suivi des dépenses réelles.
2. Disposer en temps réel d'informations fiables sur leur destination (météo, taux de change, histoire/culture).
3. Localiser instantanément les services indispensables sur place (**pharmacies de garde/santé, restaurants, distributeurs/banques, culture & loisirs**) filtrables par catégorie.
4. Bénéficier d'une **estimation prévisionnelle intelligente** calculée par composition de services.

---

## 2. Partie 1 : Logique de l'Application Existante

### 2.1. Pile Technologique & Découpage

```
wanderbudget/
├── backend/                       # Micro-service Spring Boot 3.2.0 (Java 17, Port 8082)
│   ├── src/main/java/com/wanderbudget/
│   │   ├── config/                # AppConfig (CORS, RestTemplate), DataInitializer
│   │   ├── controller/            # VoyageController, ActiviteController, MeteoController, DeviseController, WikiController
│   │   ├── model/                 # Voyage.java, Activite.java
│   │   ├── repository/            # VoyageRepository, ActiviteRepository
│   │   └── service/               # VoyageService, ActiviteService, MeteoService, DeviseService, WikiService
│   └── src/main/resources/        # application.properties (Port 8082, BDD H2 in-memory)
│
└── frontend/                      # Client SPA Angular 17 (Standalone Components, Port 4200)
    ├── src/app/
    │   ├── components/            # home, navbar, destinations, services, voyage-list, voyage-form, voyage-detail
    │   ├── models/                # voyage.model.ts (Voyage, Activite, MeteoResponse, DeviseResponse, WikiResponse)
    │   ├── services/              # voyage.service.ts, external-api.service.ts
    │   └── app.routes.ts          # Routage SPA
```

### 2.2. Modèles de Données (JPA / BDD H2)

1. **Entité `Voyage`** (`com.wanderbudget.model.Voyage`) :
   - `id` : Long (Clé primaire auto-générée).
   - `titre` : String (Ex: "Escapade à Istanbul").
   - `destination` : String (Ex: "Istanbul, Turquie").
   - `dateDepart` & `dateRetour` : LocalDate.
   - `budgetTotal` : Double (Budget alloué en **TND**).
   - `nombreVoyageurs` : Integer.
   - `statut` : String (`PLANIFIE`, `EN_COURS`, `TERMINE`).
   - `latitude` & `longitude` : Double (Coordonnées GPS utilisées pour interroger la météo et la carte).
   - `description` : String.
   - `activites` : `List<Activite>` (Relation `@OneToMany(cascade = CascadeType.ALL, orphanRemoval = true)`).

2. **Entité `Activite`** (`com.wanderbudget.model.Activite`) :
   - `id` : Long (Clé primaire).
   - `titre` : String (Ex: "Visite Mosquée Bleue", "Dîner Bosphore").
   - `cout` : Double (Coût réel en **TND**).
   - `dateActivite` : LocalDate.
   - `statut` : String (`PREVUE`, `PAYEE`, `ANNULEE`).
   - `voyage` : `@ManyToOne` vers `Voyage`.

### 2.3. Endpoints REST & Services Actuels

#### A. Services Internes Existants
- `GET /api/voyages` : Liste tous les voyages avec calculs de synthèse.
- `GET /api/voyages/{id}` : Récupère les détails d'un voyage et ses activités.
- `POST /api/voyages` : Crée un nouveau voyage.
- `PUT /api/voyages/{id}` : Met à jour un voyage.
- `DELETE /api/voyages/{id}` : Supprime un voyage.
- `GET /api/voyages/{id}/activites` : Liste les dépenses/activités d'un voyage.
- `POST /api/voyages/{id}/activites` : Ajoute une dépense (décrémente automatiquement le budget restant).
- `DELETE /api/voyages/activites/{id}` : Supprime une activité.

#### B. Services Externes Consommés Actuellement
1. **Open-Meteo REST API** (`/api/meteo?lat=..&lon=..&dateDepart=..&dateRetour=..`) :
   - Consommé par `MeteoService` via `RestTemplate`.
   - Renvoie températures min/max, météo du jour et prévisions journalières sans clé API obligatoire.
2. **ExchangeRate-API** (`/api/devise?montant=..`) :
   - Consommé par `DeviseService` via `RestTemplate`.
   - Base = TND (Dinar Tunisien).
   - Calcule en temps réel la contre-valeur en EUR (€), USD ($), GBP (£), MAD (Dirham).
3. **Wikipedia REST API** (`/api/wiki?destination=..`) :
   - Consommé par `WikiService` via `RestTemplate`.
   - Récupère dynamiquement l'extrait encyclopédique officiel et l'image principale de la destination.

### 2.4. Frontend Angular Existant
- **Design & Charte Visuelle** : Palette haut de gamme moderne (Fond blanc immaculé `#FFFFFF`, Bleu Nuit Profond `#0A192F`, Bleu Électrique `#0066FF`, Bleu Ciel `#38BDF8`, accents `#F0F7FF`).
- **Navbar Adaptative** : Transparente sur le Hero (`/`), blanche solide avec texte foncé sur toutes les pages internes (`/destinations`, `/services`, etc.) pour une lisibilité parfaite.
- **Pill Devises Express** : Convertisseur direct en TND intégré dans la barre de navigation.
- **Pages Principales** :
  - `/` (`HomeComponent`) : Hero avec visuel mondial, recherche rapide, suggestions de voyages populaires en Dinars TND, garanties de service.
  - `/destinations` (`DestinationsComponent`) : Catalogue riche de destinations avec photos, météo et budgets prévisionnels.
  - `/services` (`ServicesComponent`) : Vitrine des services SOA disponibles (Météo, Devises, Wikipedia).
  - `/voyages` (`VoyageListComponent`) : Tableau de bord de l'utilisateur avec indicateurs clés (Total voyages, Budget engagé en TND, Solde restant).
  - `/voyages/:id` (`VoyageDetailComponent`) : Fiche complète intégrant résumé Wikipedia, widget météo, convertisseur de devise, jauge de budget restante et planning des dépenses.

---

## 3. Partie 2 : Architecture Cible (4 Externes + 2 Internes)

Pour respecter scrupuleusement la règle d'excellence académique :
> **Exactement 4 Services Externes Consommés**  
> **Exactement 2 Services Métier Internes Développés**

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                            FRONTEND ANGULAR 17                              │
│              (Composants Standalone, RxJS, Signals, UI Travel Blue)          │
└───────────────┬─────────────────────────────────────────────┬───────────────┘
                │ HTTP (JSON)                                 │ HTTP (JSON)
                ▼                                             ▼
┌───────────────────────────────────────┐   ┌─────────────────────────────────┐
│     SERVICE INTERNE DÉVELOPPÉ 1       │   │   SERVICE INTERNE DÉVELOPPÉ 2   │
│        VoyageBudgetService            │   │    SmartTravelPlannerService    │
│  ───────────────────────────────────  │   │  ─────────────────────────────  │
│  - CRUD Voyages & Suivi Budgétaire    │   │  - Service Composite / Facade   │
│  - Gestion des dépenses (Activités)   │   │  - Orchestrateur SOA            │
│  - Calculs solde restant en TND       │   │  - Estimation prévisionnelle    │
│  - Alertes de surconsommation         │   │    selon profil & cours TND     │
└───────────────────────────────────────┘   └────────────────┬────────────────┘
                                                             │
                  ┌──────────────────────────────────────────┴───────────────┐
                  │ Orchestration & Consommation HTTP (Spring RestTemplate)  │
                  ▼                          ▼                  ▼            ▼
        ┌──────────────────┐       ┌──────────────────┐  ┌───────────┐  ┌──────────────┐
        │ SERVICE EXT. 1   │       │ SERVICE EXT. 2   │  │SERVICE 3  │  │SERVICE EXT. 4│
        │   Open-Meteo     │       │ ExchangeRate-API │  │ Wikipedia │  │  Places API  │
        │  (Météo Direct)  │       │ (Taux TND Direct)│  │ (Culture) │  │ (Lieux/Cat.) │
        └──────────────────┘       └──────────────────┘  └───────────┘  └──────────────┘
```

---

### 3.1. Les 4 Services Externes Consommés

| N° | Service Externe | Fournisseur / Endpoint | Rôle & Utilité pour le Voyageur |
|---|---|---|---|
| **1** | **Open-Meteo API** | `https://api.open-meteo.com/v1/forecast` | Prévisions météorologiques, températures min/max, indice pluie pour planifier les sorties. |
| **2** | **ExchangeRate-API** | `https://open.er-api.com/v6/latest/TND` | Taux de change réels du Dinar Tunisien (TND) face à l'Euro, Dollar, Livre Sterling, etc. |
| **3** | **Wikipedia REST API** | `https://fr.wikipedia.org/api/rest_v1/page/summary/` | Fiche de présentation historique, culturelle et photo officielle de la destination. |
| **4** | **Places & Amenities API** | Geoapify Places / OpenStreetMap Overpass | Découverte des commodités locales par catégories : **Santé/Pharmacies, Restaurants & Cafés, Banques/DAB, Culture & Attractions**. |

---

### 3.2. Les 2 Services Internes Développés (Spring Boot)

#### 🔹 1. `VoyageBudgetService` *(Service de Gestion & Suivi Budgétaire)*
- **Type SOA** : Service d'Entité & Logique Métier Transactionnelle.
- **Responsabilités** :
  - Création, mise à jour, suppression et consultation des voyages.
  - Gestion du cycle de vie des dépenses (Activités planifiées et payées).
  - Algorithme de calcul du solde restant : $\text{Solde} = \text{BudgetInitial} - \sum \text{CoutActivités}$.
  - Déclenchement automatique des alertes de surcoût (Code couleur vert / orange / rouge dans l'API).

#### 🔹 2. `SmartTravelPlannerService` *(Service Composite & Orchestrateur)*
- **Type SOA** : **Service Composite / Orchestrateur / Agrégateur de Services**.
- **C'est le point fort de la soutenance** : Il ne stocke rien en base, mais il **orchestre les 4 services externes** pour produire une synthèse décisionnelle à forte valeur ajoutée :
  1. Il prend en entrée : `destination`, `nbJours`, `budgetStyle` (Éco, Standard, Confort) et `categorieLieux`.
  2. Il interroge la **Météo** pour qualifier la faisabilité des activités de plein air.
  3. Il interroge les **Lieux** (Places API) pour sélectionner les meilleures adresses selon la catégorie demandée.
  4. Il interroge les **Taux de Devises** pour calculer et ventiler une **estimation de budget journalier recommandé en TND** :
     - Hébergement par jour en TND.
     - Repas moyen & restauration en TND.
     - Transport local & imprévus en TND.
  5. Il compare cette estimation avec le budget initialement prévu par le voyageur et émet une recommandation : *« Budget suffisant »* ou *« Prévoir +15% de marge pour cette destination »*.

---

## 4. Partie 3 : Contrats d'API & Détails d'Implémentation Cible

### 4.1. Nouveau Service Externe : Places & Lieux par Catégorie

#### Endpoint Spring Boot :
`GET /api/places?destination=Rome&categorie=pharmacy&lat=41.9028&lon=12.4964&radius=2000`

#### Catégories supportées :
- `healthcare.pharmacy` ou `pharmacy` : Pharmacies & Santé (sécurité voyageur).
- `catering.restaurant` ou `restaurant` : Restaurants & Cafés locaux.
- `service.financial` ou `bank` : Distributeurs (DAB) & Bureaux de change.
- `tourism.sights` ou `attraction` : Musées, monuments et sites touristiques.

#### Modèle de Réponse JSON (`PlaceDto`) :
```json
[
  {
    "nom": "Pharmacia Centrale",
    "categorie": "Santé / Pharmacie",
    "adresse": "Via Nazionale 12, Rome",
    "distanceMetres": 320,
    "estOuvert": true,
    "latitude": 41.9015,
    "longitude": 12.4982
  }
]
```

---

### 4.2. Nouveau Service Interne : Smart Travel Planner (Composite)

#### Endpoint Spring Boot :
`POST /api/planner/estimate`  
*(ou `GET /api/planner/estimate?destination=Istanbul&jours=5&style=STANDARD`)*

#### Modèle de Requête JSON :
```json
{
  "destination": "Istanbul",
  "latitude": 41.0082,
  "longitude": 28.9784,
  "nombreJours": 5,
  "nombreVoyageurs": 2,
  "styleVoyage": "STANDARD"
}
```

#### Modèle de Réponse Composite JSON (`TravelPlanEstimationDto`) :
```json
{
  "destination": "Istanbul",
  "dureeJours": 5,
  "deviseLocale": "TRY",
  "tauxTND": 10.42,
  "budgetEstimeTotalTND": 3450.00,
  "budgetJournalierMoyenTND": 690.00,
  "ventilation": {
    "hebergementTND": 1600.00,
    "restaurationTND": 950.00,
    "transportTND": 400.00,
    "loisirsEtVisitesTND": 500.00
  },
  "conditionMeteoResume": "Ensoleillé, 19°C - Conditions idéales pour visiter",
  "lieuxRecommandes": [
    { "nom": "Sultanahmet Restaurant", "type": "Restauration", "distance": "250m" },
    { "nom": "Eczane Sultan", "type": "Pharmacie", "distance": "400m" }
  ],
  "avisFinancier": "Ce budget est parfaitement dimensionné pour un séjour Standard à Istanbul."
}
```

---

## 5. Partie 4 : Argumentaire pour la Soutenance & le Jury SOA

Pour valoriser ton travail devant les enseignants et le jury :

### Question 1 : « Pourquoi ce projet relève-t-il bien d'une Architecture Orientée Services (SOA) ? »
> **Réponse type** :  
> *« Notre application ne fonctionne pas comme un monolithe isolé. Elle est découpée en services autonomes et interconnectés. Elle consomme 4 services Web hétérogènes tiers (Météo, Devises, Wikipedia, Données Géographiques Places) via le protocole REST/JSON, et expose 2 services métier propres, dont un service composite orchestrateur (`SmartTravelPlannerService`) qui agrège plusieurs flux pour générer une estimation décisionnelle. »*

### Question 2 : « Quel est le rôle d'un service composite / orchestrateur ? »
> **Réponse type** :  
> *« Un simple CRUD n'apporte que du stockage. Le service composite `SmartTravelPlannerService` incarne la valeur ajoutée SOA : il coordonne les appels vers le service de devises, les données géographiques et les prévisions météo pour produire une planification financière complète exprimée en Dinars Tunisiens (TND). »*

### Question 3 : « Comment gérez-vous la panne ou la lenteur d'un service externe (Tolérance aux pannes) ? »
> **Réponse type** :  
> *« Côté Spring Boot, nous utilisons le pattern Proxy/Passerelle avec `RestTemplate` et une gestion des exceptions. Si l'un des fournisseurs externes (par exemple Wikipedia ou Open-Meteo) subit une indisponibilité temporaire, notre backend ne plante pas : il renvoie un jeu de données de secours pré-calculé (fallback gracieux) assurant une disponibilité 100% de l'interface utilisateur. »*

### Question 4 : « Pourquoi avoir choisi le Dinar Tunisien (TND) comme pivot monétaire ? »
> **Réponse type** :  
> *« Les voyageurs tunisiens font face à l'allocation touristique et aux variations du taux de change. Notre service de devises résout concrètement ce besoin en convertissant instantanément les prix locaux en TND pour un contrôle financier strict et sans surprise. »*

---

*Document généré pour le projet WanderBudget — Conforme aux exigences SOA.*
