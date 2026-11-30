import { Navigate, useNavigate, useOutletContext } from "react-router";

function Connexion() {
  const { estConnecte, setEstConnecte } = useOutletContext();
  const navigate = useNavigate();

  if (estConnecte) {
    return <Navigate to="/mon-espace" replace />;
  }

  function handleConnexion() {
    setEstConnecte(true);
    navigate("/mon-espace", { replace: true });
  }

  return (
    <section>
      <h1>Connexion</h1>
      <p>Connectez-vous pour accéder à votre espace étudiant Teranga Academy.</p>
      <button type="button" onClick={handleConnexion}>
        Se connecter (simulation)
      </button>
    </section>
  );
}

export default Connexion;