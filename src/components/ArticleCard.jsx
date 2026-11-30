import { Link } from "react-router";

function ArticleCard({ article, estFavori = false, onToggleFavori }) {
  const extrait =
    article.body.length > 110
      ? `${article.body.slice(0, 110)}...`
      : article.body;

  return (
    <article className="carte-article">
      <h3>
        {article.id ? (
          <Link to={`/articles/${article.id}`}>{article.title}</Link>
        ) : (
          article.title
        )}
      </h3>
      <p>{extrait}</p>
      {onToggleFavori && (
        <button type="button" onClick={() => onToggleFavori(article)}>
          {estFavori ? "Retirer des favoris" : "Ajouter aux favoris"}
        </button>
      )}
    </article>
  );
}

export default ArticleCard;