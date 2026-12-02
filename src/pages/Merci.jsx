import { Link } from "react-router";

export default function Merci() {
  return (
    <section className="detail">
      <h1>Merci, ta table est réservée !</h1>
      <p>Le restaurant te confirmera ta réservation par SMS.</p>
      <Link to="/" className="bouton">
        Retour aux restaurants
      </Link>
    </section>
  );
}
