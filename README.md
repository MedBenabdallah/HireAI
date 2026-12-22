# HireAI

HireAI aide les étudiants à préparer leurs candidatures de stage. Depuis une interface en français, ils peuvent analyser leur CV, s’entraîner à un entretien écrit et explorer des pistes de carrière.

<!-- Ajouter une capture ou un GIF réalisé avec un CV et un profil fictifs. -->

## Fonctionnalités

- **Analyse de CV** depuis un PDF ou du texte collé, avec résumé, compétences et recommandations pour les outils de suivi des candidatures (ATS).
- **Simulation d’entretien écrit** en cinq questions pour un poste donné, avec un retour après chaque réponse.
- **Orientation professionnelle** à partir des études, compétences et centres d’intérêt.

## Architecture

```text
frontend/      React, JavaScript et Vite
backend/       API REST Express sur Node.js
  routes/      Points d’entrée HTTP et réception des PDF
  controllers/ Analyse, entretien et orientation
  utils/       Extraction locale du texte PDF avec unpdf
  config/      Client Google Gen AI
```

Le navigateur appelle l’API Express, qui envoie à Gemini les textes utiles à chaque fonctionnalité. Les sessions d’entretien résident en mémoire et disparaissent au redémarrage du serveur.

## Démarrage local

Installez Node.js 24 LTS et créez une [clé API Google AI Studio](https://aistudio.google.com/api-keys). Exécutez les deux blocs depuis la racine du dépôt, dans deux terminaux PowerShell différents.

**Terminal 1 · API**

```powershell
Set-Location backend
npm.cmd ci
Copy-Item .env.example .env
notepad .env
# Renseignez GEMINI_API_KEY et enregistrez, puis démarrez le serveur.
npm.cmd run dev
```

**Terminal 2 · Interface**

```powershell
Set-Location frontend
npm.cmd ci
npm.cmd run dev
```

Ouvrez [http://localhost:5173](http://localhost:5173). Pour un premier essai, collez un CV fictif d’au moins 50 caractères ou chargez un PDF contenant du texte sélectionnable (5 Mo et 20 pages maximum). Les PDF numérisés nécessitent un OCR en amont.

L’API répond à `GET http://127.0.0.1:3000/health`. Pour construire le frontend, lancez `npm.cmd run build` dans `frontend/`. Si vous changez le port de l’API, copiez `frontend/.env.example` vers `frontend/.env` et adaptez `VITE_API_BASE_URL` avant le démarrage.

## Données

Le texte du CV, le profil et les réponses nécessaires à l’analyse sont transmis à Google Gemini. Testez avec des données fictives ou anonymisées. L’API écoute en local par défaut. Un déploiement public nécessite des contrôles d’accès et des limites de débit.
