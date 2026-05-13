# SMAC PILOTE

## 📋 Vue d'ensemble

**SMAC PILOTE** est une application de gestion de projets complète développée avec une architecture full-stack moderne. Elle permet le suivi et la gestion de projets, tâches, équipes et parties prenantes avec une interface utilisateur intuitive.

### 🏗️ Architecture

- **Backend** : Spring Boot 4.0.3 avec Kotlin 2.2.21
- **Frontend** : Angular 21.2.0 avec TailwindCSS 4.2.1
- **Base de données** : PostgreSQL (production) / H2 (développement)
- **Authentification** : JWT (JSON Web Token)

---

## 🔧 Backend (`smac-pilote-back`)

### Technologies principales

- **Framework** : Spring Boot 4.0.3
- **Langage** : Kotlin 2.2.21
- **JDK** : OpenJDK 21
- **Build Tool** : Gradle avec Kotlin DSL
- **Base de données** : PostgreSQL / H2
- **Sécurité** : Spring Security + JWT
- **ORM** : Spring Data JPA / Hibernate

### 🎯 Fonctionnalités Backend

#### 1. **Authentification et Autorisation**
- 🔐 Inscription et connexion des utilisateurs
- 🎫 Génération et validation de tokens JWT
- 🍪 Gestion des cookies HttpOnly sécurisés
- 🔒 Authentification basée sur les rôles (RBAC)
- 🚪 Système de déconnexion
- 📝 Enregistrement en masse d'utilisateurs

**Endpoints** (`/api/v1/auth/`) :
- `POST /register` - Inscription d'un utilisateur
- `POST /register/mass` - Inscription en masse
- `POST /authenticate` - Connexion
- `POST /logout` - Déconnexion
- `GET /check-token-validity/{token}` - Vérification de validité du token

#### 2. **Gestion des Utilisateurs**
- 👤 CRUD complet des profils utilisateur
- 🔑 Mise à jour du mot de passe
- 🔒 Verrouillage de compte
- 📊 Pagination des utilisateurs
- 🔍 Recherche par ID, matricule
- 👨‍💼 Récupération du profil courant

**Endpoints** (`/api/v1/user/`) :
- `GET /get/all` - Liste paginée des utilisateurs
- `GET /get/id/{id}` - Utilisateur par ID
- `GET /get/me` - Profil de l'utilisateur connecté
- `GET /get/matricule/{matricule}` - Utilisateur par matricule
- `PUT /update` - Mise à jour du profil
- `PUT /update/password` - Changement de mot de passe
- `PUT /lock/{id}` - Verrouillage de compte
- `DELETE /delete/{id}` - Suppression d'utilisateur

#### 3. **Gestion des Projets**
- 📁 CRUD complet des projets
- 🏢 Organisation par équipes et clients
- 📈 Suivi de progression (0-100%)
- 🎯 Gestion des statuts (Planifié, En cours, Terminé, etc.)
- 🔢 Code OTP unique par projet
- 📊 Recherche multicritères avec pagination
- 📦 Création en masse de projets

**Endpoints** (`/api/v1/projects/`) :
- `POST /create` - Création d'un projet
- `POST /create/mass` - Création en masse
- `PUT /update/{projectId}` - Mise à jour
- `DELETE /delete/{projectId}` - Suppression
- `GET /get/all` - Liste paginée
- `GET /get/id/{projectId}` - Projet par ID
- `GET /get/code-otp/{codeOTP}` - Projet par code OTP
- `GET /get/name/{name}` - Projet par nom
- `GET /get/team/{team}` - Projets par équipe
- `GET /get/client/{client}` - Projets par client
- `GET /get/status/{status}` - Projets par statut
- `GET /get/progress/{progress}` - Projets par progression
- `GET /get/progress-range` - Projets par intervalle de progression

#### 4. **Gestion des Tâches**
- ✅ Tâches avec références d'anomalies
- 👥 Association de parties prenantes (stakeholder)
- 📅 Dates de début et d'échéance
- 🔗 Relations hiérarchiques (tâches parent/enfant)
- 🔗 Dépendances entre tâches
- 📊 Suivi du statut

**Modèle de données** :
- Site, référence d'anomalie, action corrective
- Responsable assigné
- Dates de début et d'échéance
- Statut de processus
- Relations : tâches précédentes, enfants, parties prenantes

#### 5. **Méta-données**
- 📋 Gestion des données de référence
- 🎨 Photos de profil
- 🔧 Configuration système

**Endpoints** (`/api/v1/meta-data/`) :
- Gestion des énumérations (statuts, rôles, permissions)
- Gestion des ressources statiques

### 🔒 Sécurité

- **JWT** : Tokens avec expiration de 24h (configurable)
- **Refresh Tokens** : Durée de vie de 1 semaine
- **Cookies sécurisés** : HttpOnly, Secure, SameSite=Strict
- **CORS** : Configuration pour localhost:4200, 8100, 3000
- **Autorisation par rôles** : USER, ADMIN avec permissions granulaires
- **Encryption** : Mots de passe hashés avec BCrypt

