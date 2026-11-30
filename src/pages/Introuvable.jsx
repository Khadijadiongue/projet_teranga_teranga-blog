// src/pages/Introuvable.jsx
import { Link } from "react-router";

function Introuvable() {
  return (
    <section>
      <h1>404 — Page introuvable</h1>
      <p>Cette route n&apos;existe pas.</p>
      <Link to="/">Retour à l&apos;accueil</Link>
    </section>
  );
}

export default Introuvable;