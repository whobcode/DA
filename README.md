# Dictionary App (DA)

A clean dictionary on Cloudflare Workers (TypeScript + Hono). Definitions, pronunciation (with audio),
synonyms/antonyms from the free dictionaryapi.dev, plus AI-generated example sentences and a mnemonic
via Workers AI. Originally specced as an Electron app — rebuilt on the Cloudflare stack.

## Features
- Word lookup with phonetics, audio, parts of speech, definitions + examples, synonyms
- "✨ AI examples & mnemonic" powered by Workers AI (Llama 3.1)

## Run
```bash
npm install
npm run dev
```

## Deploy
```bash
npm run deploy
```

## API
- `GET /api/define?word=serendipity` → structured definition
- `GET /api/usage?word=serendipity`  → AI examples + mnemonic (markdown)

## Stack
Cloudflare Workers · Hono · Workers AI · dictionaryapi.dev (no API key required)
