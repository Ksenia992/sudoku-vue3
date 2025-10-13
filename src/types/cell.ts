export type CellValue = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | '';

export interface Cell {
  value: CellValue;
  readonly: boolean;
  error: boolean;
  row: number;
  col: number;
}
