<template>
  <div>
    <div class="sudoku-grid" :class="gridClasses">
      <SudokuCell
        v-for="(cell, index) in grid"
        :key="index"
        :value="cell.value"
        :readonly="cell.readonly"
        :error="cell.error"
        :correct="cell.correct"
        :hint="cell.hint"
        :row="cell.row"
        :col="cell.col"
        @input="(val) => $emit('input', index, val)"
      />
    </div>
    <SudokuDigits />
  </div>
</template>

<script lang="ts">
import { defineComponent, computed } from 'vue';
import type { PropType } from 'vue';
import SudokuCell from './SudokuCell.vue';
import SudokuDigits from '@/components/SudokuDigits.vue';
import type { Cell } from '@/types';

export default defineComponent({
  name: 'SudokuGrid',
  components: { SudokuCell, SudokuDigits },
  props: {
    grid: {
      type: Array as PropType<Cell[]>,
      required: true,
    },
    isGameWon: {
      type: Boolean,
      default: false,
    },
  },
  emits: ['input'],
  setup(props) {
    const gridClasses = computed(() => ({
      'sudoku-grid--solved': props.isGameWon,
      animate: props.isGameWon,
    }));

    return { gridClasses };
  },
});
</script>

<style lang="scss" scoped>
.sudoku-grid {
  display: grid;
  grid-template-columns: repeat(9, 1fr);
  max-width: 90vw;
  border-collapse: collapse;
  margin: 0 auto;
  @media (min-width: 599px) {
    max-width: $grid-size;
  }
}

.sudoku-grid > * {
  border: 1px solid #bbb;
  transition: background 0.3s ease;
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

@keyframes wave {
  0%,
  100% {
    background: transparent;
    transform: scale(1);
  }
  40% {
    background: rgba(0, 255, 150, 0.25);
    transform: scale(1.05);
  }
}

.sudoku-grid.animate > * {
  will-change: transform, background;
  backface-visibility: hidden;
  animation: wave 0.6s ease-in-out 0s 3;
}

@for $i from 1 through 9 {
  .sudoku-grid.animate > :nth-child(9n + #{$i}) {
    animation-delay: ($i * 0.08s);
  }
}
</style>
