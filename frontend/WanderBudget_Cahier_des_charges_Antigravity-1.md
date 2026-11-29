# WANDERBUDGET --- CAHIER DES CHARGES COMPLET DE REFONTE UI/UX

## Instructions d'exécution pour Antigravity

**Projet :** WanderBudget\
**Type de travail :** Refonte complète du frontend, identité visuelle et
expérience utilisateur\
**Direction artistique :** Premium Travel / TravelTech\
**Langue du document :** Français\
**Règle prioritaire :** préserver intégralement le backend et les
fonctionnalités existantes.

------------------------------------------------------------------------

# 1. OBJECTIF GÉNÉRAL

Tu interviens sur un projet existant nommé **WanderBudget**. Le backend
a déjà été développé et le frontend existe déjà. Le travail demandé est
une refonte professionnelle et cohérente de l'interface utilisateur et
de l'expérience utilisateur (UI/UX).

Le résultat doit donner l'impression d'un véritable produit TravelTech
commercial, moderne, premium, fiable et prêt à être présenté à de vrais
utilisateurs --- pas d'un template générique ni d'un simple projet
universitaire.

WanderBudget aide les utilisateurs à découvrir des destinations,
planifier leurs voyages et gérer leur budget. La promesse centrale est :

**« Explorez le monde avec élégance. Gardez le contrôle de votre budget.
»**

La refonte doit rendre le produit : - Visuellement mémorable et
immédiatement identifiable. - Élégant, immersif et professionnel. -
Simple à comprendre et agréable à utiliser. - Cohérent sur toutes les
pages. - Responsive sur mobile, tablette et desktop. - Accessible,
performant et fiable. - Fonctionnel avec les données et services déjà
connectés.

Il ne s'agit pas de remplacer les fonctionnalités par des maquettes
statiques. Les interfaces finales doivent continuer à utiliser les
vraies données et les vraies actions du projet.

# 2. RÈGLES ABSOLUES --- À RESPECTER AVANT TOUTE MODIFICATION

## 2.1 Préserver le backend

Le backend existant doit être considéré comme stable et hors du
périmètre de la refonte, sauf nécessité technique démontrée et
validation explicite.

Ne pas : - Réécrire le backend. - Modifier les modèles, schémas ou
migrations de base de données. - Modifier les contrats des API, leurs
méthodes HTTP ou leurs formats de réponse. - Modifier les règles
métier. - Changer le système d'authentification ou les mécanismes de
sécurité. - Supprimer ou renommer des endpoints. - Remplacer les vraies
données par des données fictives. - Déconnecter une fonctionnalité
existante pour obtenir une interface plus jolie.

Si une adaptation frontend est nécessaire, adapter le frontend au
contrat backend existant. Si tu détectes un problème backend,
documente-le et demande validation avant de le modifier.

## 2.2 Commencer par auditer, ne pas coder immédiatement

Avant toute modification : 1. Examiner l'ensemble du projet et sa
structure. 2. Identifier le framework frontend, sa version, le système
de routage, les bibliothèques UI et les outils CSS. 3. Identifier toutes
les pages, routes, composants, layouts et modales. 4. Identifier les
appels API, les services frontend, les hooks, les stores et la gestion
d'état. 5. Identifier les formulaires, validations, tableaux,
graphiques, cartes et fonctionnalités déjà opérationnels. 6. Identifier
les composants réutilisables et les éventuelles incohérences. 7.
Vérifier le fonctionnement actuel des pages principales lorsque cela est
possible. 8. Établir une liste des fonctionnalités à préserver.

Produire un court audit avant d'entreprendre la refonte : - Structure
actuelle. - Pages existantes. - Fonctionnalités existantes. - Composants
réutilisables. - Problèmes UI/UX identifiés. - Risques de régression. -
Plan d'intervention.

Ne pas inventer des pages ou fonctionnalités qui n'existent pas. Les
propositions de fonctionnalités supplémentaires doivent être identifiées
comme facultatives et ne doivent pas être implémentées sans vérifier
leur faisabilité et leur utilité.

## 2.3 Préserver le fonctionnement

