# Mini User Manager — TP React

**TP 1 — React.js : Composants, State et Appels API**  
Préparé par Dr Abakar Issakha Souleymane | L2-S4-DAWM | 2025-2026

---

## Structure du projet

```
tp-react/
├── index.html
├── vite.config.js
├── package.json
└── src/
    ├── main.jsx          ← Point d'entrée React
    ├── App.jsx           ← Composant racine
    ├── index.css         ← Styles globaux
    └── components/
        ├── Header.jsx    ← Partie 3 : premier composant
        ├── UserCard.jsx  ← Partie 4 : props
        ├── Counter.jsx   ← Partie 5 : useState
        ├── UserList.jsx  ← Parties 6 & 8 : liste + recherche
        ├── ApiLoader.jsx ← Partie 7 : useEffect + fetch
        └── StatsBar.jsx  ← Props et rendu dynamique
```

---

## Installation et lancement

```bash
# 1. Installer les dépendances
npm install

# 2. Lancer le serveur de développement
npm run dev

# 3. Ouvrir dans le navigateur
# http://localhost:5173
```

---

## Concepts React couverts

| Partie | Fichier | Concept |
|--------|---------|---------|
| 3 | `Header.jsx` | Composant fonctionnel, JSX, export |
| 4 | `UserCard.jsx` | Props, réutilisation, rendu conditionnel |
| 5 | `Counter.jsx` | `useState`, événements, limite max |
| 6 | `UserList.jsx` | Tableaux dans le state, `map()`, `key`, spread |
| 7 | `ApiLoader.jsx` | `useEffect`, fetch, Promise, loading/erreur |
| 8 | `UserList.jsx` | Filtrage dynamique, recherche temps réel |

---

## Fonctionnalités implémentées

- ✅ Afficher des utilisateurs (locaux + API)
- ✅ Ajouter un utilisateur avec validation
- ✅ Supprimer un utilisateur
- ✅ Rechercher / filtrer en temps réel
- ✅ Trier alphabétiquement
- ✅ Charger depuis JSONPlaceholder API
- ✅ Gestion du loading et des erreurs API
- ✅ Compteur avec useState (increment, decrement, reset, max)
- ✅ Interface responsive (mobile + desktop)

---

## API utilisée

```
https://jsonplaceholder.typicode.com/users
```

---

## Questions du TP — Réponses courtes

**Q1 — Pourquoi Vite ?**  
Vite est plus rapide que CRA grâce au Hot Module Replacement natif et à l'ESM. Démarrage quasi-instantané.

**Q16 — Rôle de useState ?**  
Permet de déclarer une variable d'état réactive. Chaque appel à `setState` provoque un re-render du composant.

**Q25 — Pourquoi useEffect ?**  
Exécute du code après le rendu. Idéal pour les appels API, abonnements, ou effets de bord.

**Q26 — Pourquoi [] dans useEffect ?**  
Le tableau vide `[]` signifie "exécuter une seule fois au montage", comme `componentDidMount` dans les classes.

**Q38 — Virtual DOM ?**  
React compare l'arbre DOM virtuel (avant/après) et met à jour uniquement les éléments réellement modifiés — plus efficace que de reconstruire tout le DOM.
