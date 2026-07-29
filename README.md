# AI-Integrated Resume Builder & Analyzer

MERN stack app that lets users build a resume via a step-by-step wizard, see a live preview,
and get AI-powered feedback (score, section-level rewrites, missing keywords) via Gemini or OpenAI.

## Structure

```
ai-resume-builder/
├── backend/          Express + Mongoose API, AI integration
│   ├── config/db.js
│   ├── models/Resume.js
│   ├── controllers/resumeController.js
│   ├── routes/resumeRoutes.js
│   ├── middleware/errorHandler.js
│   ├── utils/aiService.js     <- Gemini/OpenAI provider abstraction
│   └── server.js
└── frontend/         React + Tailwind CSS
    └── src/
        ├── context/ResumeContext.jsx    <- global form + AI state
        ├── hooks/useResumeAnalysis.js
        ├── api/resumeApi.js
        └── components/
            ├── Wizard/       (PersonalInfo, Experience, Education, Skills)
            ├── Preview/      (live resume preview)
            ├── Feedback/     (AI score + keywords panel)
            └── Layout/       (split-screen dashboard)
```

## Setup

### 1. Backend

```bash
cd backend
cp .env.example .env       # fill in MONGO_URI + GEMINI_API_KEY (or OPENAI_API_KEY)
npm install
npm run dev                # http://localhost:5000
```

### 2. Frontend

```bash
cd frontend
cp .env.example .env
npm install
npm start                  # http://localhost:3000
```

Or from the repo root, run both concurrently:

```bash
npm run install:all
npm run dev
```

## AI Provider

Set `AI_PROVIDER=gemini` or `AI_PROVIDER=openai` in `backend/.env`. The `utils/aiService.js`
module abstracts both SDKs behind a single `analyzeResumeWithAI()` function, so switching
providers requires no controller changes — just an env var and the matching API key.

## API

`POST /api/resumes/analyze`
Body: full resume JSON (see `models/Resume.js` shape) **or** `{ "resumeId": "<id>" }`.
Response:
```json
{
  "success": true,
  "data": {
    "overallScore": 78,
    "improvements": [
      { "section": "experience", "originalText": "...", "suggestedText": "...", "reason": "..." }
    ],
    "missingKeywords": ["CI/CD", "TypeScript", "System Design"]
  }
}
```

## Next Steps (not included, by design, to keep this foundation lean)
- Auth (JWT) + per-user resume ownership on the `user` field already present in the schema
- PDF export of the live preview
- Persist wizard drafts to `/api/resumes` (PUT) on debounce for autosave
