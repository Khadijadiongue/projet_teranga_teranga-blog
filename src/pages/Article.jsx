import { useEffect, useState } from "react";
import { Link, useOutletContext, useParams } from "react-router";
import { API_URL } from "../constants";
import EtatRequete from "../components/EtatRequete";
import CommentaireForm from "../components/CommentaireForm";
import ListeCommentaires from "../components/ListeCommentaires";

function Article() {
  const { id } = useParams();
  const { favoris, onToggleFavori } = useOutletContext();

  const [article, setArticle] = useState(null);
  const [commentaires, setCommentaires] = useState([]);
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function chargerArticle() {
      setChargement(true);
      setErreur("");
      setArticle(null);
      setCommentaires([]);

      try {
        const [resPost, resComments] = await Promise.all([
          fetch(`${API_URL}/posts/${id}`, { signal: controller.signal }),
          fetch(`${API_URL}/posts/${id}/comments`, {
            signal: controller.signal,
          }),
        ]);

        if (!resPost.ok) {
          throw new Error(`Article introuvable (${resPost.status})`);
        }
        if (!resComments.ok) {
          throw new Error(`Commentaires indisponibles (${resComments.status})`);
        }

        const dataPost = await resPost.json();
        const dataComments = await resComments.json();

        setArticle(dataPost);
        setCommentaires(dataComments);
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

    chargerArticle();
    return () => controller.abort();
  }, [id]);

  function handleAjouterCommentaire(nouveauCommentaire) {
    setCommentaires((prev) => [nouveauCommentaire, ...prev]);
  }

  const estFavori = article ? favoris.some((item) => item.id === article.id) : false;

  return (
    <section>
      <Link to="/articles">← Retour à la liste</Link>

      <EtatRequete chargement={chargement} erreur={erreur}>
        {article && (
          <>
            <article>
              <h1>{article.title}</h1>
              <p>{article.body}</p>
              <button type="button" onClick={() => onToggleFavori(article)}>
                {estFavori ? "Retirer des favoris" : "Ajouter aux favoris"}
              </button>
              <p>
                <Link to={`/auteurs/${article.userId}`}>Voir l&apos;auteur</Link>
              </p>
            </article>

            <CommentaireForm onAjouterCommentaire={handleAjouterCommentaire} />
            <ListeCommentaires commentaires={commentaires} />
          </>
        )}
      </EtatRequete>
    </section>
  );
}

export default Article;