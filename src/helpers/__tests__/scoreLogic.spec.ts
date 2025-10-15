import { ref } from 'vue';
import { describe, it, expect, beforeEach } from 'vitest';
import { scoreLogic } from '@/helpers/scoreLogic';
import type { Cell } from '@/types';

describe('scoreLogic', () => {
  const makeCell = (): Cell => ({
    value: null,
    readonly: false,
    row: 0,
    col: 0,
    error: false,
    correct: false,
  });

  const gameScore = ref<number>(0);
  const correctSet = ref(new Set<number>());
  let logic: ReturnType<typeof scoreLogic>;

  beforeEach(() => {
    gameScore.value = 0;
    correctSet.value = new Set();
    logic = scoreLogic(gameScore, correctSet);
  });

  it('adds points and marks correct cell', () => {
    const cell = makeCell();
    logic.handleCorrectInput(cell, 0, false);

    expect(cell.correct).toBe(true);
    expect(gameScore.value).toBe(5);
    expect(correctSet.value.has(0)).toBe(true);
  });

  it('removes points for incorrect cell', () => {
    const cell = makeCell();
    logic.handleIncorrectInput(cell, 1, false);

    expect(cell.error).toBe(true);
    expect(gameScore.value).toBe(-1);
  });

  it('resets cell state properly', () => {
    const cell = makeCell();
    correctSet.value.add(0);
    gameScore.value = 10;

    logic.resetCellState(cell, 0, true, true);

    expect(cell.error).toBe(false);
    expect(cell.correct).toBe(false);
    expect(gameScore.value).toBeGreaterThan(0);
    expect(correctSet.value.has(0)).toBe(false);
  });
});
