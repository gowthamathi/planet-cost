import type {
  CategoryBaseline,
  MaxReference,
  AttributeMultiplier,
  UserAttributes,
  PlanetCostResult,
  Confidence,
  Intensity,
  Alternative,
  Assumption,
} from "@/lib/types";
import {
  SCORE_WEIGHTS,
  INTENSITY_SCORES,
  GRID_EMISSION_FACTOR,
} from "@/lib/constants";
import { clamp } from "@/lib/utils";

const CONFIDENCE_LEVELS: Confidence[] = ["high", "medium", "low"];

function dropConfidence(level: Confidence): Confidence {
  const idx = CONFIDENCE_LEVELS.indexOf(level);
  return CONFIDENCE_LEVELS[Math.min(idx + 1, CONFIDENCE_LEVELS.length - 1)];
}

export function calculatePlanetCost(params: {
  baseline: CategoryBaseline;
  maxReference: MaxReference;
  multipliers: AttributeMultiplier[];
  userAttributes: UserAttributes;
  mitigations: string[];
  alternatives: Alternative[];
  punchlines: string[];
  featureDeltaConfig?: {
    featureLabel: string;
    attributeId: string;
    behavioralNote?: string;
    extraMinutesPerDay?: number;
  };
}): PlanetCostResult {
  const {
    baseline,
    maxReference,
    multipliers,
    userAttributes,
    mitigations,
    alternatives,
    punchlines,
    featureDeltaConfig,
  } = params;

  // --- Step 1: Copy baseline values ---
  let embodiedCO2eKg = baseline.embodiedCO2eKg;
  let usePhaseKwhPerYear = baseline.usePhaseKwhPerYear;
  let lifespanYears = baseline.lifespanYears;
  let materialsIntensity: Intensity = baseline.materialsIntensity;
  let wasteRisk: Intensity = baseline.wasteRisk;
  const recyclabilityPercent = baseline.recyclabilityPercent;

  // --- Step 2: Apply attribute multipliers ---
  let appliedMultiplierCount = 0;
  let usePhaseEnergyMultiplierProduct = 1;

  for (const [attributeId, userValue] of Object.entries(userAttributes)) {
    const matching = multipliers.filter(
      (m) =>
        m.attributeId === attributeId &&
        String(m.value) === String(userValue)
    );

    for (const m of matching) {
      appliedMultiplierCount++;
      const mults = m.multipliers;

      if (mults.embodiedCO2e != null) {
        embodiedCO2eKg *= mults.embodiedCO2e;
      }
      if (mults.usePhaseEnergy != null) {
        usePhaseKwhPerYear *= mults.usePhaseEnergy;
        usePhaseEnergyMultiplierProduct *= mults.usePhaseEnergy;
      }
      if (mults.lifespan != null) {
        lifespanYears *= mults.lifespan;
      }
      if (mults.materialsIntensity != null) {
        materialsIntensity = mults.materialsIntensity;
      }
      if (mults.wasteRisk != null) {
        wasteRisk = mults.wasteRisk;
      }
    }
  }

  // --- Step 3: Compute derived values ---
  let usePhaseCO2ePerYear: number;
  if (usePhaseKwhPerYear > 0) {
    usePhaseCO2ePerYear = usePhaseKwhPerYear * GRID_EMISSION_FACTOR;
  } else {
    // No energy consumption — use the baseline's direct CO2e adjusted by
    // any usePhaseEnergy multipliers that were applied.
    usePhaseCO2ePerYear =
      baseline.usePhaseCO2ePerYear * usePhaseEnergyMultiplierProduct;
  }

  const safeLifespan = Math.max(lifespanYears, 0.5);
  const lifetimeCO2eKg = embodiedCO2eKg + usePhaseCO2ePerYear * safeLifespan;
  const annualCO2eKg = usePhaseCO2ePerYear + embodiedCO2eKg / safeLifespan;

  // --- Step 4: Compute sub-scores (0–100) ---
  const S1 = clamp(
    (lifetimeCO2eKg / Math.max(maxReference.maxLifetimeCO2eKg, 1)) * 100,
    0,
    100
  );
  const S2 = clamp(
    (annualCO2eKg / Math.max(maxReference.maxAnnualCO2eKg, 1)) * 100,
    0,
    100
  );
  const S3 = INTENSITY_SCORES[materialsIntensity] ?? INTENSITY_SCORES.medium;
  const S4 =
    (INTENSITY_SCORES[wasteRisk] ?? INTENSITY_SCORES.medium) *
    (1 - recyclabilityPercent / 200);

  // --- Step 5: Final score ---
  const score = clamp(
    Math.round(
      S1 * SCORE_WEIGHTS.embodied +
        S2 * SCORE_WEIGHTS.usePhase +
        S3 * SCORE_WEIGHTS.materials +
        S4 * SCORE_WEIGHTS.waste
    ),
    0,
    100
  );

  // --- Step 6: Confidence ---
  let confidence: Confidence = baseline.confidence;
  if (appliedMultiplierCount > 2) {
    confidence = dropConfidence(confidence);
  }

  // --- Step 7: Equivalences ---
  const equivalences = [
    {
      label: "km in a petrol car",
      value: parseFloat((annualCO2eKg * 6).toFixed(1)),
      unit: "km/year",
    },
    {
      label: "months of home electricity",
      value: parseFloat((annualCO2eKg / 187.5).toFixed(2)),
      unit: "months",
    },
  ];

  // --- Step 8: Assumptions ---
  const assumptions: Assumption[] = Object.entries(userAttributes).map(
    ([attributeId, value]) => ({
      label: attributeId,
      value: String(value),
    })
  );

  // --- Step 9: Feature delta ---
  let featureDelta: PlanetCostResult["featureDelta"];
  if (
    featureDeltaConfig &&
    featureDeltaConfig.attributeId in userAttributes
  ) {
    const extraMinutesPerDay = featureDeltaConfig.extraMinutesPerDay ?? 0;
    const avgDailyHours = 8;
    const baseKwhPerHour =
      baseline.usePhaseKwhPerYear / (365 * avgDailyHours);
    const extraKwhPerYear =
      (extraMinutesPerDay / 60) * baseKwhPerHour * 365;
    const incrementalCO2eKg = extraKwhPerYear * GRID_EMISSION_FACTOR;
    const incrementalCO2ePercent =
      annualCO2eKg > 0
        ? parseFloat(((incrementalCO2eKg / annualCO2eKg) * 100).toFixed(1))
        : 0;

    featureDelta = {
      featureLabel: featureDeltaConfig.featureLabel,
      incrementalCO2eKg: parseFloat(incrementalCO2eKg.toFixed(3)),
      incrementalCO2ePercent,
      behavioralNote: featureDeltaConfig.behavioralNote,
    };
  }

  // --- Step 10: Build result ---
  const punchline =
    punchlines.length > 0
      ? punchlines[Math.floor(Math.random() * punchlines.length)]
      : "";

  return {
    score,
    confidence,
    co2e: {
      kgPerYear: parseFloat(annualCO2eKg.toFixed(2)),
      kgLifetime: parseFloat(lifetimeCO2eKg.toFixed(2)),
    },
    energy: {
      kwhPerYear: parseFloat(usePhaseKwhPerYear.toFixed(2)),
    },
    materialsIntensity,
    wasteRisk,
    equivalences,
    featureDelta,
    mitigations,
    alternatives,
    assumptions,
  };
}
