import { useState } from "react";

function CommentaireForm({ onAjouterCommentaire }) {
  const [nom, setNom] = useState("");
  const [message, setMessage] = useState("");
  const [erreur, setErreur] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    const nomValide = nom.trim();
    const messageValide = message.trim();

    if (!nomValide || !messageValide) {
      setErreur("Le nom et le message sont obligatoires.");
      return;
    }

    setErreur("");
    onAjouterCommentaire({
      id: Date.now(),
      name: nomValide,
      body: messageValide,
    });

    setNom("");
    setMessage("");
  }

  return (
    <form onSubmit={handleSubmit} className="commentaire-form">
      <h3>Laisser un commentaire</h3>

      {erreur && <p className="erreur-formulaire">{erreur}</p>}

      <div>
        <label htmlFor="nom-commentaire">Nom</label>
        <input
          id="nom-commentaire"
          type="text"
          value={nom}
          onChange={(e) => setNom(e.target.value)}
          placeholder="Ton nom"
        />
      </div>

      <div>
        <label htmlFor="message-commentaire">Message</label>
        <textarea
          id="message-commentaire"
          rows={3}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Ton commentaire..."
        />
      </div>

      <button type="submit">Ajouter le commentaire</button>
    </form>
  );
}

export default CommentaireForm;