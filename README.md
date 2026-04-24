# CertPrep — AWS Cloud Practitioner Practice Platform

A local exam prep platform for the AWS Certified Cloud Practitioner (CLF-C02) certification. Timed sessions, bilingual questions (EN/FR), flagging, progress history, and full answer review.

## Features

- **1 100+ questions** réparties sur 23 séries d'examens
- **Bilingue** — questions disponibles en anglais et en français
- **Timer** proportionnel à la longueur de la session
- **Navigation** — barre latérale pour sauter d'une question à l'autre, marquer les questions
- **Multi-réponse** — gestion des questions "Choisir DEUX réponses"
- **Historique** — base SQLite qui enregistre chaque session (score, mode, langue, durée)
- **Révision complète** — détail de chaque réponse après soumission, avec filtre par incorrectes / marquées / ignorées
- **Raccourcis clavier** — `1–5` pour sélectionner, `N`/`P` pour naviguer, `F` pour marquer
- **Thème clair / sombre**

## Structure du projet

```
quiz-platform/
├── backend/
│   ├── server.js        # Serveur Express — API REST
│   ├── parser.js        # Parseur des fichiers Markdown
│   ├── db.js            # Base SQLite (créée automatiquement)
│   ├── translate.js     # Script de traduction via l'API Anthropic
│   └── package.json
├── practice-exam/       # 46 fichiers Markdown (23 EN + 23 FR)
│   ├── practice-exam-1.md
│   ├── practice-exam-1-fr.md
│   └── ...
├── public/
│   └── index.html       # Frontend — application SPA complète
├── Dockerfile
└── README.md
```

## Lancement local

### Prérequis

- [Node.js](https://nodejs.org/) 18 ou supérieur

### Installation

```bash
cd backend
npm install
npm start
```

L'application est disponible sur [http://localhost:3000](http://localhost:3000).

La base de données `quiz.db` est créée automatiquement au premier lancement dans `backend/`.

### Développement (rechargement automatique)

```bash
npm run dev
```

## Docker

### Build

```bash
docker build -t certprep .
```

### Run

```bash
docker run -d \
  -p 3000:3000 \
  -v certprep-data:/data \
  --name certprep \
  certprep
```

L'option `-v certprep-data:/data` persiste l'historique des sessions entre les redémarrages du conteneur.

L'application est disponible sur [http://localhost:3000](http://localhost:3000).

### Arrêt et suppression

```bash
docker stop certprep
docker rm certprep
```

Pour supprimer aussi les données :

```bash
docker volume rm certprep-data
```


