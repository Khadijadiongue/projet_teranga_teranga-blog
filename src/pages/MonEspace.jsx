import { Navigate, useOutletContext } from "react-router";

function MonEspace() {
  const { estConnecte, setEstConnecte, favoris } = useOutletContext();

  if (!estConnecte) {
    return <Navigate to="/connexion" replace />;
  }

  return (
    <section>
      <h1>Mon espace</h1>
      <p>Bienvenue dans votre espace personnel Teranga Academy.</p>
      <p>Articles enregistrés en favoris : {favoris.length}</p>
      <button type="button" onClick={() => setEstConnecte(false)}>
        Se déconnecter
      </button>
    </section>
  );
}

export default MonEspace;