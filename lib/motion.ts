/**
 * The harmonic timing scale from the Milestone 3 motion spec.
 * Every duration is a multiple of the 300ms base unit — the same
 * relationship as note values to each other. No component should
 * define an animation duration outside this scale.
 */
export const DURATION = {
  short: 300,
  base: 600,
  long: 1200,
  extended: 2400,
} as const;

export const EASE = "cubic-bezier(0.16, 1, 0.3, 1)";

/**
 * Reveals are light-based, never movement-based: opacity and blur
 * only. Nothing in this system should animate transform/position.
 */
export const revealStyle = (delayMs: number) => ({
  opacity: 0,
  filter: "blur(10px)",
  transition: `opacity ${DURATION.long}ms ${EASE}, filter ${DURATION.long}ms ${EASE}`,
  transitionDelay: `${delayMs}ms`,
});

export const revealedStyle = {
  opacity: 1,
  filter: "blur(0px)",
};
