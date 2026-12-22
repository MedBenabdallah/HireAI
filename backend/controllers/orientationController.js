import { generateContent } from "../config/gemini.js";

/**
 * POST /api/orientation/suggest
 * Suggère des pistes de carrière basées sur le profil
 */
export async function suggestOrientation(req, res, next) {
  try {
    const { studies, skills, interests, experiences } = req.body ?? {};

    if (![studies, skills, interests].every((value) => typeof value === "string" && value.trim())) {
      return res.status(400).json({
        error: "Études, compétences et intérêts requis",
      });
    }

    if (experiences != null && typeof experiences !== "string") {
      return res.status(400).json({ error: "Les expériences doivent être du texte" });
    }

    const prompt = `Tu es un expert en orientation professionnelle et carrière.
Analyse le profil suivant et suggère les meilleures pistes de carrière:

📚 Études: ${studies}
🛠️ Compétences: ${skills}
❤️ Intérêts: ${interests}
💼 Expériences: ${experiences || "Aucune expérience mentionnée"}

Fournis une réponse structurée en Markdown:

## 🎯 Analyse du Profil
[Résumé 2-3 phrases de la synthèse]

## 💼 Pistes de Carrière Recommandées

### 1. [Métier/Domaine]
- **Pourquoi**: [Justification selon le profil]
- **Compétences à renforcer**: [2-3 compétences clés]
- **Projets suggérés**: [1-2 petits projets ou stages]
- **Salaire estimé**: [Fourchette]

### 2. [Métier/Domaine]
[Même structure]

### 3. [Métier/Domaine]
[Même structure]

[Ajouter jusqu'à 6 pistes max]

## 📈 Plan d'Action
- Court terme (3-6 mois): [Action 1]
- Moyen terme (6-12 mois): [Action 2]
- Long terme (1-2 ans): [Action 3]

Réponds uniquement en français et en Markdown.`;

    const orientation = await generateContent(prompt);

    res.json({
      success: true,
      orientation,
    });
  } catch (error) {
    next(error);
  }
}

export default { suggestOrientation };
