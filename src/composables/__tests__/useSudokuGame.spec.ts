import { ref } from 'vue';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { useSudokuGame, __test__ } from '@/composables/useSudokuGame';
import { SudokuRanks } from '@/types';

// Mock data
vi.mock('sudoku-gen', () => ({
  getSudoku: vi.fn(() => ({
    puzzle: '53--7----' + '-'.repeat(72),
    solution: '534678912672195348198342567859761423426853791713924856961537284287419635345286179',
  })),
}));

vi.mock('@/composables/useSudokuTimer', () => ({
  useSudokuTimer: vi.fn(() => ({
    seconds: ref(100),
    start: vi.fn(),
    stop: vi.fn(),
    reset: vi.fn(),
  })),
}));

const mockSaveRecord = vi.fn();
vi.mock('@/composables/useSudokuStorage', () => ({
  useSudokuStorage: vi.fn(() => ({
    records: ref([]),
    saveRecord: mockSaveRecord,
  })),
}));

// Tests

describe('useSudokuGame basic logic', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('resets game state correctly', () => {
    const game = useSudokuGame();

    game.grid.value = [{ value: 5, readonly: true, row: 0, col: 0 }];
    game.gameScore.value = 50;
    game.hintsUsed.value = 3;

    game.startNewGame(SudokuRanks.BEGINNER);

    expect(game.grid.value.length).toBeGreaterThan(0);
    expect(game.hintsUsed.value).toBe(0);
    expect(game.gameScore.value).toBe(0);
  });

  it('handles incorrect input by decreasing score', () => {
    const game = useSudokuGame();
    game.startNewGame();

    const index = 0;
    const cell = game.grid.value[index]!;
    if (cell.readonly) {
      cell.readonly = false;
    }

    const wrongValue = 9;
    game.onCellInput(index, wrongValue);

    expect(cell.error).toBe(true);
    expect(cell.correct).toBeFalsy();
    expect(game.gameScore.value).toBeLessThanOrEqual(0);
  });

  it('handles correct input by adding score', () => {
    const game = useSudokuGame();
    game.startNewGame();

    const editableIndex = game.grid.value.findIndex((c) => !c.readonly);
    const cell = game.grid.value[editableIndex]!;
    expect(editableIndex).toBeGreaterThan(-1);

    const correctVal = __test__.solution.value[editableIndex]!;
    cell.readonly = false;

    game.onCellInput(editableIndex, correctVal);

    expect(cell.correct).toBe(true);
    expect(game.gameScore.value).toBeGreaterThan(0);
  });

  it('uses hint and penalizes score', () => {
    const game = useSudokuGame();
    game.startNewGame();

    const openCell = game.grid.value.find((c) => !c.readonly);
    if (!openCell) {
      throw new Error('No editable cell found');
    }

    const initialScore = game.gameScore.value;
    game.useHint();

    expect(game.hintsUsed.value).toBe(1);
    expect(game.gameScore.value).toBeLessThan(initialScore);
    const hinted = game.grid.value.find((c) => c.hint);
    expect(hinted?.readonly).toBe(true);
  });

  it('shuffles array correctly without mutation', () => {
    const arr = [1, 2, 3, 4, 5];
    const shuffled = __test__.shuffle(arr);

    expect(shuffled).toHaveLength(arr.length);
    expect(shuffled).not.toBe(arr);
    expect([...shuffled].sort()).toEqual([...arr].sort());
  });

  it('calls saveRecord automatically when all cells are correct', () => {
    const game = useSudokuGame();
    game.startNewGame();

    game.grid.value.forEach((cell, i) => {
      if (!cell.readonly) {
        const correctVal = __test__.solution.value[i]!;
        game.onCellInput(i, correctVal);
      }
    });

    expect(mockSaveRecord).toHaveBeenCalledTimes(1);
    expect(game.totalScore.value).toBeGreaterThan(0);
  });

  it('does not allow more than MAX_HINTS', () => {
    const game = useSudokuGame();
    game.startNewGame();

    game.hintsUsed.value = game.MAX_HINTS;
    const beforeScore = game.gameScore.value;

    game.useHint();

    expect(game.hintsUsed.value).toBe(game.MAX_HINTS);
    expect(game.gameScore.value).toBe(beforeScore);
  });
});
