export type CellValue = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | null;

export interface Cell {
  value: CellValue;
  readonly: boolean;
  row: number;
  col: number;
  error?: boolean;
  correct?: boolean;
  hint?: boolean;
}