### 📊 Base de données

**Configuration PostgreSQL** :
- URL : `jdbc:postgresql://localhost:5432/smac_pilote_database`
- Mode Hibernate : `update` (DDL auto)
- SQL formaté et visible en logs

**Entités principales** :
- `User` : Utilisateurs avec authentification
- `Project` : Projets avec équipes et progression
- `Task` : Tâches avec dépendances
- `Stakeholders` : Parties prenantes
- `Person` : Informations personnelles
- `UserPhoto` : Photos de profil

### ⚙️ Configuration

**Fichier** : `application.yaml`
- Port serveur : 8080 (configurable via `PORT`)
- Profil actif : instance1 (configurable via `PROFILE`)
- Upload : Limite de 10MB par fichier
- JWT Secret : Clé de 256 bits
- Logging : Niveau TRACE pour Spring Security

### 🚀 Démarrage Backend

```bash
cd smac-pilote-back
./gradlew bootRun
```

---

## 🎨 Frontend (`smac-pilote-front`)

### Technologies principales

- **Framework** : Angular 21.2.0
- **UI/CSS** : TailwindCSS 4.2.1, Angular CDK 20.2.14
- **Graphiques** : dhtmlx-gantt 9.1.2
- **PDF** : ngx-extended-pdf-viewer 25.6.4
- **Notifications** : ngx-toastr 20.0.5
- **Loading** : ngx-spinner 21.0.0
- **SSR** : Angular SSR (Server-Side Rendering)

### 🎯 Fonctionnalités Frontend

#### 1. **Module d'Authentification** (`/authentication`)
- 🔐 Page de connexion (Sign In)
- 📝 Formulaires réactifs avec validation
- 🍪 Gestion automatique des cookies JWT
- 🔄 Redirection post-authentification
- ⚡ Lazy loading du module

#### 2. **Dashboard** (`/dashboard`)
- 📊 Vue d'ensemble des projets
- 📈 Statistiques et métriques
- 🎨 Interface responsive avec TailwindCSS
- 🔍 Recherche et filtrage de projets
- 📱 Compatible mobile

#### 3. **Détails de Projet** (`/project-details/:id`)
- 📋 Informations complètes du projet
- 👥 Liste des équipes et stakeholder
- 📈 Suivi de progression visuel
- ✅ Liste des tâches associées
- 📅 Chronologie et échéances
- 🔄 Lazy loading avec routing enfant

#### 4. **Mes Tâches** (`/my-tasks`)
- ✅ Liste des tâches assignées à l'utilisateur
- 🔍 Filtrage par statut
- 📅 Tri par dates
- ⚡ Mise à jour en temps réel

#### 5. **Planning** (`/planning`)
- 📅 Vue Gantt avec dhtmlx-gantt
- 🗓️ Planification visuelle des tâches
- 🔗 Visualisation des dépendances
- 📊 Timeline interactive
- 📈 Suivi de progression

#### 6. **Visualiseur PDF** (`/examples/pdf-viewer`)
- 📄 Intégration de ngx-extended-pdf-viewer
- 🔍 Zoom, recherche, annotations
- 📱 Responsive et accessible
- 🌍 Support multilingue

### 🏗️ Architecture Frontend

#### Services Core (`src/app/core/services/`)

**AuthService** (`auth/`) :
- Authentification et déconnexion
- Gestion des tokens JWT
- Guards de route
- Vérification de validité des tokens

**ProjectService** (`project/`) :
- CRUD des projets
- Récupération avec pagination
- Recherche multicritères
- Gestion du cache

**TaskService** (`task/`) :
- CRUD des tâches
- Gestion des dépendances
- Filtrage par statut/responsable

**UserService** (`user/`) :
- Gestion du profil utilisateur
- Mise à jour des informations
- Changement de mot de passe

**MetaDataService** (`meta/`) :
- Récupération des énumérations
- Gestion des photos de profil
- Données de référence

**PopupService** (`popup/`) :
- Gestion des modales
- Affichage d'images
- Notifications

#### Intercepteurs (`src/app/core/interceptors/`)

**AuthInterceptor** :
- Ajout automatique du token JWT aux requêtes
- Gestion des erreurs 401/403
- Redirection vers login si non authentifié

**SpinnerInterceptor** :
- Affichage du spinner pendant les requêtes HTTP
- Gestion du loading state global

#### Guards

**LoadingGuard** :
- Protection des routes
- Vérification de l'authentification
- Redirection conditionnelle

#### Modèles (`src/app/core/models/`)

- `app.model.ts` : Modèles de données (Project, Task, User, etc.)
- `app.enum.ts` : Énumérations (ProcessStatus, Gender, Roles, etc.)
- `app.request.ts` : DTOs pour les requêtes
- `app.responses.ts` : DTOs pour les réponses
- `app.types.ts` : Types TypeScript personnalisés

#### Composants Réutilisables