Avant de terminer : - Vérifier que toutes les routes fonctionnent. -
Vérifier les formulaires et leurs validations. - Vérifier les connexions
API. - Vérifier les états de chargement, succès, erreur et absence de
données. - Vérifier les accès authentifiés et non authentifiés. -
Vérifier que les actions des boutons sont réelles. - Vérifier qu'aucune
fonctionnalité existante n'a disparu. - Corriger les erreurs de console,
de compilation et de navigation causées par la refonte.

Ne jamais déclarer une fonctionnalité opérationnelle si elle n'a pas été
vérifiée.

# 3. DIRECTION ARTISTIQUE OFFICIELLE

## 3.1 Positionnement visuel

Adopter une direction **Premium Travel**, inspirée des marques de voyage
haut de gamme et des produits SaaS modernes.

Mots-clés : - Élégant. - Éditorial. - Immersif. - Chaleureux. -
Raffiné. - Moderne. - Lisible. - Confiant.

Le site doit évoquer l'évasion et la découverte tout en inspirant
confiance dans la gestion financière.

Éviter : - Le design générique de dashboard. - Les interfaces trop
froides ou trop techniques. - Les dégradés multicolores. - Les couleurs
saturées utilisées partout. - Les ombres épaisses. - Les bordures
excessives. - Les cartes répétées sans hiérarchie. - Les effets
décoratifs sans utilité. - Les emojis utilisés comme icônes
d'interface. - Les animations excessives. - Les grands espaces vides non
intentionnels.

## 3.2 Palette de couleurs à utiliser

Palette principale :

  Nom          Code      Utilisation
  ------------ --------- ----------------------------------------------------
  Deep Navy    #172B3A   Titres, navigation, footer, textes forts
  Terracotta   #E4775C   CTA principaux, accents, actions importantes
  Warm Cream   #F8F5EF   Fonds de sections et arrière-plans doux
  Sand         #D9C7AA   Détails, bordures décoratives, accents secondaires
  White        #FFFFFF   Cartes, formulaires, surfaces
  Muted Text   #77818A   Textes secondaires
  Border       #E8E2D8   Séparateurs et bordures discrètes

Couleurs fonctionnelles supplémentaires, à utiliser uniquement lorsque
nécessaire : - Succès : vert foncé lisible. - Avertissement : ambre
lisible. - Erreur : rouge accessible. - Information : bleu lisible.

Règles : - Terracotta est la couleur d'action principale, pas la couleur
de tous les éléments. - Deep Navy structure l'interface. - Cream apporte
de la chaleur. - Les textes doivent toujours avoir un contraste
suffisant. - Ne pas remplacer les couleurs fonctionnelles par la palette
de marque si cela nuit à la compréhension. - Centraliser les couleurs
dans les variables/tokens du projet.

## 3.3 Typographie

Direction recommandée : - Titres éditoriaux : **DM Serif Display**. -
Interface, formulaires, navigation, paragraphes et données : **Plus
Jakarta Sans**.

Si ces polices ne sont pas disponibles ou ne peuvent pas être chargées
proprement, choisir des alternatives proches déjà compatibles avec le
projet. Prévoir des fallbacks.

Hiérarchie indicative desktop : - Hero principal : 52--64 px selon la
composition. - Titres de page : 36--44 px. - Titres de section : 28--34
px. - Titres de cartes : 18--22 px. - Corps : 15--17 px. - Métadonnées :
12--14 px.

Sur mobile, réduire les tailles de façon harmonieuse. Ne jamais rendre
les textes secondaires illisibles.

Ne pas utiliser DM Serif Display pour les données denses, les champs de
formulaire ou les tableaux. Garder une lecture rapide pour les
informations fonctionnelles.

## 3.4 Logo et identité

Examiner le logo actuel et ses fichiers avant de le remplacer.

Si un logo existe : - Conserver le nom exact **WanderBudget**. -
Améliorer son intégration, ses proportions et sa lisibilité. - Ne pas
inventer une autre marque ou un autre nom. - Ne pas afficher une
signature secondaire telle que « SOA TRAVEL » sans raison métier
confirmée.

Direction proposée pour le symbole : - Icône minimaliste associant
subtilement boussole et repère géographique. - Forme simple,
reconnaissable en petite taille. - Version horizontale : symbole +
WanderBudget. - Version compacte : symbole seul. - Favicon simplifié.

