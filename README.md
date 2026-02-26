# Talesync – Every Voice Matters

Production-ready starter blueprint for a **100% free-tier** memory preservation platform for elderly users.

## 1) Project setup

```bash
# from repo root
cd backend && npm install
cd ../frontend && npm install
```

### Environment files

Create `backend/.env`:

```env
PORT=8080
MONGODB_URI=mongodb+srv://<user>:<pass>@cluster.mongodb.net/talesync
JWT_SECRET=<long-random-secret>
FIREBASE_PROJECT_ID=<firebase-project-id>
FIREBASE_CLIENT_EMAIL=<service-account-email>
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
FIREBASE_STORAGE_BUCKET=<project-id>.appspot.com
```

Create `frontend/.env`:

```env
VITE_API_URL=http://localhost:8080/api
```

## 2) Folder structure

```text
backend/
  scripts/transcribe.py
  src/
    app.js
    server.js
    config/{db.js,env.js,firebase.js}
    middleware/auth.js
    models/{User.js,Memory.js}
    routes/{authRoutes.js,memoryRoutes.js}
    services/{transcriptionService.js,entityService.js,memoryChainService.js,storageService.js}
frontend/
  src/
    api/client.js
    context/AuthContext.jsx
    hooks/useRecorder.js
    components/{Waveform.jsx,MemoryCard.jsx}
    pages/{AuthPage,DashboardPage,RecordPage,LifeStoryPage,MemoryChainPage}.jsx
```

## 3) API design

### Auth
- `POST /api/auth/signup`
- `POST /api/auth/login`

### Memories
- `POST /api/memories` (multipart: `audio`, `title`) → upload, transcribe, NER, chain linking.
- `GET /api/memories` → list current user memories.
- `GET /api/memories/chain/:id` → memory + related memories network.

## 4) MongoDB schema

### User
- `name`
- `email` (unique)
- `passwordHash`

### Memory
- `userId`
- `topic`
- `title`
- `audioUrl`
- `transcript`
- `entities.people[]`
- `entities.places[]`
- `entities.dates[]`
- `relatedMemoryIds[]`

## 5) Whisper integration (fully open-source)

- Backend calls Python script `backend/scripts/transcribe.py`.
- Script uses `openai-whisper` local model (`base` by default).
- No paid speech API needed.

Install once:

```bash
pip install openai-whisper torch spacy
python -m spacy download en_core_web_sm
```

## 6) spaCy NER setup

- Uses open-source `spaCy` with `en_core_web_sm` model (free).
- Extracts People, Places, and Dates entities.

## 7) React component architecture

- **Senior-first UI**: large fonts, high contrast, simplified routes.
- Dedicated pages:
  - Login/Signup
  - Dashboard
  - Record Memory
  - Digital Life Story
  - Memory Chain View
- Recording pipeline:
  1. `useRecorder` hook wraps `MediaRecorder`
  2. `Waveform` animates while recording
  3. Blob sent via multipart request
  4. UI statuses: **Recording… / Saving… / Completed.**

## 8) End-to-end workflow mapping

1. User authenticates (JWT).
2. User records memory in browser.
3. Audio uploads to Firebase Storage.
4. Backend transcribes with Whisper.
5. Backend extracts entities with spaCy NER.
6. Memory persisted to MongoDB Atlas.
7. Similar memories linked into memory chain.
8. Frontend renders life story and chain network.

## 9) Deployment (Vercel free tier)

### Backend
- Option A (recommended free): deploy Express API to Render/Railway free tier.
- Option B: Vercel Serverless functions (requires adapting Express routes).

### Frontend
1. Push repository to GitHub.
2. Import `frontend` folder in Vercel.
3. Set env `VITE_API_URL` to deployed API URL.
4. Deploy.

## 10) Security checklist

- JWT-auth middleware on memory routes.
- Passwords hashed with `bcryptjs`.
- File upload size limit enforced by Multer.
- Secrets in env vars only.
- CORS enabled (lock to frontend domain in production).

## 11) Run locally

```bash
cd backend && npm run dev
cd frontend && npm run dev
```

This starter is intentionally practical: you can run it today, then iterate with optional features like avatar storytelling or graph visualizations.
