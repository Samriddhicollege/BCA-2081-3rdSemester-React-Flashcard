# Flashcard Game

A fun and engaging memory card matching game built with React and Vite. Test your memory skills by matching pairs of fruit cards across multiple difficulty levels!

## Features

- **Multiple Difficulty Levels**: From Beginner (2 pairs) to Mythic (12 pairs)
- **Progressive Unlocking**: Unlock higher levels by completing previous ones
- **Timer Challenge**: Beat the clock to complete each level
- **Sound Effects**: Audio feedback for matches and game events
- **Responsive Design**: Play on desktop or mobile devices
- **Smooth Animations**: Enjoy fluid card flipping animations

## Technologies Used

- **React 19**: Modern React with hooks for state management
- **Vite**: Fast build tool and development server
- **React Router DOM**: For potential future navigation features
- **ESLint**: Code linting and quality assurance

## Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd flashcards-game
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:5173`

## Available Scripts

- `npm run dev` - Start the development server
- `npm run build` - Build the project for production
- `npm run preview` - Preview the production build locally
- `npm run lint` - Run ESLint for code quality checks

## Game Rules

1. Select a difficulty level to start
2. Click on cards to flip them and reveal the fruit icons
3. Find matching pairs by remembering card positions
4. Complete the level before time runs out
5. Unlock the next level upon successful completion

## Project Structure

```
src/
├── components/
│   ├── Card.jsx          # Individual card component
│   ├── GameGrid.jsx      # Grid layout for cards
│   └── LevelSelector.jsx # Level selection interface
├── hooks/
│   └── useGameLogic.js   # Game state and logic management
├── utils/
│   └── soundUtils.js     # Sound effect management
├── assets/               # Game assets (fruit icons)
├── App.jsx               # Main application component
└── main.jsx              # Application entry point
```

## Contributing

Feel free to submit issues and enhancement requests!

## License

This project is private and for personal use.
