<template>
  <div class="sudoku-stats">
    <p>Score: {{ totalScore }}</p>
    <p>Time spent: {{ formattedTime }}</p>

    <button class="sudoku-stats__hint" :disabled="isHintsDepleted" @click="onHintClick">
      💡 Hint ({{ remainingHints }})
    </button>
  </div>
</template>

<script lang="ts">
import { computed, defineComponent } from 'vue';
import { useSudokuGame } from '@/composables/useSudokuGame';
import { formatTime } from '@/utils/formatTime';

export default defineComponent({
  name: 'SudokuStats',
  setup() {
    const { seconds, totalScore, hintsUsed, useHint, MAX_HINTS } = useSudokuGame();

    const formattedTime = computed((): string => formatTime(seconds.value));

    const remainingHints = computed((): number => MAX_HINTS - hintsUsed.value);

    const isHintsDepleted = computed((): boolean => remainingHints.value <= 0);

    const onHintClick = () => {
      if (!isHintsDepleted.value) {
        useHint();
      }
    };

    return {
      formattedTime,
      totalScore,
      remainingHints,
      isHintsDepleted,
      onHintClick,
    };
  },
});
</script>

<style lang="scss" scoped>
.sudoku-stats {
  display: flex;
  align-items: center;
  gap: 18px;
  font-size: 14px;

  p {
    min-width: 65px;
  }

  &__hint {
    padding: 6px 12px;
    border: none;
    border-radius: $radius-default;
    cursor: pointer;
    font-weight: 600;
    background: $hint-btn-bg;
    color: #222;
    min-width: 100px;
    transition:
      background 0.2s,
      opacity 0.2s;

    &:hover {
      background: $hint-btn-bg-hover;
    }

    &:disabled {
      background: $hint-btn-bg-disabled;
      color: #888;
      cursor: not-allowed;
      opacity: 0.8;
    }
  }
}
</style>
