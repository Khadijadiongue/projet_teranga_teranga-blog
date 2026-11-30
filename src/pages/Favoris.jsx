// src/pages/Favoris.jsx
import { useOutletContext } from "react-router";
import ListeArticles from "../components/ListeArticles";

function Favoris() {
  const { favoris, onToggleFavori } = useOutletContext();

  return (
    <section>
      <h1>Mes favoris ({favoris.length})</h1>
      {favoris.length === 0 ? (
        <p>Aucun article dans vos favoris pour l&apos;instant.</p>
      ) : (
        <ListeArticles
          articles={favoris}
          favoris={favoris}
          onToggleFavori={onToggleFavori}
        />
      )}
    </section>
  );
}

export default Favoris;