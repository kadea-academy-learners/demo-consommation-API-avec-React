// Toutes les communications avec l'API sont regroupées ici.
// Lancer l'API dans un second terminal avec : npm run api
export const URL_API = "http://localhost:3000";

// ÉTAPE 2 : GET /restaurants.
// Appelle fetch, vérifie reponse.ok (sinon lance une erreur avec throw),
// puis renvoie le contenu de la réponse avec reponse.json().
export async function chargerRestaurants() {}

// ÉTAPE 5 : GET /restaurants/:id.
// Même principe, mais si reponse.status vaut 404, renvoie null au lieu de lancer une erreur.
export async function chargerRestaurant(id) {}
