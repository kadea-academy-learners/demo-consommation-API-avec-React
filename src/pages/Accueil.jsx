import { useSearchParams } from "react-router";
import Filtres from "../components/Filtres.jsx";
import CarteRestaurant from "../components/CarteRestaurant.jsx";
import { filtrerRestaurants } from "../data/restaurants.js";

export default function Accueil() {
  // ÉTAPE 3 : remplacer ce tableau vide par un état chargé depuis l'API dans un useEffect,
  // avec un état statut qui vaut "chargement", "erreur" ou "succes".
  // ÉTAPE 4 : une variable ignorer et une fonction de nettoyage ; un bouton « Réessayer ».
  const restaurants = [];

  const [searchParams, setSearchParams] = useSearchParams();
  // Les valeurs viennent de l'adresse : /?categorie=Grillades&q=poulet
  const categorie = searchParams.get("categorie") ?? "Tous";
  const recherche = searchParams.get("q") ?? "";

  // Copie les paramètres actuels, change une seule valeur, puis met l'adresse à jour.
  function mettreAJour(cle, valeur, options) {
    const params = new URLSearchParams(searchParams);
    if (valeur === "" || valeur === "Tous") {
      params.delete(cle);
    } else {
      params.set(cle, valeur);
    }
    setSearchParams(params, options);
  }

  const visibles = filtrerRestaurants(restaurants, categorie, recherche);

  return (
    <>
      <h1>Où manger à Kinshasa ?</h1>
      <Filtres
        categorie={categorie}
        recherche={recherche}
        onChoisirCategorie={(nom) => mettreAJour("categorie", nom)}
        onChangerRecherche={(texte) => mettreAJour("q", texte, { replace: true })}
      />
      {/* ÉTAPE 3 : afficher <Chargement />, <MessageErreur /> ou la liste selon le statut. */}
      {visibles.length === 0 ? (
        <p className="vide">Aucun restaurant ne correspond à ta recherche.</p>
      ) : (
        <ul className="grille">
          {visibles.map((restaurant) => (
            <li key={restaurant.id}>
              <CarteRestaurant restaurant={restaurant} />
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
