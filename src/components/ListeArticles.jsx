import ArticleCard from "./ArticleCard";

function ListeArticles({ articles, favoris = [], onToggleFavori }) {
  if (articles.length === 0) {
    return <p>Aucun article trouvé.</p>;
  }

  return (
    <div className="liste-articles">
      {articles.map((article) => (
        <ArticleCard
          key={article.id}
          article={article}
          estFavori={favoris.some((item) => item.id === article.id)}
          onToggleFavori={onToggleFavori}
        />
      ))}
    </div>
  );
}

export default ListeArticles;