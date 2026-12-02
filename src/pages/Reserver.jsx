import { useState } from "react";
import { useNavigate } from "react-router";

// Le formulaire est prêt : ce sont des champs contrôlés, comme au module 7.
export default function Reserver() {
  const [nom, setNom] = useState("");
  const [restaurant, setRestaurant] = useState("");
  const [personnes, setPersonnes] = useState("2");

  const navigate = useNavigate();
  const incomplet = nom.trim() === "" || restaurant.trim() === "" || Number(personnes) < 1;

  function envoyer(e) {
    e.preventDefault();
    navigate("/merci");
  }

  return (
    <>
      <h1>Réserver une table</h1>
      <form className="formulaire" onSubmit={envoyer}>
        <label>
          Ton nom
          <input value={nom} onChange={(e) => setNom(e.target.value)} />
        </label>
        <label>
          Restaurant
          <input value={restaurant} onChange={(e) => setRestaurant(e.target.value)} />
        </label>
        <label>
          Nombre de personnes
          <input type="number" min="1" value={personnes} onChange={(e) => setPersonnes(e.target.value)} />
        </label>
        <button className="bouton" disabled={incomplet}>
          Confirmer la réservation
        </button>
      </form>
    </>
  );
}
