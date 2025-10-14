import { ref, onUnmounted } from 'vue';

export function useSudokuTimer() {
  const seconds = ref<number>(0);
  const startedAt = ref<number | null>(null);
  let timerId: number | null = null;

  function start() {
    stop();
    startedAt.value = Date.now();
    timerId = window.setInterval(() => {
      if (startedAt.value) {
        seconds.value = Math.floor((Date.now() - startedAt.value) / 1000);
      }
    }, 1000);
  }

  function stop() {
    if (timerId) {
      clearInterval(timerId);
      timerId = null;
    }
  }

  function reset() {
    stop();
    seconds.value = 0;
    startedAt.value = null;
  }

  onUnmounted(stop);

  return {
    seconds,
    start,
    stop,
    reset,
  };
}
