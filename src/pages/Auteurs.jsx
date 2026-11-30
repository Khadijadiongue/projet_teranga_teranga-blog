import { useEffect, useState } from "react";
import { Link } from "react-router";
import { API_URL } from "../constants";
import EtatRequete from "../components/EtatRequete";

function Auteurs() {
  const [auteurs, setAuteurs] = useState([]);
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function chargerAuteurs() {
      setChargement(true);
      setErreur("");

      try {
        const res = await fetch(`${API_URL}/users`, {
          signal: controller.signal,
        });
        if (!res.ok) {
          throw new Error(`Échec du chargement (${res.status})`);
        }
        const data = await res.json();
        setAuteurs(data);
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

    chargerAuteurs();
    return () => controller.abort();
  }, []);

  return (
    <section>
      <h1>Auteurs</h1>
      <EtatRequete chargement={chargement} erreur={erreur}>
        <ul>
          {auteurs.map((auteur) => (
            <li key={auteur.id}>
              <Link to={`/auteurs/${auteur.id}`}>{auteur.name}</Link> —{" "}
              {auteur.email}
            </li>
          ))}
        </ul>
      </EtatRequete>
    </section>
  );
}

export default Auteurs;