Ne pas utiliser une icône générique choisie au hasard comme logo
définitif. Si aucun vrai fichier de logo n'est disponible, créer un
symbole vectoriel simple et cohérent avec l'identité, sans prétendre
qu'il s'agit d'un logo final validé.

# 4. DESIGN SYSTEM GLOBAL

Créer ou améliorer un système de design réutilisable. Ne pas définir des
styles différents pour chaque page.

## 4.1 Espacement et dimensions

Utiliser une échelle cohérente basée sur des multiples de 4 ou 8 px.

Références : - Espacement entre éléments proches : 8 px. - Espacement
entre champs : 16 px. - Padding de carte : 20--24 px. - Espacement entre
sections : 64--96 px sur desktop. - Conteneur desktop : largeur maximale
approximative de 1200--1280 px. - Marges latérales adaptatives sur
mobile.

## 4.2 Rayons, bordures et ombres

-   Boutons : rayon 10--12 px.
-   Champs : rayon 10--12 px.
-   Cartes : rayon 14--18 px.
-   Modales : rayon 18--22 px.
-   Bordures : fines et discrètes.
-   Ombres : douces, peu opaques, utilisées avec parcimonie.

Ne pas entourer chaque élément d'une carte. Utiliser aussi des sections
ouvertes et des séparateurs pour créer une hiérarchie.

## 4.3 Boutons

Créer des variantes cohérentes : - Primary : fond Terracotta, texte
blanc. - Secondary : fond blanc ou transparent, bordure discrète, texte
Deep Navy. - Tertiary/Ghost : sans fond, texte Deep Navy. - Destructive
: style d'erreur accessible.

Chaque bouton doit avoir des états : - Default. - Hover. - Focus
visible. - Active. - Disabled. - Loading.

Les boutons doivent avoir des libellés explicites. Ne pas laisser des
boutons décoratifs sans action.

## 4.4 Champs et formulaires

Tous les champs doivent partager : - Hauteur cohérente, environ 48--54
px. - Label visible. - Placeholder utile mais jamais utilisé comme seul
label. - Focus visible. - Erreur affichée près du champ. - Indication
des champs obligatoires. - État désactivé/loading si nécessaire.

Préserver les validations et les formats de données existants.

## 4.5 Icônes

Utiliser une seule famille d'icônes cohérente, de préférence Lucide si
elle est compatible avec le projet.

-   Même épaisseur de trait.
-   Tailles cohérentes.
-   Couleurs cohérentes.
-   Icônes accessibles avec un nom ou un libellé quand nécessaire.

Ne pas mélanger emojis, icônes pleines et icônes linéaires de styles
différents.

## 4.6 Images

Les images de destination sont un élément central de la marque.

Utiliser : - De vraies photographies de voyage de haute qualité. - Des
images lumineuses, immersives et éditoriales. - Des compositions
homogènes. - Des ratios cohérents. - Des images adaptées au contenu réel
de chaque destination.

Éviter : - Les drapeaux utilisés à la place de photos de destination. -
Les illustrations incohérentes. - Les images pixelisées. - Les images
étirées. - Les images répétées sur plusieurs destinations différentes. -
Les images sans rapport avec le lieu affiché.

Respecter les droits et licences des images. Ne pas hotlinker des images
depuis des sources non fiables. Prévoir des alternatives locales ou des
placeholders élégants si une image échoue.

# 5. REFONTE DES PAGES PUBLIQUES

Avant de modifier chaque page, retrouver sa route réelle et son
implémentation actuelle. Adapter les consignes à la structure existante.

## 5.1 Header / Navigation

Créer une navigation premium, sobre et cohérente.

Desktop : - Logo à gauche. - Liens de navigation au centre ou à
proximité du logo. - Actions utilisateur à droite. - CTA « Nouveau
voyage » ou équivalent clairement visible si cette action existe. -
Accès à la connexion/profil selon l'état d'authentification.

Les liens doivent refléter les routes réellement disponibles. Ne pas
ajouter de liens morts.

Header : - Hauteur maîtrisée. - Alignement vertical parfait. - Fond
blanc ou crème selon le contexte. - Bordure ou ombre très discrète. -
État actif clair pour la page courante. - Éventuellement sticky si cela
améliore réellement la navigation.

Mobile : - Menu compact et accessible. - Bouton de menu facile à
toucher. - Navigation clavier et lecteur d'écran. - Menu qui se ferme
après sélection. - Aucun débordement horizontal.

