<template>
  <div class="sudoku-digits">
    <button v-for="n in 9" :key="n" :class="{ used: isUsed(n) }" type="button">
      {{ n }}
    </button>
  </div>
</template>

<script lang="ts">
import { defineComponent, computed } from 'vue';
import { useSudokuGame } from '@/composables/useSudokuGame';

export default defineComponent({
  name: 'SudokuDigits',
  setup() {
    const { grid } = useSudokuGame();

    const counts = computed(() => {
      const map = new Map<number, number>();
      for (const cell of grid.value) {
        if (cell.value) {
          map.set(cell.value, (map.get(cell.value) || 0) + 1);
        }
      }
      return map;
    });

    const isUsed = (n: number) => {
      const count = counts.value.get(n) || 0;
      return count >= 9;
    };

    return { isUsed };
  },
});
</script>

<style lang="scss" scoped>
.sudoku-digits {
  display: flex;
  gap: 8px;
  margin-top: 30px;
  justify-content: center;
}

button {
  width: $digit-size;
  height: $digit-size;
  border-radius: $radius-default;
  border: 1px solid $color-cell-border;
  background: #fff;
  font-size: 16px;
  cursor: default;
  transition:
    background 0.3s,
    color 0.3s;

  &.used {
    background: $digits-used-bg;
    color: $digits-used-color;
  }
}
</style>
