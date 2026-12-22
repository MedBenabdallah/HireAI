import React, { useState } from "react";
import { startInterview, answerQuestion } from "../services/api.js";
import MarkdownDisplay from "./MarkdownDisplay.jsx";

export default function InterviewSimulator() {
  const [setupMode, setSetupMode] = useState(true);
  const [position, setPosition] = useState("");
  const [studentProfile, setStudentProfile] = useState("");

  const [sessionId, setSessionId] = useState(null);
  const [currentQuestion, setCurrentQuestion] = useState("");
  const [studentAnswer, setStudentAnswer] = useState("");
  const [feedback, setFeedback] = useState(null);
  const [questionNumber, setQuestionNumber] = useState(1);
  const [nextQuestion, setNextQuestion] = useState(null);
  const [isComplete, setIsComplete] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleStart = async (e) => {
    e.preventDefault();
    if (!position.trim() || !studentProfile.trim()) {
      setError("Veuillez remplir tous les champs");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const result = await startInterview(position, studentProfile);
      setSessionId(result.sessionId);
      setCurrentQuestion(result.message);
      setQuestionNumber(1);
      setSetupMode(false);
      setStudentAnswer("");
      setFeedback(null);
      setIsComplete(false);
    } catch (err) {
      setError(`Erreur: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitAnswer = async (e) => {
    e.preventDefault();
    if (!studentAnswer.trim()) {
      setError("Veuillez entrer votre réponse");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const result = await answerQuestion(
        sessionId,
        studentAnswer,
        questionNumber
      );

      setFeedback(result.feedback);

      if (result.nextQuestion) {
        setNextQuestion(result.nextQuestion);
        setQuestionNumber(result.questionNumber);
      } else {
        setIsComplete(true);
      }
    } catch (err) {
      setError(`Erreur: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleContinue = () => {
    setCurrentQuestion(nextQuestion);
    setStudentAnswer("");
    setFeedback(null);
    setNextQuestion(null);
  };

  const handleRestart = () => {
    setSetupMode(true);
    setPosition("");
    setStudentProfile("");
    setSessionId(null);
    setCurrentQuestion("");
    setStudentAnswer("");
    setFeedback(null);
    setQuestionNumber(1);
    setNextQuestion(null);
    setIsComplete(false);
    setError(null);
  };

  return (
    <div className="card">
      <h2>🎤 Simulateur d'Entretien</h2>

      {setupMode ? (
        <form onSubmit={handleStart}>
          <div className="form-group">
            <label htmlFor="position" className="form-label">
              Poste visé
            </label>
            <input
              id="position"
              type="text"
              value={position}
              onChange={(e) => setPosition(e.target.value)}
              placeholder="Ex: Développeur Web Junior"
              disabled={loading}
              className="form-control"
            />
          </div>

          <div className="form-group">
            <label htmlFor="profile" className="form-label">
              Décrivez votre profil
            </label>
            <textarea
              id="profile"
              value={studentProfile}
              onChange={(e) => setStudentProfile(e.target.value)}
              placeholder="Études, expériences, compétences..."
              rows={6}
              disabled={loading}
              className="form-control"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn btn--primary btn--lg"
          >
            {loading ? "Préparation..." : "Commencer l'Entretien"}
          </button>
        </form>
      ) : (
        <div>
          <div className="interview-progress">
            Question {questionNumber} / 5
          </div>

          <div className="question-container">
            <h3>🤔 Question {questionNumber}</h3>
            <div className="question-text">{currentQuestion}</div>
          </div>

          {!feedback ? (
            <form onSubmit={handleSubmitAnswer}>
              <div className="form-group">
                <label htmlFor="answer" className="form-label">
                  Votre réponse
                </label>
                <textarea
                  id="answer"
                  value={studentAnswer}
                  onChange={(e) => setStudentAnswer(e.target.value)}
                  placeholder="Écrivez votre réponse..."
                  rows={6}
                  disabled={loading}
                  className="form-control"
                />
              </div>

              <button
                type="submit"
                disabled={loading || !studentAnswer.trim()}
                className="btn btn--primary"
              >
                {loading ? "Évaluation..." : "Envoyer ma Réponse"}
              </button>
            </form>
          ) : (
            <div>
              <div className="feedback-section">
                <h3>📝 Feedback</h3>
                <MarkdownDisplay content={feedback} />
              </div>

              {isComplete ? (
                <div className="completion-message">
                  <h3>✅ Entretien Terminé!</h3>
                  <p>Vous avez répondu à 5 questions.</p>
                  <button
                    onClick={handleRestart}
                    className="btn btn--primary"
                  >
                    Relancer un Entretien
                  </button>
                </div>
              ) : nextQuestion ? (
                <button
                  onClick={handleContinue}
                  className="btn btn--primary"
                  disabled={loading}
                >
                  Question Suivante
                </button>
              ) : null}
            </div>
          )}
        </div>
      )}

      {error && <div className="error-message">{error}</div>}
    </div>
  );
}
