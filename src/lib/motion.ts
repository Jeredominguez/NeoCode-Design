export const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;
export const EASE_OUT_QUART = [0.25, 1, 0.5, 1] as const;

export const revealTransition = (delay = 0) => ({
  duration: 0.9,
  delay,
  ease: EASE_OUT_EXPO,
});
