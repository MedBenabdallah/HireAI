import { generateContent } from "../config/gemini.js";

/**
 * POST /api/cv/analyze
 * Analyse un CV fourni en texte brut
 */
export async function analyzeCv(req, res, next) {
  try {
    const { cvText } = req.body ?? {};

    if (typeof cvText !== "string" || cvText.trim().length < 50) {
      return res
        .status(400)
        .json({ error: "Le texte du CV est trop court ou vide" });
    }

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

    res.json({ success: true, analysis });
  } catch (error) {
    next(error);
  }
}

export default { analyzeCv };
