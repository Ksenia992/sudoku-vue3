import type { Ref } from 'vue';
import type { Cell } from '@/types';

export function scoreLogic(
    gameScore: Ref<number>,
    correctSet: Ref<Set<number>>
) {
    function handleCorrectInput(cell: Cell, index: number, wasCorrect: boolean) {
        cell.error = false;
        cell.correct = true;

        if (!wasCorrect) {
            correctSet.value.add(index);
            gameScore.value += 5;
        }
    }

    function handleIncorrectInput(cell: Cell, index: number, wasCorrect: boolean) {
        cell.error = true;
        cell.correct = false;

        if (wasCorrect) {
            correctSet.value.delete(index);
        }
        gameScore.value -= 1;
    }

    function resetCellState(cell: Cell, index: number, wasCorrect: boolean, wasError: boolean) {
        cell.error = false;
        cell.correct = false;

        if (wasCorrect) {
            correctSet.value.delete(index);
            gameScore.value = Math.max(0, gameScore.value - 5);
        }

        if (wasError) {
            gameScore.value += 1;
        }
    }

    return { handleCorrectInput, handleIncorrectInput, resetCellState };
}
