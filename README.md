# Dictionary App

**Category**: Desktop (Electron)

A cross-platform desktop dictionary application with AI-powered definitions, examples, and learning features.

## Features (Planned)
- Offline dictionary with WordNet
- AI-generated usage examples
- Pronunciation with text-to-speech
- Word history and favorites
- Flashcard mode for learning
- Synonym/antonym explorer
- Dark/light theme support

## Tech Stack
- Electron + React
- Workers AI for examples and explanations
- SQLite for offline storage
- Web Speech API for TTS

## Getting Started

```bash
npm install
npm run dev        # Development mode
npm run build      # Build desktop app
```

## Downloads

Coming soon - releases for:
- Windows (.exe)
- macOS (.dmg)
- Linux (.AppImage, .deb)

## Project Structure

```
DA/
├── src/
│   ├── main.js         # Electron main process
│   └── renderer/       # React frontend
├── public/
├── electron-builder.json
└── package.json
```

## License

MIT
