<template>
  <div class="sudoku-levels">
    <label for="level">Level:</label>

    <select id="level" v-model="selectedLevel" @change="changeLevel">
      <option v-for="level in levels" :key="level" :value="level">
        {{ level }}
      </option>
    </select>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref } from 'vue';
import { SudokuRanks } from '@/types';

const LEVELS = Object.values(SudokuRanks);

export default defineComponent({
  name: 'SudokuLevels',
  emits: ['new-game'],
  setup(_, { emit }) {
    const selectedLevel = ref<SudokuRanks>(SudokuRanks.BEGINNER);

    const changeLevel = () => emit('new-game', selectedLevel.value);

    return {
      levels: LEVELS,
      selectedLevel,
      changeLevel,
    };
  },
});
</script>

<style lang="scss" scoped>
.sudoku-levels {
  display: flex;
  align-items: center;
  gap: 10px;

  label {
    font-size: 14px;
    font-weight: 500;
  }

  select {
    padding: 4px;
    border-radius: $radius-medium;
    font-size: 14px;
    outline: none;
    background: transparent;
  }
}
</style>
