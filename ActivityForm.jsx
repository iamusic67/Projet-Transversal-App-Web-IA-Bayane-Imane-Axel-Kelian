// ActivityForm.jsx
import React, { useState } from "react";
import { ACTIVITES } from "./activities";

const ActivityForm = () => {
  const [energie, setEnergie] = useState("");
  const [mode, setMode] = useState("");
  const [lieu, setLieu] = useState("");
  const [budget, setBudget] = useState("");
  const [duree, setDuree] = useState("");

  const [resultat, setResultat] = useState(null);
  const [erreur, setErreur] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setErreur("");
    setResultat(null);

    // Filtrage strict sur tous les critères choisis
    const filtres = { energie, mode, lieu, budget, duree };

    const matches = ACTIVITES.filter((act) => {
      return Object.entries(filtres).every(([key, value]) => {
        if (!value) return true; // si l’utilisateur n’a pas choisi ce filtre, on l’ignore
        return act[key] === value;
      });
    });

    if (matches.length === 0) {
      setErreur(
        "Aucune activité ne correspond exactement à ces filtres. Essaie d’en assouplir un (par exemple l’énergie ou la durée)."
      );
      return;
    }

    const randomIndex = Math.floor(Math.random() * matches.length);
    setResultat(matches[randomIndex]);
  };

  return (
    <div style={{ maxWidth: 500, margin: "0 auto", fontFamily: "sans-serif" }}>
      <h2>Trouver mon activité</h2>
      <form onSubmit={handleSubmit}>
        <label>
          Énergie :
          <select value={energie} onChange={(e) => setEnergie(e.target.value)}>
            <option value="">Peu importe</option>
            <option value="calme">Calme</option>
            <option value="moderee">Modérée</option>
            <option value="adrenaline">Adrénaline</option>
          </select>
        </label>

        <br />

        <label>
          Mode :
          <select value={mode} onChange={(e) => setMode(e.target.value)}>
            <option value="">Peu importe</option>
            <option value="solo">Solo</option>
            <option value="equipe">En équipe</option>
          </select>
        </label>

        <br />

        <label>
          Lieu :
          <select value={lieu} onChange={(e) => setLieu(e.target.value)}>
            <option value="">Peu importe</option>
            <option value="interieur">Intérieur</option>
            <option value="exterieur">Extérieur</option>
          </select>
        </label>

        <br />

        <label>
          Budget :
          <select value={budget} onChange={(e) => setBudget(e.target.value)}>
            <option value="">Peu importe</option>
            <option value="gratuit">Gratuit</option>
            <option value="economique">Économique</option>
            <option value="nolimit">No limit</option>
          </select>
        </label>

        <br />

        <label>
          Durée :
          <select value={duree} onChange={(e) => setDuree(e.target.value)}>
            <option value="">Peu importe</option>
            <option value="rapide">Rapide (&lt; 1h30)</option>
            <option value="demi-journee">Demi-journée</option>
            <option value="journee">Journée</option>
          </select>
        </label>

        <br />
        <button type="submit">Trouver mon activité</button>
      </form>

      {erreur && (
        <p style={{ color: "tomato", marginTop: "1rem" }}>
          {erreur}
        </p>
      )}

      {resultat && (
        <div
          style={{
            marginTop: "1.5rem",
            padding: "1rem",
            border: "1px solid #ddd",
            borderRadius: 8,
          }}
        >
          <h3>
            {resultat.emoji} {resultat.nom}
          </h3>
          <p>{resultat.description}</p>
          <ul>
            <li>Énergie : {resultat.energie}</li>
            <li>Mode : {resultat.mode}</li>
            <li>Lieu : {resultat.lieu}</li>
            <li>Budget : {resultat.budget}</li>
            <li>Durée : {resultat.duree}</li>
          </ul>
        </div>
      )}
    </div>
  );
};

export default ActivityForm;