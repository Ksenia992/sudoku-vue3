import { mount } from '@vue/test-utils';
import { describe, it, expect } from 'vitest';
import SudokuCell from '@/components/SudokuCell.vue';

describe('SudokuCell.vue', () => {
  it('renders with correct classes based on props', () => {
    const wrapper = mount(SudokuCell, {
      props: {
        value: 5,
        error: true,
        correct: false,
        hint: false,
      },
    });

    const root = wrapper.find('.sudoku-cell');
    expect(root.classes()).toContain('sudoku-cell--error');
    expect(root.classes()).not.toContain('sudoku-cell--correct');
    expect(root.classes()).not.toContain('sudoku-cell--hint');
  });

  it('renders <input> when not readonly', () => {
    const wrapper = mount(SudokuCell, {
      props: { readonly: false },
    });

    expect(wrapper.find('input').exists()).toBe(true);
    expect(wrapper.find('span').exists()).toBe(false);
  });

  it('renders <span> when readonly', () => {
    const wrapper = mount(SudokuCell, {
      props: { readonly: true, value: 7 },
    });

    expect(wrapper.find('span').exists()).toBe(true);
    expect(wrapper.find('span').text()).toBe('7');
    expect(wrapper.find('input').exists()).toBe(false);
  });

  it('emits input event with number when valid digit entered', async () => {
    const wrapper = mount(SudokuCell);
    const input = wrapper.find('input');
    await input.setValue('5');

    const emitted = wrapper.emitted('input');
    expect(emitted).toBeTruthy();
    expect(emitted![0]).toEqual([5]);
  });

  it('emits null when cleared', async () => {
    const wrapper = mount(SudokuCell, { props: { value: 3 } });
    const input = wrapper.find('input');

    await input.setValue('');
    const emitted = wrapper.emitted('input');
    expect(emitted![0]).toEqual([null]);
  });
});
