import React, { useState } from "react";
import { analyzeCv, uploadCvPdf } from "../services/api.js";
import MarkdownDisplay from "./MarkdownDisplay.jsx";

export default function CVAnalyzer() {
  const [cvText, setCvText] = useState("");
  const [pdfFile, setPdfFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [analysis, setAnalysis] = useState(null);
  const [error, setError] = useState(null);
  const [extractedText, setExtractedText] = useState("");

  const handlePdfChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Validation
      if (file.type !== "application/pdf") {
        setError("Seuls les fichiers PDF sont acceptés");
        setPdfFile(null);
        return;
      }
      if (file.size > 5 * 1024 * 1024) {
        setError("Le fichier dépasse 5 MB");
        setPdfFile(null);
        return;
      }
      setPdfFile(file);
      setError(null);
    }
  };

  const handleAnalyzeText = async (e) => {
    e.preventDefault();
    if (!cvText.trim()) {
      setError("Veuillez entrer votre CV");
      return;
    }

    setLoading(true);
    setError(null);
    setAnalysis(null);

    try {
      const result = await analyzeCv(cvText);
      setAnalysis(result.analysis);
    } catch (err) {
      setError(`Erreur: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleUploadPdf = async (e) => {
    e.preventDefault();
    if (!pdfFile) {
      setError("Veuillez sélectionner un fichier PDF");
      return;
    }

    setLoading(true);
    setError(null);
    setAnalysis(null);
    setExtractedText("");

    try {
      const result = await uploadCvPdf(pdfFile);
      setAnalysis(result.analysis);
      setExtractedText(result.rawText);
      setCvText(result.rawText); // Remplir le textarea
    } catch (err) {
      setError(`Erreur: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <h2>📄 Analyseur de CV</h2>
      <p>Le texte du CV est transmis à Google Gemini pour générer l’analyse.</p>

      <div className="form-group">
        <h3>Option 1: Importer un PDF</h3>
        <form onSubmit={handleUploadPdf}>
          <input
            type="file"
            accept=".pdf"
            onChange={handlePdfChange}
            disabled={loading}
            className="form-control"
          />
          <button
            type="submit"
            disabled={loading || !pdfFile}
            className="btn btn--primary"
          >
            {loading ? "Analyse en cours..." : "Analyser le PDF"}
          </button>
        </form>
      </div>

      <div className="separator">ou</div>

      <div className="form-group">
        <h3>Option 2: Coller votre CV en texte</h3>
        <form onSubmit={handleAnalyzeText}>
          <textarea
            value={cvText}
            onChange={(e) => setCvText(e.target.value)}
            placeholder="Collez votre CV ici..."
            rows={8}
            disabled={loading}
            className="form-control"
          />
          <button
            type="submit"
            disabled={loading || !cvText.trim()}
            className="btn btn--primary"
          >
            {loading ? "Analyse en cours..." : "Analyser mon CV"}
          </button>
        </form>
      </div>

      {error && <div className="error-message">{error}</div>}

      {analysis && (
        <div className="results-section">
          <h3>📊 Résultats de l'analyse</h3>
          <MarkdownDisplay content={analysis} />
        </div>
      )}

      {extractedText && (
        <details className="extracted-text">
          <summary>Voir le texte extrait du PDF</summary>
          <pre>{extractedText}</pre>
        </details>
      )}
    </div>
  );
}
