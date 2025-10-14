<template>
  <div class="sudoku-cell" :class="cellClasses">
    <input
      v-if="!readonly"
      type="text"
      maxlength="1"
      :value="value ?? ''"
      @beforeinput="onBeforeInput"
      @paste.prevent
      @input="onInput"
    />
    <span v-else>{{ value }}</span>
  </div>
</template>

<script lang="ts">
import { defineComponent, computed } from 'vue';
import type { PropType } from 'vue';

export default defineComponent({
  name: 'SudokuCell',
  props: {
    value: {
      type: Number as PropType<number | null>,
      default: null,
    },
    readonly: Boolean,
    error: Boolean,
    correct: Boolean,
    hint: Boolean,
  },
  emits: ['input'],
  setup(props, { emit }) {
    const cellClasses = computed(() => ({
      'sudoku-cell--readonly': props.readonly,
      'sudoku-cell--error': props.error,
      'sudoku-cell--correct': props.correct,
      'sudoku-cell--hint': props.hint,
    }));

    const onBeforeInput = (e: InputEvent) => {
      const input = e.data ?? '';
      // only 1-9 numbers
      if (e.inputType === 'insertText' && !/^[1-9]$/.test(input)) {
        e.preventDefault();
      }
    };

    const onInput = (e: Event) => {
      const target = e.target as HTMLInputElement;
      const val = /^[1-9]$/.test(target.value) ? Number(target.value) : null;
      emit('input', val);
    };

    return { cellClasses, onBeforeInput, onInput };
  },
});
</script>

<style lang="scss" scoped>
.sudoku-cell {
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  border: 1px solid $color-cell-border;
  height: 40px;
  transition:
    background 0.3s ease,
    color 0.3s ease,
    border-color 0.3s ease;

  input {
    width: 100%;
    height: 100%;
    border: none;
    text-align: center;
    font-size: inherit;
    background: transparent;
    outline: none;
  }

  &--readonly {
    background: $readonly-bg;
  }

  &--error {
    background: $error-bg;
  }

  &--correct {
    background: $correct-bg;
  }

  &--hint {
    background: $hint-bg;
  }
}
</style>
