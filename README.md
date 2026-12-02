# Kin Resto — démo du J3 : consommer une API

Application de démonstration de l'atelier du J3 (Module 8). Le routage du J1 est terminé ;
les restaurants ne sont plus écrits dans le code : ils sont servis par une **API locale** (json-server)
à partir du fichier `db.json`. Il ne reste qu'à **consommer l'API** : `fetch`, `useEffect`,
les états de chargement et d'erreur. Les commentaires `ÉTAPE` montrent où intervenir.

- Branche `main` : l'état de départ, à utiliser pendant la démo.
- Branche `solution` : le résultat attendu à la fin de la démo.

## Lancer le projet

```bash
node -v            # 22.22 ou plus
npm install
npm run api        # terminal 1 : l'API sur http://localhost:3000
npm run dev        # terminal 2 : l'application sur http://localhost:5173
```

Ouvrir http://localhost:3000/restaurants et http://localhost:3000/restaurants/3 dans le navigateur : c'est l'API.
Pour remettre `db.json` dans son état de départ : arrêter l'API, `npm run api:reset`, relancer `npm run api`.

| Fichier | Rôle |
|---|---|
| `db.json` | les données de l'API (6 restaurants) |
| `src/api.js` | les fonctions d'appel à l'API (étapes 2 et 5) |
| `src/pages/Accueil.jsx` | la liste chargée depuis l'API (étapes 3 et 4) |
| `src/pages/DetailRestaurant.jsx` | le détail chargé par son `id` (étapes 5 et 6) |
| `src/components/Chargement.jsx`, `MessageErreur.jsx` | les affichages prêts à l'emploi |

Le déroulé détaillé est dans [`DEMO.md`](DEMO.md).
