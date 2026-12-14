# AI Fashion Designer – Text to Image

A modern GenAI fashion design web application powered by React.js, Tailwind CSS, Express.js, and Google Gemini.

## Project Structure

```
GenAI_Project/
├── client/                     # Frontend (React + Vite + Tailwind CSS)
│   ├── public/                 # Static assets
│   ├── src/
│   │   ├── assets/             # Fashion assets & icons
│   │   ├── components/         # Reusable UI components
│   │   ├── pages/              # Page views
│   │   ├── App.jsx             # Root React component
│   │   ├── index.css           # Tailwind CSS directives
│   │   └── main.jsx            # React entry point
│   ├── index.html              # HTML template
│   ├── package.json            # Frontend dependencies
│   ├── postcss.config.js       # PostCSS configuration
│   ├── tailwind.config.js      # Tailwind config with custom color palette
│   └── vite.config.js          # Vite config with backend API proxy
├── server/                     # Backend (Node.js + Express.js)
│   ├── controllers/            # Route controllers (designController.js)
│   ├── middleware/             # Error handling & 404 middleware
│   ├── routes/                 # API routes (designRoutes.js)
│   ├── services/               # Prompt enhancement & AI preparation
│   ├── .env.example            # Environment variables template
│   ├── package.json            # Backend dependencies
│   └── server.js               # Express server entry point
├── .gitignore                  # Git ignore rules
└── README.md                   # Project documentation
```

## Getting Started

### 1. Quick Start (Easiest Method)
You can launch both the backend and frontend with a single click using the launcher scripts in the root directory:
- Double-click **`run-all.bat`** (or run `.\run-all.bat` in your terminal) to start both Backend and Frontend.
- Or run them individually:
  - **`run-server.bat`** (Backend on `http://localhost:5000`)
  - **`run-client.bat`** (Frontend on `http://localhost:5173`)

### 2. Manual Terminal Commands
If running manually in PowerShell, ensure Node.js is active in your terminal session:

**Backend:**
```powershell
$env:Path += ";C:\Program Files\nodejs"
cd E:\GenAI_Project\server
npm run dev
```

**Frontend:**
```powershell
$env:Path += ";C:\Program Files\nodejs"
cd E:\GenAI_Project\client
npm run dev
```

### 3. Verify
- Open your browser to `http://localhost:5173`.
- You will see the AI Fashion Designer welcome screen displaying:
  - Custom color scheme: **Peach Puff** (`#FFDAB9`) and **Cinnabar** (`#EF3E36`)
  - Live backend connection status confirming communication with `http://localhost:5000/api/health`.