## 5.2 Page d'accueil --- priorité visuelle maximale

La page d'accueil doit immédiatement expliquer le produit et donner
envie de l'utiliser.

Ordre recommandé :

### A. Hero section

Créer une grande section immersive avec : - Photographie panoramique de
destination. - Overlay ou dégradé sombre subtil uniquement si nécessaire
à la lisibilité. - Petit texte de positionnement. - Titre fort et
mémorable. - Description courte. - CTA principal : « Planifier mon
voyage » ou libellé équivalent. - CTA secondaire : « Explorer les
destinations » si la route existe.

Exemple de texte : **« Le monde est à vous. Votre budget reste sous
contrôle. »**

Description : « Découvrez de nouvelles destinations, planifiez vos
voyages et suivez vos dépenses au même endroit. »

Ne pas encombrer le Hero avec trop de champs ou d'informations. Si une
recherche existe déjà, l'intégrer élégamment sous le texte ou dans une
barre distincte.

Le Hero doit être beau sur desktop mais aussi bien composé sur mobile.
Sur mobile, le texte ne doit pas se retrouver sur une zone de photo trop
chargée.

### B. Destinations populaires

Créer une section photographique avec : - Titre éditorial. - Courte
description. - Cartes homogènes. - Nom de destination et pays. - Budget
indicatif uniquement si les données réelles ou une estimation clairement
identifiée existent. - Bouton ou lien vers la fiche réelle.

Les cartes doivent avoir une image dominante, un overlay discret si
nécessaire, une typographie lisible et un hover subtil.

Ne pas inventer des prix, notes, durées, météo ou avis.

### C. Pourquoi WanderBudget ?

Présenter les bénéfices réels du produit, pas seulement des technologies
: - Planification des voyages. - Gestion du budget. - Informations
utiles sur les destinations. - Outils de conversion ou météo si ces
services sont réellement opérationnels.

Utiliser 3 ou 4 bénéfices maximum, avec icônes cohérentes et
descriptions courtes.

### D. Services intelligents

Présenter les outils disponibles : - Météo. - Conversion de devises. -
Guide culturel/patrimoine. - Suivi du budget.

Ne montrer que les services réellement implémentés. Chaque carte doit
expliquer l'avantage concret et conduire vers la fonctionnalité
correspondante.

Pour les taux de change : - Afficher une date/heure de mise à jour si
fournie. - Distinguer taux indicatif et taux réellement appliqué par un
établissement financier. - Gérer les erreurs ou indisponibilités API.

### E. Comment ça marche ?

Présenter trois étapes simples : 1. Choisir une destination. 2.
Organiser le voyage et le budget. 3. Suivre les dépenses et profiter du
voyage.

### F. CTA final

Créer une section d'appel à l'action claire et visuellement forte, sans
répétition excessive du Hero.

### G. Footer

Inclure uniquement les liens et informations réellement disponibles : -
Logo et description. - Navigation. - Destinations/services. - À
propos/contact si existants. - Confidentialité et conditions si elles
existent. - Réseaux sociaux seulement si les comptes sont réels. -
Copyright.

Ne pas créer de fausses coordonnées ni de liens fictifs.

## 5.3 Page Destinations

Améliorer la découverte et la navigation.

Éléments possibles selon les fonctionnalités existantes : - Titre et
introduction. - Recherche par ville/pays. - Filtres réellement
supportés. - Grille de destinations. - Cartes photo homogènes. - États
de chargement et absence de résultats. - Pagination ou chargement
progressif si nécessaire.

Chaque carte doit montrer les informations réellement disponibles. Un
filtre doit fonctionner, pas seulement être décoratif.

## 5.4 Page de détail d'une destination

Si cette page existe : - Grande photo de couverture. - Nom de
destination et pays. - Description. - Informations pratiques réellement
disponibles. - Meilleure période si source de données existante. -
Monnaie locale si disponible. - Météo si intégrée. - Points d'intérêt si
disponibles. - CTA pour planifier un voyage vers cette destination.

Ne pas inventer de données touristiques présentées comme vérifiées.

## 5.5 Page Services

Créer une présentation cohérente des outils : - Météo. - Devises. -
Guide culturel. - Gestion budgétaire.

