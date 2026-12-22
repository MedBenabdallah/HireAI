import { extractTextFromPdf } from "../utils/pdfParser.js";
import { generateContent } from "../config/gemini.js";

/**
 * POST /api/cv/upload-pdf
 * Upload et analyse un CV en PDF
 */
export async function uploadCvPdf(req, res, next) {
  try {
    // Vérifier présence du fichier
    if (!req.file) {
      return res.status(400).json({ error: "Aucun fichier fourni" });
    }

    // Extraire le texte du PDF
    let cvText;
    try {
      cvText = await extractTextFromPdf(req.file.buffer);
    } catch {
      return res.status(400).json({ error: "PDF illisible ou supérieur à 20 pages" });
    }

    if (cvText.length < 50) {
      return res.status(400).json({
        error: "Impossible d'extraire du texte du PDF. Vérifiez le format.",
      });
    }

    // Analyser avec Gemini
    const prompt = `Tu es un expert en recrutement et ATS (Applicant Tracking System).
Analyse le CV suivant en détail et fournis une réponse en Markdown:

CV:
${cvText}

Structure ta réponse ainsi:

## 📋 Résumé du Profil
[Résumé rapide de 3-4 phrases]

## 💼 Expériences Principales
[Liste les 3-5 expériences clés avec contexte]

## 🛠️ Compétences
- Techniques: [liste]
- Soft skills: [liste]

## ⚠️ Problèmes Détectés (Top 5)
1. [Problème avec impact]
2. ...

## ✅ Recommandations ATS-Friendly
- [Conseil 1]
- [Conseil 2]
- ...

## 🎯 CV Amélioré (Structure Proposée)
[Fournir un exemple de structure réorganisée]

Réponds uniquement en français et en Markdown.`;

    const analysis = await generateContent(prompt);

    res.json({
      success: true,
      rawText: cvText,
      fileSize: cvText.length,
      analysis,
    });
  } catch (error) {
    next(error);
  }
}

export default { uploadCvPdf };
