# Pokédex React

Application web moderne du Pokédex créée avec React et TypeScript.

## Description

Pokédex est une application web permettant de consulter une base de données complète des Pokémon. L'interface présente les Pokémon sous forme de tuiles avec pagination et accès à une page de détail complète pour chaque Pokémon.

## Contexte

Ce projet a été développé pour intégrer une version web "moderne" du Pokédex dans l'offre SaaS destinée aux dresseurs Pokémon. L'application s'inspire du design du Pokédex Officiel tout en utilisant des technologies web modernes.

## Contraintes techniques

### Pages

**Index** - Liste des Pokémon
- Affichage sous forme de tuiles
- Pokémon triés alphabétiquement
- Chaque tuile affiche :
  - L'image du Pokémon
  - Le numéro du Pokémon
  - Le nom du Pokémon
  - Les types (feu, vol, etc.)
- Navigation vers la page de détail au clic

**Détail** - Vue d'un Pokémon
- Affichage des informations de la page index
- Statistiques détaillées
- Informations physiologiques (poids, taille)
- Chaîne d'évolution avec liens de navigation

## Choix techniques et justifications

### **React 18**
React est le framework JavaScript le plus populaire et approprié pour construire une interface utilisateur réactive. Il offre:
- Composants réutilisables pour les tuiles Pokémon
- Gestion efficace de l'état et des re-renders
- Large écosystème et documentation complète
- Performance optimale pour les applications SPA

### **TypeScript**
TypeScript apporte la sécurité des types au JavaScript:
- Détection d'erreurs à la compilation
- Meilleure expérience développeur avec l'autocomplétion
- Code plus maintenable et documenté
- Prévention des bugs liés aux types

### **Vite**
Vite est choisi comme bundler pour:
- Temps de démarrage ultra-rapide en développement
- Hot Module Replacement (HMR) instantané
- Build optimisé et léger pour la production
- Configuration minimale requise
- Performance supérieure à Webpack pour les projets modernes

### **React Router**
Gestion des routes de l'application:
- Navigation fluide entre la liste et les détails sans rechargement
- URLs propres et bookmarkables
- Paramètres dynamiques (ex: `/pokemon/:id`)
- API simple et intuitive

### **Axios**
Client HTTP pour les requêtes API:
- Interface Promise-based simple et cohérente
- Gestion automatique des headers
- Intercepteurs pour les transformations
- Meilleur support du typage TypeScript que Fetch

### **Tailwind CSS**
Framework CSS utility-first:
- Styling rapide sans quitter le HTML/JSX
- Classes prédéfinies pour un design cohérent
- Taille finale réduite avec purge CSS
- Responsive design intégré et facile
- Moins de CSS custom à maintenir

### **PokeAPI**
Source de données:
- API REST gratuite et complète
- Pas d'authentification requise
- Données à jour et fiables
- Couvre tous les Pokémon et leurs détails

## Installation

```bash
npm install
```

## Développement

```bash
npm run dev
```

L'application s'ouvre à `http://localhost:5173` (ou le prochain port disponible)

## Build

```bash
npm run build
```

## Structure du projet

```
src/
├── components/
│   ├── PokemonCard.tsx      
│   ├── TypeBadge.tsx
│   └── LanguageSwitcher.tsx
├── pages/
│   ├── IndexPage.tsx        
│   ├── DetailPage.tsx
│   └── NotFoundPage.tsx
├── services/
│   └── pokemonService.ts    
├── types/
│   └── pokemon.ts
├── locales/
│   ├── fr.json
│   └── en.json
├── i18n.ts
├── App.tsx
├── main.tsx
└── index.css
```

## Fonctionnalités

- Affichage de tous les Pokémon de la génération 1
- Navigation fluide entre la liste et les détails
- Évolution des Pokémon avec liens de navigation
- Statistiques visuelles avec barres de progression
- Design responsive et moderne
- Tri alphabétique des Pokémon

## Éléments bonus

### Responsive Design
L'application est entièrement responsive et s'adapte à tous les appareils:
- **Mobile** : Grille une colonne avec mise en page optimisée pour petit écran
- **Tablette** : Grille 2-3 colonnes avec padding adapté
- **Desktop** : Grille 3-4 colonnes avec espaces optimaux
- Utilisation de breakpoints Tailwind (sm, md, lg, xl) pour une adaptabilité fluide
- Images et textes redimensionnés selon la taille de l'écran
- Navigation tactile-friendly sur mobile

### Améliorations visuelles
- Gradient background pour une interface plus moderne
- Effets hover avec scale transform et ombre augmentée
- Transition fluide au survol des éléments
- Couleurs types spécifiques pour chaque type de Pokémon
- Pagination intelligente des statistiques
- Icônes visuelles claires et intuitives

### Internationalisation (i18n)
Support multilingue Français-Anglais:
- Fichiers de traduction JSON (fr.json, en.json)
- Hook `useTranslation()` pour accéder aux textes
- Bouton de changement de langue en haut à droite
- Persistence de la langue choisie via localStorage
- Tous les textes de l'interface traduits

### Page 404
Page personnalisée pour les routes inexistantes:
- Design cohérent avec le reste de l'application
- Message d'erreur clair
- Bouton de retour au Pokédex
- Accessible via n'importe quelle URL invalide