Chaque outil doit avoir un titre, une explication courte, une interface
claire et des états de chargement/erreur. Ne pas dupliquer inutilement
les fonctionnalités dans plusieurs pages.

# 6. REFONTE DE L'ESPACE UTILISATEUR

L'espace privé doit être visuellement cohérent avec la marque mais plus
fonctionnel que le site public.

Il doit privilégier : - Lisibilité. - Hiérarchie des informations. -
Navigation rapide. - Densité maîtrisée. - Actions explicites. - Données
fiables.

## 6.1 Layout connecté

Créer un layout cohérent pour les pages privées : - Navigation latérale
sur desktop si adaptée à l'existant. - Navigation mobile simplifiée. -
Zone de contenu bien dimensionnée. - Header avec titre de page, profil
et actions. - État actif clair. - Pas de sidebar inutilement large.

Ne pas afficher les mêmes éléments de navigation publique et privée si
cela crée de la confusion.

## 6.2 Dashboard

Présenter les données réellement disponibles : - Message de bienvenue. -
Action « Créer un voyage ». - Voyages à venir ou récents. - Résumé du
budget si les données existent. - Dépenses récentes si elles existent. -
Accès rapide aux voyages.

Les cartes statistiques doivent avoir : - Un intitulé clair. - Une
valeur. - Une unité/devise. - Une période ou un contexte si
nécessaire. - Une explication si la valeur pourrait être ambiguë.

Ne pas afficher de chiffres de démonstration en production. Ne pas
afficher de graphique vide ou trompeur.

Si l'utilisateur n'a aucun voyage : - Présenter un état vide élégant. -
Expliquer la prochaine action. - Proposer un bouton pour créer le
premier voyage.

## 6.3 Page Mes voyages

Créer une présentation claire des voyages : - Voyages à venir. - Voyages
passés si cette distinction existe dans les données. - Cartes
homogènes. - Destination. - Dates. - Nombre de voyageurs si
disponible. - Budget si disponible. - Accès aux détails.

Prévoir les états : - Chargement. - Aucun voyage. - Erreur. - Liste
remplie.

## 6.4 Création d'un voyage

Améliorer le formulaire existant sans modifier sa logique métier.

Si les champs actuels le permettent, organiser la création en étapes
: 1. Destination. 2. Dates et voyageurs. 3. Budget et devise. 4.
Récapitulatif.

Exigences : - Indicateur de progression. - Labels explicites. -
Validation à chaque étape. - Conservation des valeurs lorsqu'on revient
en arrière. - Messages d'erreur compréhensibles. - Boutons
précédent/suivant cohérents. - Prévention des doubles soumissions. -
Résumé avant confirmation.

Ne pas imposer un wizard si le formulaire actuel ou le parcours métier
ne s'y prête pas. Conserver toutes les données actuellement requises par
le backend.

## 6.5 Détail d'un voyage

C'est une page centrale de la proposition de valeur.

Organiser les informations avec des onglets ou sections : - Vue
d'ensemble. - Planning / itinéraire. - Budget / dépenses. - Carte. -
Guide / informations pratiques si disponible.

### Vue d'ensemble

-   Destination.
-   Dates.
-   Voyageurs.
-   Budget prévu.
-   Dépenses réelles.
-   Solde restant.
-   Progression du budget.

### Planning

-   Organisation par jour.
-   Horaires et activités si disponibles.
-   Lieux et détails.
-   Ajout/modification/suppression selon les actions existantes.

### Budget

-   Budget prévu.
-   Dépenses réelles.
-   Montant restant.
-   Répartition par catégories si les données existent.
-   Historique des dépenses.
-   Formulaire d'ajout de dépense.

### Carte

-   Afficher les lieux réellement associés au voyage.
-   Fournir un état vide si aucun lieu n'est disponible.
-   Ne pas inventer de marqueurs ou d'itinéraires.

### Cohérence monétaire

Ne jamais additionner directement des montants exprimés dans différentes
devises. Utiliser la logique de conversion existante, afficher
clairement la devise de référence et indiquer lorsqu'une conversion est
estimative.

## 6.6 Profil et paramètres

Organiser les paramètres par catégories : - Informations personnelles. -
Préférences. - Devise préférée si prise en charge. - Langue si prise en
charge. - Sécurité. - Gestion du compte.

