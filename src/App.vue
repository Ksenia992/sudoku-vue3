<template>
  <div class="sudoku-app">
    <h1>Let's play Sudoku!</h1>

    <div class="sudoku-app__header">
      <SudokuLevels @new-game="startNewGame" @hint="useHint" />
      <SudokuStats />
    </div>

    <div class="sudoku-app__main">
      <SudokuGrid :grid="grid" :is-game-won="isGameWon" @input="onCellInput" />
      <SudokuLeaders :records="records" />
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, computed } from 'vue';
import { useSudokuGame } from '@/composables/useSudokuGame';
import SudokuStats from '@/components/SudokuStats.vue';
import SudokuGrid from '@/components/SudokuGrid.vue';
import SudokuLevels from '@/components/SudokuLevels.vue';
import SudokuLeaders from '@/components/SudokuLeaders.vue';
import { formatTime } from '@/utils/formatTime';

export default defineComponent({
  name: 'App',
  components: { SudokuStats, SudokuGrid, SudokuLevels, SudokuLeaders },
  setup() {
    const { grid, onCellInput, useHint, startNewGame, isGameWon, records, seconds } =
      useSudokuGame();

    const formattedTime = computed((): string => formatTime(seconds.value));

    return {
      grid,
      onCellInput,
      useHint,
      startNewGame,
      isGameWon,
      records,
      formattedTime,
    };
  },
});
</script>

<style lang="scss" scoped>
.sudoku-app {
  &__header {
    display: flex;
    align-items: center;
    justify-content: center;
    flex-wrap: wrap;
    gap: 18px;
    border-top: 2px solid $header-border-color;
    border-bottom: 2px solid $header-border-color;
    padding: 10px;
  }
  &__main {
    display: flex;
    padding: 30px 0 20px;
    gap: 30px;
    flex-wrap: wrap;
    @media (max-width: 768px) {
      flex-direction: column;
      align-items: center;
    }
  }
}
</style>
