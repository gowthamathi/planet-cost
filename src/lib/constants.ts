// Score weights (must sum to 1.0)
export const SCORE_WEIGHTS = {
  embodied: 0.35,
  usePhase: 0.3,
  materials: 0.15,
  waste: 0.2,
} as const;

// Intensity to numeric mapping (for scoring)
export const INTENSITY_SCORES: Record<string, number> = {
  low: 20,
  medium: 55,
  high: 90,
};

// India average grid emission factor (kg CO2e per kWh)
// Source: CEA CO2 Baseline Database, ~0.7-0.82 kg/kWh
export const GRID_EMISSION_FACTOR = 0.75;

// Equivalence conversion factors
export const EQUIVALENCES = {
  // 1 kg CO2e ≈ 6 km in a petrol car (avg Indian car ~165 g/km)
  petrolCarKmPerKgCO2e: 6,
  // Average Indian household electricity: ~250 kWh/month
  homeElectricityKwhPerMonth: 250,
};

// Score color thresholds
export const SCORE_COLORS = {
  green: { max: 30, color: "#22c55e", label: "Low impact" },
  yellow: { max: 55, color: "#eab308", label: "Moderate impact" },
  orange: { max: 75, color: "#f97316", label: "High impact" },
  red: { max: 100, color: "#ef4444", label: "Very high impact" },
} as const;

export function getScoreColor(score: number): string {
  if (score <= SCORE_COLORS.green.max) return SCORE_COLORS.green.color;
  if (score <= SCORE_COLORS.yellow.max) return SCORE_COLORS.yellow.color;
  if (score <= SCORE_COLORS.orange.max) return SCORE_COLORS.orange.color;
  return SCORE_COLORS.red.color;
}

export function getScoreLabel(score: number): string {
  if (score <= SCORE_COLORS.green.max) return SCORE_COLORS.green.label;
  if (score <= SCORE_COLORS.yellow.max) return SCORE_COLORS.yellow.label;
  if (score <= SCORE_COLORS.orange.max) return SCORE_COLORS.orange.label;
  return SCORE_COLORS.red.label;
}
