import { useEffect, useState } from "react";
import { useOutletContext } from "react-router";
import { API_URL } from "../constants";
import EtatRequete from "../components/EtatRequete";
import BarreRecherche from "../components/BarreRecherche";
import ListeArticles from "../components/ListeArticles";

function Articles() {
  const { favoris, onToggleFavori } = useOutletContext();
  const [articles, setArticles] = useState([]);
  const [recherche, setRecherche] = useState("");
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function chargerArticles() {
      setChargement(true);
      setErreur("");

      try {
        const res = await fetch(`${API_URL}/posts?_limit=12`, {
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

    chargerArticles();
    return () => controller.abort();
  }, []);

  const articlesFiltres = articles.filter((article) =>
    article.title.toLowerCase().includes(recherche.trim().toLowerCase())
  );

  return (
    <section>
      <h1>Articles</h1>
      <BarreRecherche recherche={recherche} onRechercheChange={setRecherche} />
      <EtatRequete chargement={chargement} erreur={erreur}>
        <ListeArticles
          articles={articlesFiltres}
          favoris={favoris}
          onToggleFavori={onToggleFavori}
        />
      </EtatRequete>
    </section>
  );
}

export default Articles;