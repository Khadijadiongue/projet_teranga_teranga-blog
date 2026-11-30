import { useEffect, useState } from "react";
import { useOutletContext } from "react-router";
import { API_URL } from "../constants";
import EtatRequete from "../components/EtatRequete";
import ListeArticles from "../components/ListeArticles";

function Accueil() {
  const { favoris, onToggleFavori } = useOutletContext();
  const [articles, setArticles] = useState([]);
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function chargerAccueil() {
      setChargement(true);
      setErreur("");

      try {
        const res = await fetch(`${API_URL}/posts?_limit=6`, {
          signal: controller.signal,
        });
        if (!res.ok) {
          throw new Error(`Échec du chargement (${res.status})`);
        }
        const data = await res.json();
        setArticles(data);
      } catch (err) {
        if (err.name !== "AbortError") {
          setErreur(err.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setChargement(false);
        }
      }
    }

    chargerAccueil();
    return () => controller.abort();
  }, []);

  return (
    <section>
      <h1>Derniers articles</h1>
      <EtatRequete chargement={chargement} erreur={erreur}>
        <ListeArticles
          articles={articles}
          favoris={favoris}
          onToggleFavori={onToggleFavori}
        />
      </EtatRequete>
    </section>
  );
}

export default Accueil;