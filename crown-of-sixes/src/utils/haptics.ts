// Small wrapper over the Vibration API. Silently does nothing on devices
// without support (desktop, iOS Safari) so callers never need to check.

const canVibrate = (): boolean =>
  typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function';

const vibrate = (pattern: number | number[]) => {
  if (!canVibrate()) return;
  try {
    navigator.vibrate(pattern);
  } catch {
    /* ignore */
  }
};

export const haptics = {
  tap: () => vibrate(10),
  lock: () => vibrate(18),
  roll: () => vibrate([12, 40, 12]),
  score: (intensity: 1 | 2 | 3) =>
    vibrate(intensity === 3 ? [40, 30, 60, 30, 90] : intensity === 2 ? [30, 30, 50] : 25),
  goal: () => vibrate([60, 40, 60, 40, 140]),
  fail: () => vibrate([120, 60, 120]),
};
