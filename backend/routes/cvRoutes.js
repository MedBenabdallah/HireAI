import express from "express";
import multer from "multer";
import { analyzeCv } from "../controllers/cvController.js";
import { uploadCvPdf } from "../controllers/cvPdfController.js";

const router = express.Router();

// Configurer Multer pour upload PDF
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 5 * 1024 * 1024,
    fields: 0,
    files: 1,
  },
  fileFilter: (req, file, cb) => {
    if (file.mimetype !== "application/pdf") {
      return cb(Object.assign(new Error("Le fichier doit être un PDF"), { status: 415 }));
    }
    cb(null, true);
  },
});

// POST /api/cv/analyze - Analyse CV texte
router.post("/analyze", analyzeCv);

// POST /api/cv/upload-pdf - Upload et analyse PDF
router.post("/upload-pdf", upload.single("cv"), uploadCvPdf);

export default router;
