<template>
  <div class="sudoku-cell" :class="cellClasses">
    <input v-if="!readonly" type="text" maxlength="1" :value="displayValue" @input="onInput" />
    <span v-else>{{ displayValue }}</span>
  </div>
</template>

<script lang="ts">
import { defineComponent, PropType, computed } from 'vue';

export default defineComponent({
  name: 'Cell',
  props: {
    value: {
      type: Number as PropType<number | null>,
      default: null,
    },
    row: { type: Number, required: true },
    col: { type: Number, required: true },
    readonly: Boolean,
    error: Boolean,
  },
  emits: ['input'],
  setup(props, { emit }) {
    const onInput = (e: Event) => {
      const target = e.target as HTMLInputElement;
      const val = target.value.replace(/[^1-9]/g, ''); // numbers from 1-9
      emit('input', val ? +val : null);
    };

    const displayValue = computed((): string =>
      props.value === null ? '' : props.value.toString()
    );

    const cellClasses = computed(() => ({
      'cell--readonly': props.readonly,
      'cell--error': props.error,
    }));

    return {
      onInput,
      displayValue,
      cellClasses,
    };
  },
});
</script>

<style lang="scss" scoped>
.sudoku-cell {
  width: $cell-size;
  height: $cell-size;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
}

.sudoku-cell input {
  width: 100%;
  height: 100%;
  text-align: center;
  border: none;
  outline: none;
  background: transparent;
}

.cell--readonly {
  background: $color-cell-readonly;
  font-weight: bold;
}

.cell--error {
  background: $color-cell-error;
}
</style>
