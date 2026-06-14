# 90Mins - World Cup 2026 Live Score

A modern, hyper-focused Football Live Score Web Application dedicated to FIFA World Cup 2026. Built with Next.js, Tailwind CSS, and TypeScript.

## Features

### Core Features
- **Dashboard / Matchday View**: Clean daily timeline of matches with live status indicators
- **Match Details**: Scores, scorers, live stats (possession, shots, fouls, corners, xG)
- **Lineups**: Tactical formation visualization and substitutes
- **Standings**: Live-updated tables for all 12 groups
- **Team Profiles**: Squad lists, current form, and schedules
- **Player Profiles**: Basic stats (goals, assists, minutes, cards)

### Special Features
- **Virtual Live Engine**: Mock data generator to simulate live matches in real-time
- **Bracket Predictor**: Interactive tree for knockout stage predictions
- **Dark Mode First**: Premium dark interface with neon accents for live events
- **Local Storage**: Persist user settings (favorite teams, predictions)

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS with dark mode
- **UI Components**: Lucide Icons
- **State Management**: Zustand
- **Language**: TypeScript
- **Data**: Mock JSON structure (easily swappable with real APIs)

## Getting Started

### Local Development

1. **Clone the repository**:
   ```bash
   git clone https://github.com/tarikhusejdic/90Mins.git
   cd 90Mins
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Run development server**:
   ```bash
   npm run dev
   ```

4. **Open in browser**:
   Navigate to `http://localhost:3000`

### Commands

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint
- `npm run format` - Format code with Prettier

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
├── components/             # Reusable UI components
├── data/                   # Mock data (wm2026.json)
├── types/                  # TypeScript type definitions
├── store/                  # Zustand store
├── hooks/                  # Custom React hooks
├── lib/                    # Utility functions
└── utils/                  # Helper functions
```

## Data Schema

The application uses a comprehensive mock data structure in `src/data/wm2026.json`:

- **Teams**: All 32 World Cup teams with squad info
- **Matches**: Complete schedule from Group Stage to Final
- **Groups**: 12 groups of 4 teams
- **Players**: Basic player stats and info

This structure is designed to be easily replaced with real API data (API-Football, Sportsmonks, etc.).

## Development Notes

- All components are strictly typed with TypeScript
- Dark theme is the default (deep blues/blacks with neon accents)
- Mock data generator can be toggled to simulate live matches
- Local storage persists user preferences and bracket predictions
- Smooth transitions and instant tab switching optimized for performance

## License

MIT

## Author

Tarik Husejdic