Ne pas ajouter de paramètres qui ne sont pas réellement pris en charge.

# 7. RESPONSIVE DESIGN

La refonte doit être conçue pour mobile, tablette et desktop, pas
simplement réduite après coup.

Tester au minimum : - Mobile étroit : 360 px. - Mobile courant : 390
px. - Tablette : 768 px. - Laptop : 1280 px. - Desktop large : 1440 px.

Règles : - Aucun scroll horizontal non intentionnel. - Navigation
adaptée au tactile. - Formulaires en une colonne sur mobile. - Cartes en
une ou deux colonnes selon la largeur. - Tables transformées en
affichage lisible sur mobile si nécessaire. - Modales adaptées à la
hauteur et à la largeur de l'écran. - Boutons suffisamment grands pour
le tactile. - Images recadrées sans déformer les sujets. - Textes et
titres sans débordement. - Espacements réduits de façon cohérente sur
petit écran.

Ne pas cacher une fonctionnalité essentielle uniquement parce que
l'écran est petit.

# 8. ANIMATIONS ET MICRO-INTERACTIONS

Utiliser des animations discrètes, rapides et utiles.

Recommandations : - Hover léger sur les cartes. - Zoom d'image très
subtil. - Transitions de boutons. - Apparition douce des modales. -
Transitions d'onglets. - Mise à jour visuelle des montants après ajout
de dépense. - Skeleton loaders pour les chargements.

Durées indicatives : - Hover : 150--220 ms. - Transitions générales :
200--300 ms. - Modales : 180--250 ms.

Ne pas retarder l'accès au contenu pour une animation. Éviter les
animations répétitives au scroll. Respecter `prefers-reduced-motion`.

# 9. ÉTATS UX OBLIGATOIRES

Chaque page et composant connecté à des données doit gérer : -
Loading. - Success. - Error. - Empty state. - Disabled state. - Offline
ou indisponibilité réseau lorsque pertinent.

Prévoir : - Skeletons discrets. - Messages d'erreur compréhensibles. -
Actions de réessai lorsque cela a du sens. - Confirmation des actions
destructives. - Feedback après sauvegarde. - Prévention des doubles
clics/soumissions. - Messages de validation près des champs.

Ne pas laisser de zones blanches pendant les chargements. Ne pas
afficher de fausses données pendant une erreur API.

# 10. ACCESSIBILITÉ ET QUALITÉ

Respecter les bonnes pratiques d'accessibilité : - Contrastes
suffisants. - Navigation clavier. - Focus visible. - Labels
explicites. - Textes alternatifs pertinents pour les images. - Boutons
avec noms accessibles. - Structure de titres logique. - Erreurs
associées aux champs. - Pas d'information transmise uniquement par la
couleur. - Respect de la préférence de réduction des animations.

Viser une expérience proche des bonnes pratiques WCAG 2.2 AA lorsque
cela est raisonnablement applicable.

# 11. PERFORMANCE ET QUALITÉ TECHNIQUE

-   Réutiliser les bibliothèques déjà présentes avant d'en ajouter.
-   Éviter les dépendances inutiles.
-   Optimiser les images.
-   Utiliser lazy loading lorsque pertinent.
-   Éviter les re-renders inutiles.
-   Ne pas charger toutes les images lourdes dès le premier écran.
-   Éviter les composants gigantesques.
-   Garder une séparation raisonnable entre présentation, logique et
    appels API.
-   Ne pas dupliquer les fonctions de formatage des devises/dates.
-   Ne pas exposer de clés API ou secrets dans le frontend.
-   Ne pas contourner les contrôles de sécurité existants.

Ne pas changer de framework, de système de routage ou d'architecture
sans nécessité démontrée et validation.

# 12. MÉTHODE D'EXÉCUTION DEMANDÉE À ANTIGRAVITY

Travailler par étapes. Ne pas essayer de refaire tout le site dans une
seule modification massive.

## Étape 1 --- Audit

-   Inspecter le projet.
-   Cartographier les pages et composants.
-   Identifier les fonctions métier et appels API à préserver.
-   Produire une liste de changements.
-   Identifier les risques.

## Étape 2 --- Fondation visuelle

-   Définir les tokens de couleurs, typographies, espacements, rayons,
    ombres.
