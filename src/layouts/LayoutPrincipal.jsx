import { useState } from "react";
import { Link, NavLink, Outlet } from "react-router";

function LayoutPrincipal() {
  const [favoris, setFavoris] = useState([]);
  const [estConnecte, setEstConnecte] = useState(false);

  function handleToggleFavori(article) {
    setFavoris((prevFavoris) => {
      const existe = prevFavoris.some((item) => item.id === article.id);
      if (existe) {
        return prevFavoris.filter((item) => item.id !== article.id);
      }
      return [...prevFavoris, article];
    });
  }

  const lienClasse = ({ isActive }) => (isActive ? "lien actif" : "lien");

  return (
    <div className="layout">
      <header className="navbar">
        <Link to="/" className="logo">
          <img src="/logo-teranga-blog.png" alt="Logo Teranga Blog" />
          <span>Teranga Blog</span>
        </Link>

        <nav>
          <NavLink to="/" end className={lienClasse}>
            Accueil
          </NavLink>
          <NavLink to="/articles" className={lienClasse}>
            Articles
          </NavLink>
          <NavLink to="/auteurs" className={lienClasse}>
            Auteurs
          </NavLink>
          <NavLink to="/favoris" className={lienClasse}>
            Favoris ({favoris.length})
          </NavLink>
          <NavLink to="/mon-espace" className={lienClasse}>
            Mon espace
          </NavLink>
          <NavLink to="/connexion" className={lienClasse}>
            {estConnecte ? "Déconnexion" : "Connexion"}
          </NavLink>
        </nav>
      </header>

      <main className="contenu">
        <Outlet
          context={{
            favoris,
            onToggleFavori: handleToggleFavori,
            estConnecte,
            setEstConnecte,
          }}
        />
      </main>
    </div>
  );
}

export default LayoutPrincipal;