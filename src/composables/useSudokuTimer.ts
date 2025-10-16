import { ref, onUnmounted } from 'vue';

export function useSudokuTimer() {
  const seconds = ref<number>(0);
  const startedAt = ref<number | null>(null);
  let timerId: number | null = null;
  let wasPaused: boolean = false;

  function start() {
    stop();
    startedAt.value = Date.now() - seconds.value * 1000;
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

  function handleVisibilityChange() {
    const hidden = document.hidden;

    if (hidden && timerId) {
      stop();
      wasPaused = true;
      return;
    }

    if (!hidden && wasPaused) {
      start();
      wasPaused = false;
    }
  }

  document.addEventListener('visibilitychange', handleVisibilityChange);

  onUnmounted(() => {
    stop();
    document.removeEventListener('visibilitychange', handleVisibilityChange);
  });

  return {
    seconds,
    start,
    stop,
    reset,
  };
}
