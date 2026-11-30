function EtatRequete({ chargement, erreur, children }) {
  if (chargement) {
    return <p className="chargement">Chargement en cours...</p>;
  }

  if (erreur) {
    return <p className="erreur">Erreur : {erreur}</p>;
  }

  return children;
}

export default EtatRequete;