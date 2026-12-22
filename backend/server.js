import "dotenv/config";
import express from "express";
import cors from "cors";
import multer from "multer";
import cvRoutes from "./routes/cvRoutes.js";
import interviewRoutes from "./routes/interviewRoutes.js";
import orientationRoutes from "./routes/orientationRoutes.js";

const app = express();
const HOST = process.env.HOST || "127.0.0.1";
const PORT = Number(process.env.PORT || 3000);
const FRONTEND_URL = process.env.FRONTEND_URL || "http://localhost:5173";

app.disable("x-powered-by");
app.use(cors({ origin: FRONTEND_URL }));
app.use(express.json());
app.use("/api", (req, res, next) => {
  res.set("Cache-Control", "no-store");
  next();
});

app.use("/api/cv", cvRoutes);
app.use("/api/interview", interviewRoutes);
app.use("/api/orientation", orientationRoutes);

app.get("/health", (req, res) => {
  res.json({ status: "Backend running ✅" });
});

app.use((req, res) => {
  res.status(404).json({ error: "Route non trouvée" });
});

app.use((error, req, res, next) => {
  if (res.headersSent) {
    return next(error);
  }

  const requestErrors = {
    400: "Requête invalide",
    413: "La requête dépasse la taille autorisée",
    415: "Format de fichier non pris en charge",
  };
  if (error instanceof multer.MulterError) {
    const status = error.code === "LIMIT_FILE_SIZE" ? 413 : 400;
    return res.status(status).json({ error: requestErrors[status] });
  }
  if (Object.hasOwn(requestErrors, error.status)) {
    return res.status(error.status).json({ error: requestErrors[error.status] });
  }
  if (error.status === 502) {
    return res.status(502).json({ error: "La génération Gemini a échoué" });
  }

  console.error("Une erreur interne est survenue dans l’API HireAI");
  res.status(500).json({ error: "Erreur interne du serveur" });
});

const server = app.listen(PORT, HOST, () => {
  console.info(`API HireAI disponible sur http://${HOST}:${server.address().port}`);
});
