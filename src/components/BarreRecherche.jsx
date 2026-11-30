function BarreRecherche({ recherche, onRechercheChange }) {
  return (
    <div className="barre-recherche">
      <label htmlFor="champ-recherche">Filtrer par titre :</label>
      <input
        id="champ-recherche"
        type="text"
        value={recherche}
        onChange={(e) => onRechercheChange(e.target.value)}
        placeholder="Rechercher un article..."
      />
      {recherche && (
        <button type="button" onClick={() => onRechercheChange("")}>
          Réinitialiser
        </button>
      )}
    </div>
  );
}

export default BarreRecherche;