# Layout Agent

A chat-based AI layout editor. Describe changes in plain English and watch
the design update instantly.

## Tech Stack

- Frontend: React + Vite
- Backend: Node.js + Express
- AI: Groq API (Llama 3.3 70b)

## Setup

### 1. Clone and install

cd client && npm install
cd ../server && npm install

### 2. Add your Groq API key

Open server/services/llmService.js and replace:
  apiKey: 'YOUR_GROQ_API_KEY_HERE'
with your real key from https://console.groq.com

### 3. Run

Terminal 1 — backend:
  cd server && node index.js

Terminal 2 — frontend:
  cd client && npm run dev

Open http://localhost:5173

## Example prompts

- "Convert to 9:16"
- "Move the headline to the top"
- "Make the discount badge bigger"
- "Change the headline color to gold"
- "Center the product"
- "Make it smaller" (follow-up — understands context)

## Project structure

layout-agent/
├── client/src/
│   ├── components/   ChatWindow, ChatInput, WireframePreview, JsonViewer
│   ├── hooks/        useLayoutAgent (state logic)
│   ├── utils/        api.js (HTTP calls)
│   └── data/         initialLayout.json
└── server/
    ├── routes/       chat.js (POST /api/chat)
    ├── services/     llmService.js, layoutTransforms.js
    ├── prompts/      systemPrompt.js
    └── utils/        jsonValidator.js