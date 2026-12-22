const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:3000/api"
).replace(/\/+$/, "");

/**
 * Service API centralisé pour HireAI
 */

// ==================== CV ====================

/**
 * Analyse un CV en texte brut
 */
export async function analyzeCv(cvText) {
  const response = await fetch(`${API_BASE_URL}/cv/analyze`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ cvText }),
  });

  if (!response.ok) {
    const data = await response.json();
    throw new Error(data.error || "Erreur lors de l'analyse");
  }

  return await response.json();
}

/**
 * Upload et analyse un CV en PDF
 */
export async function uploadCvPdf(file) {
  const formData = new FormData();
  formData.append("cv", file);

  const response = await fetch(`${API_BASE_URL}/cv/upload-pdf`, {
    method: "POST",
    body: formData,
  });

  if (!response.ok) {
    const data = await response.json();
    throw new Error(data.error || "Erreur lors de l'upload");
  }

  return await response.json();
}

// ==================== INTERVIEW ====================

/**
 * Démarre une simulation d'entretien
 */
export async function startInterview(position, studentProfile) {
  const response = await fetch(`${API_BASE_URL}/interview/start`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      position,
      studentProfile,
    }),
  });

  if (!response.ok) {
    const data = await response.json();
    throw new Error(data.error || "Erreur lors du démarrage");
  }

  return await response.json();
}

/**
 * Envoie une réponse et reçoit feedback + question suivante
 */
export async function answerQuestion(
  sessionId,
  studentAnswer,
  questionNumber
) {
  const response = await fetch(`${API_BASE_URL}/interview/answer`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      sessionId,
      studentAnswer,
      questionNumber,
    }),
  });

  if (!response.ok) {
    const data = await response.json();
    throw new Error(data.error || "Erreur lors de la réponse");
  }

  return await response.json();
}

// ==================== ORIENTATION ====================

/**
 * Obtient des suggestions d'orientation carrière
 */
export async function getOrientation(studies, skills, interests, experiences) {
  const response = await fetch(`${API_BASE_URL}/orientation/suggest`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      studies,
      skills,
      interests,
      experiences: experiences || "",
    }),
  });

  if (!response.ok) {
    const data = await response.json();
    throw new Error(data.error || "Erreur lors de l'orientation");
  }

  return await response.json();
}

export default {
  analyzeCv,
  uploadCvPdf,
  startInterview,
  answerQuestion,
  getOrientation,
};