-   Créer les composants communs.
-   Harmoniser boutons, champs, cartes, badges, modales et états.
-   Vérifier le rendu de base.

## Étape 3 --- Pages publiques

-   Refaire le header et footer.
-   Refaire la page d'accueil.
-   Refaire destinations et services.
-   Vérifier navigation et données réelles.

## Étape 4 --- Espace connecté

-   Refaire le layout privé.
-   Refaire dashboard et mes voyages.
-   Refaire création de voyage.
-   Refaire détail de voyage et profil.
-   Vérifier chaque action.

## Étape 5 --- Responsive et finition

-   Tester toutes les pages sur les largeurs définies.
-   Corriger débordements et problèmes de hiérarchie.
-   Ajouter les micro-interactions.
-   Vérifier accessibilité et performance.

## Étape 6 --- Tests et rapport

-   Exécuter le build et les tests disponibles.
-   Corriger les erreurs introduites.
-   Vérifier les routes et appels API.
-   Comparer les fonctionnalités avant/après.
-   Fournir un rapport des fichiers modifiés, fonctionnalités vérifiées
    et problèmes restants.

Après chaque phase, résumer les changements et les vérifications avant
de passer à la suivante. Ne pas s'arrêter à une simple proposition ou à
une maquette : réaliser les modifications dans le code du projet.

# 13. CRITÈRES D'ACCEPTATION FINAUX

La refonte est considérée comme terminée uniquement si :

## Identité

-   Le nom WanderBudget est cohérent partout.
-   La palette officielle est appliquée.
-   La typographie est cohérente.
-   Les logos et icônes sont homogènes.
-   Le site possède une personnalité premium identifiable.

## Interface

-   Toutes les pages ont une hiérarchie visuelle claire.
-   Les composants partagés sont cohérents.
-   Les images sont de qualité et pertinentes.
-   Les espacements et alignements sont maîtrisés.
-   Les textes sont lisibles.
-   Les états vides, chargements et erreurs sont soignés.

## Fonctionnalités

-   Les fonctionnalités existantes sont préservées.
-   Les boutons et liens fonctionnent.
-   Les formulaires conservent leurs validations.
-   Les appels API continuent de fonctionner.
-   Aucune donnée fictive n'est introduite comme donnée réelle.
-   Les devises et montants sont présentés sans ambiguïté.

## Responsive

-   Pas de débordement horizontal.
-   Navigation mobile fonctionnelle.
-   Formulaires utilisables.
-   Cartes et tableaux lisibles.
-   Dashboard utilisable sur mobile.

## Technique

-   Build réussi.
-   Pas d'erreurs de console introduites.
-   Pas de routes cassées.
-   Pas de secrets exposés.
-   Tests disponibles exécutés.
-   Régressions identifiées et corrigées.

# 14. RAPPORT FINAL ATTENDU

À la fin, fournir un rapport concis mais précis comprenant :

1.  Pages refaites.
2.  Composants créés ou réutilisés.
3.  Système de design mis en place.
4.  Fonctionnalités préservées et vérifiées.
5.  Comportement responsive testé.
6.  Résultats du build et des tests.
7.  Problèmes non résolus.
8.  Éventuelles améliorations supplémentaires recommandées.

Ne pas affirmer que tout fonctionne sans l'avoir testé.

------------------------------------------------------------------------

# INSTRUCTION FINALE À ANTIGRAVITY

Agis comme un Senior UI/UX Designer et Senior Frontend Engineer
spécialisé dans les produits SaaS et TravelTech premium.

Tu dois transformer le frontend existant de WanderBudget en une
expérience de voyage haut de gamme, élégante, immersive, cohérente et
entièrement responsive.

**Priorité absolue : préserver le backend, les API, l'authentification,
les données et toutes les fonctionnalités existantes.**

Commence par auditer le projet. Ensuite, implémente la refonte
progressivement, page par page, en respectant le design system et les
critères d'acceptation de ce document.

Ne te contente pas de donner des conseils, de générer une maquette ou de
remplacer le contenu par des données fictives. Travaille directement
dans le code existant, vérifie les résultats et signale honnêtement
toute limitation.

Le résultat attendu est un produit cohérent, professionnel, distinctif
et prêt à être utilisé.
