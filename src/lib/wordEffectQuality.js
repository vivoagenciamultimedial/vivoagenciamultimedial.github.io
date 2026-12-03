// One budget shared by all three words. Hardware hints only choose a cautious
// starting point; measured drawing cost can lower quality during this visit.
const profiles = [
  { name: "full", interval: 100, layers: 24, divisor: 2, blur: 1 },
  { name: "balanced", interval: 160, layers: 20, divisor: 3, blur: 0.85 },
  { name: "economy", interval: 250, layers: 16, divisor: 4, blur: 0.8 },
];

export function createWordEffectQuality(hints = {}) {
  const limited = (hints.hardwareConcurrency > 0 && hints.hardwareConcurrency <= 4)
    || (hints.deviceMemory > 0 && hints.deviceMemory <= 4);
  let level = limited ? 1 : 0, average = 0, samples = 0, slow = 0;
  return {
    current: () => profiles[level],
    report(cost, late = 0) {
      if (!Number.isFinite(cost) || cost < 0) return;
      average = samples++ ? average * 0.8 + cost * 0.2 : cost;
      slow = average > 5 || late > 50 ? slow + 1 : Math.max(0, slow - 1);
      if (slow >= 8 && level < profiles.length - 1) {
        level++; slow = 0; samples = 0; average = 0;
      }
      // Never oscillate between profiles as the user scrolls. A reload starts
      // a fresh measurement; no device identity or persistent profiling is kept.
    },
  };
}

export const wordEffectQuality = createWordEffectQuality(typeof navigator === "undefined" ? {} : navigator);
