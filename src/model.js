// Model-only state. No vehicle communication is implemented.
export const DEFAULT_STATE = Object.freeze({
  mode: "4WD",
  frontPercent: 30,
  rearPercent: 70,
  source: "demo"
});

export function normalizeSplit(frontPercent) {
  const front = Math.max(0, Math.min(100, Math.round(frontPercent / 10) * 10));
  return Object.freeze({ frontPercent: front, rearPercent: 100 - front });
}

export function selectMode(state, mode) {
  if (!["4WD", "4WD SPORT", "2WD"].includes(mode)) {
    throw new Error("Unsupported demo mode");
  }
  return Object.freeze({ ...state, mode });
}

export function setTargetSplit(state, frontPercent) {
  const split = normalizeSplit(frontPercent);
  return Object.freeze({ ...state, ...split });
}
