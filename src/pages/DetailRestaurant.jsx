import { Link, useNavigate, useParams } from "react-router";
import Chargement from "../components/Chargement.jsx";
import MessageErreur from "../components/MessageErreur.jsx";
import { formaterPrix } from "../data/restaurants.js";

export default function DetailRestaurant() {
  const { id } = useParams(); // toujours une chaîne : "3", jamais 3
  const navigate = useNavigate();
  // ÉTAPE 5 : charger le restaurant depuis l'API dans un useEffect qui dépend de [id],
  // avec quatre statuts : "chargement", "erreur", "introuvable" et "succes".
  // ÉTAPE 6 : ignorer une réponse arrivée après un changement d'id (fonction de nettoyage).
  const statut = "introuvable";
  const restaurant = null;

  if (statut === "chargement") return <Chargement message="Chargement du restaurant…" />;
  if (statut === "erreur") {
    return <MessageErreur message="Impossible de charger ce restaurant. Vérifie que l'API est lancée." />;
  }
  if (statut === "introuvable") {
    return (
      <section className="detail">
        <h1>Restaurant introuvable</h1>
        <p>Aucun restaurant ne porte le numéro « {id} ».</p>
        <Link to="/" className="bouton">
          Retour aux restaurants
        </Link>
      </section>
    );
  }

  const { titre, categorie, jour, heure, lieu, prix, description, tags = [] } = restaurant;
  return (
    <section className="detail">
      <button type="button" className="bouton bouton-secondaire" onClick={() => navigate(-1)}>
        ← Retour
      </button>
      <p className="categorie">{categorie}</p>
      <h1>{titre}</h1>
      <p className="infos">
        {jour} · {heure} · {lieu}
      </p>
      <p className="prix">{formaterPrix(prix)}</p>
      {description && <p>{description}</p>}
      <ul className="tags">
        {tags.map((tag) => (
          <li key={tag} className="tag">
            {tag}
          </li>
        ))}
      </ul>
      <p>
        <Link to={`/?categorie=${categorie}`}>Voir tous les restaurants « {categorie} »</Link>
      </p>
    </section>
  );
}
