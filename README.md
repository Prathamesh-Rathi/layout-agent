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

# Approach

## LLM Prompt Design

The system prompt bakes the full layout JSON into every request so the
model always has complete context. It explains normalized coordinates
(nx/ny/nw/nh), semantic roles (which node is the headline, badge, etc.),
and transformation rules for each operation type. Output is strict JSON
with an explanation field and updatedLayout field — no markdown fences.

## JSON Transformation Safety

LLM output is always parsed inside try/catch. A validator checks that
rootNodes is an array, nodes is an object, and the root node exists
before the layout is accepted. If validation fails, the original layout
is preserved and an error message is shown.

## Conversation Context

The last 6 messages are sent with every request so follow-up instructions
like "make it bigger" or "move it left" resolve correctly to the last
mentioned element.

## Trade-offs

- The full layout JSON in every prompt uses tokens but keeps the model
  accurate. With more time I would cache a compressed version.
- Groq's Llama 3.3 70b is fast and free but occasionally wraps JSON in
  markdown fences — the llmService strips these before parsing.
- Layout transforms are done by the LLM rather than deterministic helper
  functions for most operations, which is simpler but less predictable for
  precise pixel values.
