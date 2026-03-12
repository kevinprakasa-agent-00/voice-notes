# Voice Notes AI 🎙️

A mobile-first AI voice notes app that records, transcribes, and organizes your thoughts instantly.

## Features

- 🎙️ **One-tap recording** - Press and hold to record voice notes
- 🤖 **AI Transcription** - Automatically transcribes speech to text using OpenAI Whisper
- 🏷️ **Smart Tagging** - Auto-generates tags from your notes (work, personal, ideas, etc.)
- 🔍 **Full-text search** - Find any note instantly
- 💾 **Local storage** - All notes stored securely on your device
- 📱 **Mobile-native** - Built with React Native + Expo for iOS and Android

## Tech Stack

- **React Native** - Cross-platform mobile framework
- **Expo** - Development platform and build tools
- **TypeScript** - Type-safe development
- **expo-av** - Audio recording and playback
- **OpenAI Whisper API** - Speech-to-text transcription
- **AsyncStorage** - Local data persistence

## Getting Started

### Prerequisites

- Node.js 18+
- Expo CLI
- iOS Simulator (Mac) or Android Emulator
- OpenAI API key (for production transcription)

### Installation

```bash
# Clone the repository
git clone <repo-url>
cd voice-notes

# Install dependencies
npm install

# Start the development server
npx expo start
```

### Running the app

```bash
# iOS
npm run ios

# Android
npm run android

# Web
npm run web
```

## Configuration

### Setting up OpenAI Whisper (Production)

1. Get your API key from [OpenAI](https://platform.openai.com/api-keys)
2. Create a `.env` file:
```
OPENAI_API_KEY=your_api_key_here
```
3. Uncomment the `transcribeWithWhisper` method in `services/transcription.ts`
4. Update the `transcribe` method to use the real API

## Project Structure

```
voice-notes/
├── App.tsx                 # Main app component
├── services/
│   └── transcription.ts    # Transcription service
├── assets/                 # Images and icons
├── app.json               # Expo configuration
└── package.json
```

## MVP Features (Built)

- ✅ Voice recording with visual feedback
- ✅ Mock AI transcription (ready for Whisper integration)
- ✅ Note list with search
- ✅ Auto-tagging
- ✅ Delete notes
- ✅ Local persistence

## Roadmap

- [ ] Real Whisper API integration
- [ ] Home screen widget for quick capture
- [ ] Export to Notion/Obsidian
- [ ] Cloud sync
- [ ] Premium subscription ($4.99/mo)

## Monetization Strategy

- **Free**: 10 notes/month
- **Pro ($4.99/mo)**: Unlimited notes, cloud sync, export features
- **Target**: 500 paying users = $2,500 MRR

## License

MIT

---

Built with ❤️ by Ship It 🚀