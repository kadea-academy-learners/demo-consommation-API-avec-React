# Déroulé de la démo du J3 (≈ 60 min)

Après chaque étape : un commit (`git commit -m "étape N : …"`).

## 0. Le constat (5 min)
`npm run dev` seul : l'accueil est vide et le détail dit « Restaurant introuvable ». Les données ne sont plus dans le code.

## 1. L'API locale (8 min)
Terminal 2 : `npm run api`. Ouvrir dans le navigateur :
- http://localhost:3000/restaurants → la liste en JSON ;
- http://localhost:3000/restaurants/3 → un seul restaurant ;
- http://localhost:3000/restaurants/99 → **404** (le montrer dans l'onglet Réseau).

## 2. `src/api.js` : `chargerRestaurants()` (7 min)
```js
export async function chargerRestaurants() {
  const reponse = await fetch(`${URL_API}/restaurants`);
  if (!reponse.ok) {
    throw new Error(`Erreur ${reponse.status}`);
  }
  return reponse.json();
}
```
Insister : `fetch` ne lance **pas** d'erreur pour un 404 ou un 500, d'où `reponse.ok`.
Tester dans la console du navigateur avant de l'utiliser dans React.

## 3. `Accueil.jsx` : useEffect et les trois états (15 min)
Montrer d'abord **le piège** : appeler `chargerRestaurants().then(setRestaurants)` directement dans le composant → boucle infinie de requêtes dans l'onglet Réseau. Puis la bonne version :
```jsx
const [restaurants, setRestaurants] = useState([]);
const [statut, setStatut] = useState("chargement");

useEffect(() => {
  async function charger() {
    try {
      const donnees = await chargerRestaurants();
      setRestaurants(donnees);
      setStatut("succes");
    } catch {
      setStatut("erreur");
    }
  }
  charger();
}, []);
```
Afficher selon le statut :
```jsx
{statut === "chargement" && <Chargement message="Chargement des restaurants…" />}
{statut === "erreur" && <MessageErreur message="Impossible de charger les restaurants." />}
{statut === "succes" && ( /* la liste existante */ )}
```
Déclencher chaque état : onglet Réseau → **3G lente** (chargement visible), arrêter l'API (erreur).
Montrer les **deux requêtes** en développement : c'est le mode strict de React, pas un bug.

## 4. Nettoyage et « Réessayer » (8 min)
Ajouter `let ignorer = false;`, ne mettre à jour l'état que si `!ignorer`, et `return () => { ignorer = true; };`.
Ajouter un compteur `essai` dans les dépendances `[essai]` et une fonction `reessayer` passée à `onReessayer`.
Vérifier : API arrêtée → erreur ; relancer l'API → « Réessayer » affiche la liste.

## 5. `api.js` + `DetailRestaurant.jsx` : charger par `id` (12 min)
```js
export async function chargerRestaurant(id) {
  const reponse = await fetch(`${URL_API}/restaurants/${id}`);
  if (reponse.status === 404) return null;
  if (!reponse.ok) throw new Error(`Erreur ${reponse.status}`);
  return reponse.json();
}
```
Dans la page de détail : un `useEffect` qui dépend de **`[id]`**, avec quatre statuts (chargement, erreur, introuvable, succès).
Vérifier `/restaurant/2` puis `/restaurant/99`.

## 6. La réponse qui arrive trop tard (5 min)
Montrer pourquoi `id` doit être dans les dépendances (sinon la page garde l'ancien restaurant quand l'adresse change),
puis la fonction de nettoyage qui ignore la réponse d'un ancien `id`. Comparer avec `git checkout solution -- src/pages/DetailRestaurant.jsx` si besoin.

## Clôture
`npm run lint` et `npm run build` sans erreur. Annoncer le J4 (formulaires, POST, état partagé) puis la pratique du J5 sur Kin Agenda.
