import { randomUUID } from "node:crypto";
import { generateContent } from "../config/gemini.js";

/**
 * Stockage simple en mémoire pour les sessions interview
 * En production, utiliser une DB ou Redis
 */
const interviewSessions = new Map();

/**
 * POST /api/interview/start
 * Démarre une simulation d'entretien
 */
export async function startInterview(req, res, next) {
  try {
    const { position, studentProfile } = req.body ?? {};

    if (![position, studentProfile].every((value) => typeof value === "string" && value.trim())) {
      return res.status(400).json({
        error: "Position et profil étudiant requis",
      });
    }

    // Générer la première question
    const prompt = `Tu es un recruteur expérimenté.
Un candidat veut préparer un entretien pour le poste: "${position}".

Son profil: ${studentProfile}

Génère une première question d'entretien pertinente pour ce poste et profil.
La question doit être ouverte et permettre au candidat de montrer ses compétences.
Réponds uniquement par la question (pas de "Question 1:" ni numérotation).`;

    const firstQuestion = await generateContent(prompt);

    // Créer une session
    const sessionId = randomUUID();
    interviewSessions.set(sessionId, {
      position,
      studentProfile,
      questionCount: 1,
      history: [{ question: firstQuestion, answer: null, feedback: null }],
    });

    res.json({
      sessionId,
      questionNumber: 1,
      message: firstQuestion,
    });
  } catch (error) {
    next(error);
  }
}

/**
 * POST /api/interview/answer
 * Évalue la réponse et génère la question suivante
 */
export async function answerQuestion(req, res, next) {
  try {
    const { sessionId, studentAnswer, questionNumber } = req.body ?? {};

    if (![sessionId, studentAnswer].every((value) => typeof value === "string" && value.trim())) {
      return res.status(400).json({
        error: "Session ID et réponse requis",
      });
    }

    const session = interviewSessions.get(sessionId);
    if (!session) {
      return res.status(404).json({ error: "Session non trouvée" });
    }

    if (questionNumber !== session.questionCount) {
      return res.status(400).json({ error: "Numéro de question invalide" });
    }
    const currentQuestion = session.history[questionNumber - 1].question;

    // Évaluer la réponse
    const evaluationPrompt = `Tu es un recruteur expert.
Évalue la réponse suivante à cette question d'entretien pour un poste de "${session.position}".

Question: "${currentQuestion}"
Réponse du candidat: "${studentAnswer}"

Fournir un feedback structuré en Markdown:

## 💬 Analyse
[2-3 phrases sur la qualité générale]

## ✅ Points Forts
- [Force 1]
- [Force 2]

## 🔧 Points à Améliorer
- [Amélioration 1]
- [Amélioration 2]

## 💡 Exemple de Réponse Meilleure
[Exemple court et concis]

Réponds en français et en Markdown.`;

    const feedback = await generateContent(evaluationPrompt);

    // Générer la question suivante (max 5 questions)
    let nextQuestion = null;
    if (questionNumber < 5) {
      const nextPrompt = `Tu es un recruteur expérimenté.
Un candidat prépare un entretien pour le poste: "${session.position}".
Profil: ${session.studentProfile}

Les questions précédentes ont porté sur leur motivation et expérience.
Génère une nouvelle question pertinente (question ${questionNumber + 1}/5).
La question doit être progressive et approfondir les compétences.
Réponds uniquement par la question.`;

      nextQuestion = await generateContent(nextPrompt);
    }

    if (!interviewSessions.has(sessionId) || questionNumber !== session.questionCount) {
      return res.status(409).json({ error: "La réponse a déjà été traitée" });
    }

    if (nextQuestion) {
      session.questionCount = questionNumber + 1;
      session.history.push({
        question: nextQuestion,
        answer: null,
        feedback: null,
      });
    } else {
      interviewSessions.delete(sessionId);
    }

    res.json({
      feedback,
      questionNumber,
      ...(nextQuestion && {
        nextQuestion,
        questionNumber: questionNumber + 1,
      }),
      isComplete: questionNumber >= 5,
    });
  } catch (error) {
    next(error);
  }
}

export default { startInterview, answerQuestion };
