# Truth or Dare Game

An adult-themed Truth or Dare game with spinning wheel mechanics and AI-powered question generation.

## Features

- 🎯 **Spinning Wheel**: Simple two-color wheel (Blue for Truth, Red for Dare)
- 🎮 **Multiple Difficulty Levels**: Beginner, Mild, Hot Sauce, and Kinky
- 👥 **Two Game Modes**: Two-player intimate mode and Group party mode
- 🤖 **AI-Powered Questions**: Never run out of questions with AI generation
- 💾 **Offline Support**: Works offline with pre-loaded questions
- 🔄 **Anti-Repetition**: Smart question tracking prevents repeats

## Difficulty Levels

- **Beginner**: Romantic, flirty, and sweet
- **Mild**: Sexual and intimate with explicit language
- **Hot Sauce**: Extremely explicit and graphic content
- **Kinky**: Hardcore BDSM and extreme fetishes

⚠️ **Content Warning**: This game contains extremely explicit adult content. Players must be 18+ years old.

## Setup

### Prerequisites

- Node.js 18+ and pnpm
- OpenAI API key (optional, for AI question generation)

### Installation

1. Install dependencies:
```bash
pnpm install
```

2. (Optional) Set up AI question generation:
   - Copy `.env.example` to `.env`
   - Add your OpenAI API key to `.env`:
   ```
   VITE_OPENAI_API_KEY=sk-your-api-key-here
   ```

3. Start the development server:
```bash
pnpm run dev
```

4. Build for production:
```bash
pnpm run build
```

## AI Question Generation

The game includes AI-powered question generation that:
- Automatically generates new questions when running low
- Matches the tone and explicitness of each difficulty level
- Ensures questions never repeat
- Works seamlessly with pre-loaded questions
- Falls back gracefully if API is unavailable

### How It Works

1. The game starts with 300+ pre-loaded questions
2. As you play, when available questions drop below 10, the AI generates 20 new questions in the background
3. AI-generated questions are mixed with pre-loaded ones for variety
4. The system tracks all used questions to prevent repetition

### API Key Setup

Get your OpenAI API key from [OpenAI Platform](https://platform.openai.com/api-keys) and add it to your `.env` file. The game works without an API key but will only use pre-loaded questions.

## Technology Stack

- **Frontend**: React + TypeScript
- **Styling**: Tailwind CSS + shadcn/ui
- **Build Tool**: Vite
- **AI**: OpenAI GPT-4o-mini

## Game Mechanics

1. Select difficulty level and player mode
2. Spin the wheel to get Truth or Dare
3. Answer the question or complete the dare
4. Timer tracks your response time
5. Questions never repeat until all are used

## License

This is an adult entertainment application. Use responsibly and ensure all players are consenting adults (18+).