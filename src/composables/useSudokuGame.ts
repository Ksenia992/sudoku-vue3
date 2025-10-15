import { ref, computed } from 'vue';
import { getSudoku } from 'sudoku-gen';
import { SudokuRanks } from '@/types';
import type { Cell, CellValue } from '@/types';
import { useSudokuTimer } from '@/composables/useSudokuTimer';
import { useSudokuStorage } from '@/composables/useSudokuStorage';
import { scoreLogic } from '@/helpers/scoreLogic';

// --- Constants ------------------------------------------------------

const MAX_HINTS = 10;

const VISIBLE_RANGE: Record<SudokuRanks, { min: number; max: number }> = {
  [SudokuRanks.BEGINNER]: { min: 36, max: 40 },
  [SudokuRanks.INTERMEDIATE]: { min: 32, max: 36 },
  [SudokuRanks.HARD]: { min: 28, max: 32 },
  [SudokuRanks.EXPERT]: { min: 24, max: 28 },
};

// --- Shared state ---------------------------------------------------

const grid = ref<Cell[]>([]);
const solution = ref<(number | null)[]>([]);
const rank = ref<SudokuRanks>(SudokuRanks.BEGINNER);

const hintsUsed = ref(0);
const gameScore = ref(0);
const finalScore = ref<number | null>(null);
const correctSet = ref<Set<number>>(new Set());

const { handleCorrectInput, handleIncorrectInput, resetCellState } = scoreLogic(
  gameScore,
  correctSet
);

let initialized = false;
let timer: ReturnType<typeof useSudokuTimer>;
let storage: ReturnType<typeof useSudokuStorage>;

const totalScore = computed((): number => finalScore.value ?? gameScore.value);
const isGameWon = computed(
  (): boolean =>
    grid.value.length > 0 && grid.value.every((cell, i) => cell.value === solution.value[i])
);

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i]!, copy[j]!] = [copy[j]!, copy[i]!];
  }
  return copy;
}

// --- Main composable ------------------------------------------------

export function useSudokuGame() {
  if (!initialized) {
    timer = useSudokuTimer();
    storage = useSudokuStorage();
    initialized = true;
  }

  const { seconds, start: startTimer, stop: stopTimer, reset: resetTimer } = timer;
  const { saveRecord } = storage;

  function resetGameState() {
    hintsUsed.value = 0;
    gameScore.value = 0;
    finalScore.value = null;
    correctSet.value.clear();
    grid.value = [];
    solution.value = [];
  }

  function generateNewGrid(difficulty: SudokuRanks): { grid: Cell[]; solution: (number | null)[] } {
    const sudoku = getSudoku(difficulty);
    const puzzleChars = sudoku.puzzle.split('');
    const solutionChars = sudoku.solution.split('');

    const newGrid = puzzleChars.map((char, i) => ({
      row: Math.floor(i / 9),
      col: i % 9,
      value: char === '-' ? null : (Number(char) as CellValue),
      readonly: char !== '-',
      error: false,
    }));

    const newSolution = solutionChars.map((c) => Number(c));
    return { grid: newGrid, solution: newSolution };
  }

  function startNewGame(difficulty: SudokuRanks = SudokuRanks.BEGINNER) {
    rank.value = difficulty;
    resetGameState();

    try {
      const { grid: newGrid, solution: newSolution } = generateNewGrid(difficulty);
      grid.value = newGrid;
      solution.value = newSolution;

      balanceVisibleCellsToRank(VISIBLE_RANGE[difficulty]);
      resetTimer();
      startTimer();
    } catch (err) {
      console.error('Sudoku generation failed:', err);
    }
  }

  function onCellInput(index: number, val: number | null) {
    const cell = grid.value[index];

    if (!cell || cell.readonly) {
      return;
    }

    const correctVal = solution.value[index];
    const wasCorrect = correctSet.value.has(index);
    const wasError = cell.error || false;

    cell.value = val as CellValue;
    cell.hint = false;

    if (val === null) {
      resetCellState(cell, index, wasCorrect, wasError);
      return;
    }

    if (val !== correctVal) {
      handleIncorrectInput(cell, index, wasCorrect);
      return;
    }

    handleCorrectInput(cell, index, wasCorrect);

    if (isGameWon.value) {
      onWin();
    }
  }

  function useHint() {
    if (hintsUsed.value >= MAX_HINTS) {
      return;
    }

    const hintableCells = grid.value
      .map((cell, i) => ({ cell, i }))
      .filter(({ cell, i }) => !cell.readonly && cell.value !== solution.value[i]);

    if (!hintableCells.length) {
      return;
    }

    const { i, cell } = hintableCells[Math.floor(Math.random() * hintableCells.length)]!;

    cell.value = solution.value[i] as CellValue;
    cell.error = false;
    cell.hint = true;
    cell.correct = false;
    cell.readonly = true;

    if (!correctSet.value.has(i)) {
      correctSet.value.add(i);
    }

    const penalty = 3 + hintsUsed.value;
    gameScore.value -= penalty;

    hintsUsed.value++;

    if (isGameWon.value) {
      onWin();
    }
  }

  function onWin() {
    stopTimer();

    const timeBonus = Math.max(0, 500 - seconds.value);
    finalScore.value = gameScore.value + timeBonus;

    saveRecord({
      score: finalScore.value,
      time: seconds.value,
      rank: rank.value,
    });
  }

  function hideExtraCells(indices: number[], count: number) {
    shuffle(indices)
      .slice(0, count)
      .forEach((i) => {
        const cell = grid.value[i]!;
        cell.readonly = false;
        cell.value = null;
      });
  }

  function revealMoreCells(indices: number[], count: number) {
    shuffle(indices)
      .slice(0, count)
      .forEach((i) => {
        const cell = grid.value[i]!;
        cell.readonly = true;
        cell.value = solution.value[i] as CellValue;
      });
  }

  function balanceVisibleCellsToRank({ min, max }: { min: number; max: number }) {
    const visibleIndices = grid.value.map((c, i) => (c.readonly ? i : -1)).filter((i) => i >= 0);
    const hiddenIndices = grid.value.map((c, i) => (!c.readonly ? i : -1)).filter((i) => i >= 0);
    const visibleCount = visibleIndices.length;

    if (visibleCount > max) hideExtraCells(visibleIndices, visibleCount - max);
    if (visibleCount < min) revealMoreCells(hiddenIndices, min - visibleCount);
  }

  if (!grid.value.length) {
    startNewGame();
  }

  return {
    grid,
    rank,
    seconds,
    hintsUsed,
    gameScore,
    totalScore,
    startNewGame,
    onCellInput,
    useHint,
    records: storage.records,
    isGameWon,
    MAX_HINTS,
  };
}

export const __test__ = { shuffle, solution };
