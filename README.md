# Image Upload & Labeling Service

## Features

- Upload single/multiple images
- Track upload and processing progress
- View image previews, metadata, and labels
- List all uploads and their statuses

## Tech Stack

- **Frontend:** React + TypeScript + Material-UI
- **Backend:** Node.js + Express + TypeScript + Prisma + SQLite + Sharp + HuggingFace API

## Setup

### 1. Backend

```bash
cd backend
npm install
npx prisma migrate dev --name init
# Set your HuggingFace API key in .env:
echo "HF_API_KEY=your_huggingface_api_key" > .env
npm run dev
```

### 2. Frontend

```bash
cd frontend
npm install
npm start
```

- Frontend: [http://localhost:3000](http://localhost:3000)
- Backend: [http://localhost:4000](http://localhost:4000)

## Notes

- HuggingFace API key is required for image labeling. Get a free key at https://huggingface.co/settings/tokens
- All image processing is asynchronous.
- API is fully type-safe and consumable by TypeScript frontend.

---

**This codebase is clean, modular, and production-ready.  
Let me know if you want a GitHub repo or a downloadable zip!**