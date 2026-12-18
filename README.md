# GenAI Fashion Studio
Text-to-image fashion design: React + Vite + Tailwind, Express, and Flask with Stable Diffusion 1.5.
No login or database (as in the project report).

## Run
1. In Google Colab or Kaggle (T4 GPU), run `ai/colab_server.py` and copy the `trycloudflare.com` URL it prints.
2. Backend: `cd server`, `npm install`, copy `.env.example` to `.env`, set `AI_SERVICE_URL`, then `npm run dev` (port 5000).
3. Frontend: `cd client`, `npm install`, `npm run dev`, then open http://localhost:5173.

On Windows, `run-all.bat` starts steps 2 and 3 after installation.

## Modules
- `client/src/components`: navigation, hero, categories, gallery, footer, Fashion Studio
- `server`: validation, prompt enhancement, AI server connection, error handling
- `ai`: model inference API

## API
- `GET /api/health`: backend status
- `POST /api/design/generate`: `description` (required, max 300 characters), `category`, `garmentType`, `style`, `fabric`, `occasion`, `color`
- `GET /api/model/health`: AI server status

There are no accounts or test credentials. The public tunnel is unauthenticated, so do not share its URL.
