# Sudoku Game — Vue 3 + TypeScript + Vite

An interactive Sudoku game built with Vue 3, TypeScript, and Vite.
Includes a scoring system, hints, auto-pause on tab change, and unit tests (composables, helpers, and components).

All core game logic is extracted into reusable composables:

**useSudokuGame** — manages grid generation, scoring, hints, and win logic

**useSudokuTimer** — manages timer with auto-pause when tab is inactive

**useSudokuStorage** — manages player's records

**scoreLogic.ts** — encapsulates scoring logic and cell-state transitions (Follows the Single Responsibility Principle (SRP) and keeps business logic isolated)


# Install dependencies
npm install

# Run dev server
npm run dev

# Run build
npm run build

# Run tests
npm run tests

# Run lint
npm run lint

# Run lint fix
npm run lint:fix
