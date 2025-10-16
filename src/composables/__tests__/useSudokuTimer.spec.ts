import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { useSudokuTimer } from '@/composables/useSudokuTimer';

describe('useSudokuTimer', () => {
  let timer: ReturnType<typeof useSudokuTimer>;

  beforeEach(() => {
    vi.spyOn(console, 'warn').mockImplementation(() => {});
    vi.useFakeTimers();
    timer = useSudokuTimer();
  });

  afterEach(() => {
    vi.restoreAllMocks();
    vi.useRealTimers();
  });

  it('starts and updates seconds correctly', () => {
    timer.start();
    vi.advanceTimersByTime(3000);
    expect(timer.seconds.value).toBeGreaterThanOrEqual(3);
  });

  it('stops timer properly', () => {
    timer.start();
    vi.advanceTimersByTime(2000);
    timer.stop();
    const stoppedAt = timer.seconds.value;
    vi.advanceTimersByTime(2000);
    expect(timer.seconds.value).toBe(stoppedAt);
  });

  it('resets timer correctly', () => {
    timer.start();
    vi.advanceTimersByTime(5000);
    timer.reset();
    expect(timer.seconds.value).toBe(0);
  });

  it('pauses on tab change and resumes correctly', () => {
    timer.start();
    vi.advanceTimersByTime(2000);
    const beforePause = timer.seconds.value;

    Object.defineProperty(document, 'hidden', { value: true, configurable: true });
    document.dispatchEvent(new Event('visibilitychange'));

    vi.advanceTimersByTime(3000);
    expect(timer.seconds.value).toBe(beforePause);

    Object.defineProperty(document, 'hidden', { value: false, configurable: true });
    document.dispatchEvent(new Event('visibilitychange'));

    vi.advanceTimersByTime(2000);
    expect(timer.seconds.value).toBeGreaterThan(beforePause);
  });
});