**LoadingComponent** (`core/components/loading/`) :
- Écran de chargement global
- Animations fluides
- GIFs personnalisables

**PopupImageComponent** (`core/components/popup-image/`) :
- Affichage modal d'images
- Zoom et navigation
- Fermeture au clic extérieur

### 🎨 Styling

- **TailwindCSS 4.2.1** : Utility-first CSS framework
- **PostCSS** : Transformations CSS
- **SCSS** : Préprocesseur pour composants spécifiques
- **Responsive Design** : Mobile-first approach
- **Dark Mode** : Support prévu

### 🚀 Scripts disponibles

```bash
# Démarrage en développement
npm start

# Démarrage avec accès réseau
npm run start:host

# Build de production
npm run build:prod

# Tests unitaires
npm test

# Watch mode
npm run watch

# Server-Side Rendering
npm run serve:ssr:smac-pilote
```

### 🌐 Routing

| Route | Description | Lazy Loaded |
|-------|-------------|-------------|
| `/` | Redirection vers `/authentication` | - |
| `/authentication` | Module d'authentification | ✅ |
| `/dashboard` | Tableau de bord principal | ✅ |
| `/project-details/:id` | Détails d'un projet | ✅ |
| `/my-tasks` | Tâches de l'utilisateur | ✅ |
| `/planning` | Vue Gantt/Planning | ✅ |
| `/examples/pdf-viewer` | Exemple de visualiseur PDF | ✅ |

### 📦 Structure du projet

```
smac-pilote-front/
├── src/
│   ├── app/
│   │   ├── auth/              # Module d'authentification
│   │   ├── core/              # Services, guards, intercepteurs
│   │   │   ├── components/    # Composants réutilisables
│   │   │   ├── guards/        # Route guards
│   │   │   ├── interceptors/  # HTTP interceptors
│   │   │   ├── models/        # Modèles de données
│   │   │   └── services/      # Services métier
│   │   ├── dashboard/         # Module Dashboard
│   │   ├── my-tasks/          # Module Mes Tâches
│   │   ├── planning/          # Module Planning
│   │   ├── project-details/   # Module Détails Projet
│   │   └── examples/          # Exemples et démos
│   ├── assets/                # Ressources statiques
│   └── environments/          # Configuration par environnement
└── public/                    # Fichiers publics
```

---

## 🔄 Communication Backend-Frontend

### API Base URL
- **Développement** : `http://localhost:8080/api/v1`
- **Production** : Configurable via environnement

### Format des réponses

**Succès** :
```json
{
  "message": "Success message",
  "data": { ... }
}
```

**Erreur** :
```json
{
  "message": "Error message",
  "data": null
}
```

### États de processus (ProcessStatus)

| Valeur | Libellé |
|--------|---------|
| `PLANNED` | Planifié |
| `INITIALIZED` | Initialisé |
| `IN_PROGRESS` | En cours |
| `PENDING` | En attente |
| `NOT_STARTED` | Pas commencé |
| `COMPLETE` | Terminé |
| `CANCELED` | Annulé |
| `ACCEPTED` | Accepté |
| `REFUSED` | Refusé |

---

## 🚀 Installation et Démarrage

### Prérequis

- **JDK** : OpenJDK 21 ou supérieur
- **Node.js** : v20.x ou supérieur
- **PostgreSQL** : 14.x ou supérieur
- **Gradle** : 8.x (inclus via wrapper)
- **NPM** : 10.x ou supérieur

### Installation

#### 1. Backend

```bash
cd smac-pilote-back

# Configuration de la base de données
# Créer la base de données PostgreSQL
createdb smac_pilote_database

# Modifier application.yaml si nécessaire
# spring.datasource.url, username, password

# Lancer l'application
./gradlew bootRun
```

L'API sera accessible sur : `http://localhost:8080`

#### 2. Frontend

```bash
cd smac-pilote-front

# Installation des dépendances
npm install

# Lancement en développement
npm start
```

L'application sera accessible sur : `http://localhost:4200`

### Build Production

#### Backend
```bash
cd smac-pilote-back
./gradlew build
java -jar build/libs/smac-pilote-0.0.1-SNAPSHOT.war
```

#### Frontend
```bash
cd smac-pilote-front
npm run build:prod
# Les fichiers de build seront dans dist/
```

---

## 📝 Variables d'Environnement

### Backend

| Variable | Description | Valeur par défaut |
|----------|-------------|-------------------|
| `PORT` | Port du serveur | 8080 |
| `PROFILE` | Profil Spring actif | instance1 |
| `DB_DIR` | Répertoire base H2 | ./data/h2db |

### Frontend

Configurable via `src/environments/`

---

## 🤝 Contribution

Ce projet est maintenu par **Bruno NDUWARUGIRA** ([@nduwarugirabruno](https://github.com/nduwarugirabruno))

---

## 📄 Licence

Copyright © 2025-2026 Bruno NDUWARUGIRA

---

## 📞 Support

Pour toute question ou problème, veuillez ouvrir une issue sur le repository GitHub.