import React, { useState } from "react";
import { getOrientation } from "../services/api.js";
import MarkdownDisplay from "./MarkdownDisplay.jsx";

export default function CareerOrientation() {
  const [studies, setStudies] = useState("");
  const [skills, setSkills] = useState("");
  const [interests, setInterests] = useState("");
  const [experiences, setExperiences] = useState("");

  const [orientation, setOrientation] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!studies.trim() || !skills.trim() || !interests.trim()) {
      setError("Veuillez remplir études, compétences et intérêts");
      return;
    }

    setLoading(true);
    setError(null);
    setOrientation(null);

    try {
      const result = await getOrientation(studies, skills, interests, experiences);
      setOrientation(result.orientation);
    } catch (err) {
      setError(`Erreur: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <h2>🚀 Orientation Carrière</h2>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="studies" className="form-label">
            Vos études
          </label>
          <input
            id="studies"
            type="text"
            value={studies}
            onChange={(e) => setStudies(e.target.value)}
            placeholder="Ex: Licence Informatique, Master IA"
            disabled={loading}
            className="form-control"
          />
        </div>

        <div className="form-group">
          <label htmlFor="skills" className="form-label">
            Compétences principales
          </label>
          <textarea
            id="skills"
            value={skills}
            onChange={(e) => setSkills(e.target.value)}
            placeholder="Ex: Python, JavaScript, React, Machine Learning..."
            rows={3}
            disabled={loading}
            className="form-control"
          />
        </div>

        <div className="form-group">
          <label htmlFor="interests" className="form-label">
            Domaines d'intérêt
          </label>
          <textarea
            id="interests"
            value={interests}
            onChange={(e) => setInterests(e.target.value)}
            placeholder="Ex: IA, Startup, Impact social, Fintech..."
            rows={3}
            disabled={loading}
            className="form-control"
          />
        </div>

        <div className="form-group">
          <label htmlFor="experiences" className="form-label">
            Expériences (optionnel)
          </label>
          <textarea
            id="experiences"
            value={experiences}
            onChange={(e) => setExperiences(e.target.value)}
            placeholder="Stages, projets, bénévolat..."
            rows={3}
            disabled={loading}
            className="form-control"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="btn btn--primary btn--lg"
        >
          {loading ? "Analyse en cours..." : "Obtenir Suggestions"}
        </button>
      </form>

      {error && <div className="error-message">{error}</div>}

      {orientation && (
        <div className="results-section">
          <h3>📊 Suggestions Personnalisées</h3>
          <MarkdownDisplay content={orientation} />
        </div>
      )}
    </div>
  );
}
