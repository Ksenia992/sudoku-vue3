<template>
  <div class="sudoku-grid">
    <Cell
      v-for="(cell, index) in grid"
      :key="index"
      :value="cell.value"
      :readonly="cell.readonly"
      :error="cell.error"
      :row="cell.row"
      :col="cell.col"
      @input="handleInput(index, $event)"
    />
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import Cell from './Cell.vue';
import { useSudokuGame } from '@/composables/useSudokuGame';

export default defineComponent({
  name: 'Grid',
  components: { Cell },
  setup() {
    const { grid, handleInput } = useSudokuGame();
    return {
      grid,
      handleInput,
    };
  },
});
</script>

<style lang="scss" scoped>
.sudoku-grid {
  display: grid;
  grid-template-columns: repeat(9, 1fr);
  width: $grid-size;
  border-collapse: collapse;
}

.sudoku-grid > * {
  border: 1px solid #bbb;
}

.sudoku-grid > :nth-child(3n) {
  border-right: 2px solid $color-border;
}

.sudoku-grid > :nth-child(9n + 1) {
  border-left: 2px solid $color-border;
}

.sudoku-grid > :nth-child(n + 19):nth-child(-n + 27),
.sudoku-grid > :nth-child(n + 46):nth-child(-n + 54),
.sudoku-grid > :nth-child(n + 73):nth-child(-n + 81) {
  border-bottom: 2px solid $color-border;
}

.sudoku-grid > :nth-child(-n + 9) {
  border-top: 2px solid $color-border;
}
</style>
