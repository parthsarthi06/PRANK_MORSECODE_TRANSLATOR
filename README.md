# Morse Code Translator (MERN)

Lightweight English ⇄ Morse Code translator.

## Tech
- Backend: Node.js + Express
- Frontend: React

## Setup & Run
> Assumes you have Node.js installed.

### 1) Backend
```bash
cd server
npm install
npm run dev
```

### 2) Frontend
```bash
cd client
npm install
npm run dev
```

Open the frontend URL shown in terminal.

## API
- `POST /api/morse/encode` { text: string } -> { morse: string }
- `POST /api/morse/decode` { morse: string } -> { text: string }

