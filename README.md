
# Aethera 🫁

Une plateforme éducative interactive pour l'apprentissage de la gestion de l'asthme, destinée aux étudiants en médecine de Marrakech.

![Aethera Logo](public/images/aethera.svg)

## 📋 À propos

Aethera est une application web éducative moderne qui transforme l'enseignement médical traditionnel en une expérience immersive et engageante. La plateforme combine pédagogie moderne, gamification et technologies avancées pour offrir aux futurs médecins les outils nécessaires à une compréhension approfondie de l'asthme et de ses manifestations cliniques.

### 🎯 Mission

Transformer l'apprentissage de la pneumologie en une aventure interactive où chaque étudiant peut progresser à son rythme, tester ses connaissances et développer ses compétences cliniques dans un environnement sûr et stimulant.

## ✨ Fonctionnalités principales

### 📚 Modules d'apprentissage interactifs
- **5 modules complets** couvrant tous les aspects de l'asthme
- Contenu multimédia enrichi (textes, images, audio)
- Quiz adaptatifs pour renforcer l'apprentissage
- Système de progression personnalisé

### 🎮 Gamification
- **Système de points d'expérience (XP)** pour chaque activité
- **Niveaux et badges** pour récompenser les progrès
- **Classement compétitif** entre étudiants
- Animations et effets visuels motivants

### 🏥 Cas cliniques interactifs
- Scénarios réels de patients asthmatiques
- Prise de décision clinique étape par étape
- Feedback immédiat et explications détaillées
- Évaluation des compétences diagnostiques

### 🔊 Bibliothèque d'auscultation
- Sons respiratoires normaux et pathologiques
- Descriptions détaillées de chaque son
- Comparaison interactive des différentes auscultations
- Entraînement à la reconnaissance auditive

### 💡 Flashcards intelligentes
- Système de répétition espacée
- Adaptation au niveau de maîtrise individuel
- Catégorisation par thèmes
- Suivi des performances

### 🎯 Quiz adaptatif
- Questions ajustées au niveau de l'étudiant
- Feedback immédiat et explications
- Difficulté progressive
- Recommandations personnalisées

## 🛠️ Technologies utilisées

### Frontend
- **React.js** avec TypeScript - Interface utilisateur moderne et réactive
- **Tailwind CSS** - Design responsive et élégant
- **Framer Motion** - Animations fluides
- **Three.js / React Three Fiber** - Visualisations 3D
- **Wouter** - Routing léger
- **TanStack Query** - Gestion d'état serveur

### Backend
- **Express.js** - Serveur Node.js robuste
- **PostgreSQL** - Base de données relationnelle fiable
- **Drizzle ORM** - Gestion optimisée des données
- **Passport.js** - Authentification sécurisée
- **bcrypt** - Hachage des mots de passe

### Outils de développement
- **Vite** - Bundler rapide et moderne
- **ESBuild** - Compilation optimisée
- **TypeScript** - Typage statique pour la maintenabilité

## 📁 Structure du projet

```
aethera/
├── client/               # Application React frontend
│   ├── src/
│   │   ├── components/   # Composants réutilisables
│   │   ├── pages/        # Pages de l'application
│   │   ├── hooks/        # Hooks React personnalisés
│   │   ├── data/         # Données statiques et contenu
│   │   └── lib/          # Utilitaires et helpers
│   └── public/           # Assets statiques
├── server/               # Backend Express
│   ├── routes.ts         # Routes API
│   ├── auth.ts           # Logique d'authentification
│   ├── badge-service.ts  # Système de badges
│   └── storage.ts        # Couche d'accès aux données
├── shared/               # Code partagé
│   └── schema.ts         # Schémas TypeScript
├── scripts/              # Scripts utilitaires
│   └── seed-db.ts        # Initialisation base de données
└── migrations/           # Migrations de base de données
```

## 🚀 Installation et démarrage

### Prérequis
- Node.js 18+ 
- PostgreSQL
- npm ou yarn

### Installation

1. **Cloner le dépôt**
```bash
git clone https://github.com/votre-username/aethera.git
cd aethera
```

2. **Installer les dépendances**
```bash
npm install
```

3. **Configuration de l'environnement**

Créer un fichier `.env` à la racine du projet :
```env
DATABASE_URL=postgresql://user:password@localhost:5432/aethera
SESSION_SECRET=votre_secret_de_session_tres_securise
NODE_ENV=development
```

4. **Initialiser la base de données**
```bash
npm run db:push
```

5. **Peupler la base de données (optionnel)**
```bash
npx tsx scripts/seed-db.ts
npx tsx scripts/seed-moroccan-users.ts
```

6. **Démarrer l'application**
```bash
npm run dev
```

L'application sera accessible sur `http://localhost:5000`

## 🎓 Système de progression

### Niveaux
Les étudiants progressent à travers 5 niveaux :
1. **Externe** (0-499 XP)
2. **Externe avancé** (500-999 XP)
3. **Interne** (1000-2499 XP)
4. **Résident** (2500-4999 XP)
5. **Expert en Asthme** (5000-9999 XP)

### Badges
Plus de 20 badges récompensent différentes réalisations :
- Progression dans les modules
- Performance aux quiz
- Résolution de cas cliniques
- Régularité de pratique
- Maîtrise de compétences spécifiques

## 📝 Licence

Tous droits réservés © 2025 Aethera

## 🤝 Contribution

Ce projet est développé dans le cadre d'une thèse de médecine. Pour toute question ou suggestion, n'hésitez pas à ouvrir une issue.


