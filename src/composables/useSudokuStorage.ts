import { ref } from 'vue';
import type { RecordItem } from '@/types';

const STORAGE_KEY = 'sudoku_records';

const records = ref<RecordItem[]>(loadRecords());

function loadRecords(): RecordItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as RecordItem[]) : [];
  } catch {
    return [];
  }
}

function saveRecord(newRecord: RecordItem) {
  const list = [...records.value, newRecord];

  const grouped = list.reduce(
    (acc, rec) => {
      const key = rec.rank;
      acc[key] = acc[key] || [];
      acc[key].push(rec);
      return acc;
    },
    {} as Record<string, RecordItem[]>
  );

  const trimmed = Object.values(grouped).flatMap((group) =>
    group.sort((a, b) => b.score - a.score || a.time - b.time).slice(0, 3)
  );

  records.value = trimmed;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(trimmed));
}

export function useSudokuStorage() {
  return {
    records,
    saveRecord,
  };
}
