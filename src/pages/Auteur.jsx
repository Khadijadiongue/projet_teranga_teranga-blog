import { useEffect, useState } from "react";
import { Link, useOutletContext, useParams } from "react-router";
import { API_URL } from "../constants";
import EtatRequete from "../components/EtatRequete";
import ListeArticles from "../components/ListeArticles";

function Auteur() {
  const { id } = useParams();
  const { favoris, onToggleFavori } = useOutletContext();

  const [auteur, setAuteur] = useState(null);
  const [articles, setArticles] = useState([]);
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function chargerAuteur() {
      setChargement(true);
      setErreur("");
      setAuteur(null);
      setArticles([]);

      try {
        const [resUser, resPosts] = await Promise.all([
          fetch(`${API_URL}/users/${id}`, { signal: controller.signal }),
          fetch(`${API_URL}/posts?userId=${id}`, { signal: controller.signal }),
        ]);

        if (!resUser.ok) {
          throw new Error(`Auteur introuvable (${resUser.status})`);
        }
        if (!resPosts.ok) {
          throw new Error(`Articles de l'auteur indisponibles (${resPosts.status})`);
        }

        const dataUser = await resUser.json();
        const dataPosts = await resPosts.json();

        setAuteur(dataUser);
        setArticles(dataPosts);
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

    chargerAuteur();
    return () => controller.abort();
  }, [id]);

  return (
    <section>
      <Link to="/auteurs">← Retour aux auteurs</Link>

      <EtatRequete chargement={chargement} erreur={erreur}>
        {auteur && (
          <>
            <h1>{auteur.name}</h1>
            <p>Pseudo : @{auteur.username}</p>
            <p>Email : {auteur.email}</p>
            <p>Téléphone : {auteur.phone}</p>
            <p>Entreprise : {auteur.company?.name}</p>

            <h2>Ses articles</h2>
            <ListeArticles
              articles={articles}
              favoris={favoris}
              onToggleFavori={onToggleFavori}
            />
          </>
        )}
      </EtatRequete>
    </section>
  );
}

export default Auteur;