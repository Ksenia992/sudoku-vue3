<template>
  <div class="sudoku-leaders">
    <h2>🏆 Leaderboard</h2>

    <p v-if="!hasAnyRecords">No records yet — start playing!</p>

    <div v-else>
      <template v-for="level in levels" :key="level">
        <div v-if="recordsByLevel[level]?.length" class="leaders-section">
          <h3>{{ level }}:</h3>
          <table>
            <tr v-for="(r, i) in recordsByLevel[level]" :key="`${level}-${i}`">
              <td>{{ i + 1 }}.</td>
              <td>{{ r.score }}</td>
              <td>{{ formatTime(r.time) }}</td>
            </tr>
          </table>
        </div>
      </template>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, computed } from 'vue';
import type { PropType } from 'vue';
import { SudokuRanks } from '@/types';
import type { RecordItem } from '@/types';
import { formatTime } from '@/utils/formatTime';

const levels = Object.values(SudokuRanks);

export default defineComponent({
  name: 'SudokuLeaders',
  props: {
    records: {
      type: Array as PropType<RecordItem[]>,
      required: true,
    },
  },
  setup(props) {
    const recordsByLevel = computed(() => {
      return levels.reduce(
        (acc, level) => {
          acc[level] = props.records
            .filter((r) => r.rank === level)
            .sort((a, b) => b.score - a.score)
            .slice(0, 3);
          return acc;
        },
        {} as Record<string, RecordItem[]>
      );
    });

    const hasAnyRecords = computed(() =>
      Object.values(recordsByLevel.value).some((list) => list.length > 0)
    );

    return {
      levels,
      recordsByLevel,
      hasAnyRecords,
      formatTime,
    };
  },
});
</script>

<style lang="scss" scoped>
.sudoku-leaders {
  text-align: center;
  border-top: 2px solid $color-cell-border;
  padding-top: 10px;
  font-size: 12px;
  flex-shrink: 0;

  h3 {
    margin-top: 8px;
    margin-bottom: 4px;
    font-weight: 600;
    text-transform: capitalize;
  }

  table {
    width: 100%;
    border-collapse: collapse;
    margin-bottom: 6px;
  }

  td {
    padding: 2px 4px;
  }

  p {
    margin-top: 10px;
    color: #666;
  }
}
</style>
