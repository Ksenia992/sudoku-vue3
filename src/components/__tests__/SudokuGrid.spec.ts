import { mount } from '@vue/test-utils';
import { describe, it, expect } from 'vitest';
import SudokuGrid from '@/components/SudokuGrid.vue';
import SudokuCell from '@/components/SudokuCell.vue';

describe('SudokuGrid.vue', () => {
  it('renders 81 cells', () => {
    const grid = Array.from({ length: 81 }, (_, i) => ({
      row: Math.floor(i / 9),
      col: i % 9,
      value: null,
      readonly: false,
    }));

    const wrapper = mount(SudokuGrid, {
      props: { grid },
      global: { stubs: { SudokuCell } },
    });

    expect(wrapper.findAllComponents(SudokuCell).length).toBe(81);
  });

  it('emits input event with index and value', async () => {
    const grid = [{ row: 0, col: 0, value: null, readonly: false }];

    const wrapper = mount(SudokuGrid, {
      props: { grid, isGameWon: false },
      global: { stubs: { SudokuCell: true, SudokuDigits: true } },
    });

    await wrapper.findComponent(SudokuCell).vm.$emit('input', 7);

    const emitted = wrapper.emitted('input');
    expect(emitted).toBeTruthy();
    expect(emitted![0]).toEqual([0, 7]);
  });
});
