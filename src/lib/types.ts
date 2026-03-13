// ---- Enums & Unions ----
export type CategorySlug =
  | "phones"
  | "laptops"
  | "ac-appliances"
  | "small-appliances"
  | "fashion"
  | "sneakers"
  | "furniture"
  | "vehicles"
  | "flights"
  | "smart-home";

export type Confidence = "low" | "medium" | "high";
export type Intensity = "low" | "medium" | "high";

// ---- Category Definition ----
export interface Category {
  slug: CategorySlug;
  name: string;
  icon: string;
  tagline: string;
  attributes: AttributeDefinition[];
  featureDelta?: FeatureDeltaDefinition;
  trendingComparison?: TrendingComparison;
}

// ---- Attribute System ----
export interface AttributeDefinition {
  id: string;
  label: string;
  type: "select" | "slider" | "toggle";
  options?: AttributeOption[];
  range?: { min: number; max: number; step: number; unit: string };
  default: string | number | boolean;
}

export interface AttributeOption {
  value: string;
  label: string;
  description?: string;
}

export interface UserAttributes {
  [attributeId: string]: string | number | boolean;
}

// ---- Tier A: Category Baselines ----
export interface CategoryBaseline {
  slug: CategorySlug;
  embodiedCO2eKg: number;
  usePhaseKwhPerYear: number;
  usePhaseCO2ePerYear: number;
  lifespanYears: number;
  materialsIntensity: Intensity;
  wasteRisk: Intensity;
  recyclabilityPercent: number;
  confidence: Confidence;
  sources: string[];
  lastUpdated: string;
}

// ---- Tier B: Attribute Multipliers ----
export interface AttributeMultiplier {
  categorySlug: CategorySlug;
  attributeId: string;
  value: string | number | boolean;
  multipliers: {
    embodiedCO2e?: number;
    usePhaseEnergy?: number;
    materialsIntensity?: Intensity;
    wasteRisk?: Intensity;
    lifespan?: number;
  };
}

// ---- Tier C: Brand Overrides ----
export interface BrandOverride {
  categorySlug: CategorySlug;
  brandOrProduct: string;
  overrides: Partial<CategoryBaseline>;
  confidence: Confidence;
  source: string;
}

// ---- Max Reference (for normalization) ----
export interface MaxReference {
  maxLifetimeCO2eKg: number;
  maxAnnualCO2eKg: number;
}

// ---- Computed Output ----
export interface PlanetCostResult {
  score: number;
  confidence: Confidence;
  co2e: {
    kgPerYear: number;
    kgLifetime: number;
  };
  energy: {
    kwhPerYear: number;
  };
  materialsIntensity: Intensity;
  wasteRisk: Intensity;
  equivalences: Equivalence[];
  featureDelta?: FeatureDeltaResult;
  mitigations: string[];
  alternatives: Alternative[];
  assumptions: Assumption[];
}

export interface Equivalence {
  label: string;
  value: number;
  unit: string;
}

export interface FeatureDeltaDefinition {
  featureLabel: string;
  attributeId: string;
  behavioralNote?: string;
  extraMinutesPerDay?: number;
}

export interface FeatureDeltaResult {
  featureLabel: string;
  incrementalCO2ePercent: number;
  incrementalCO2eKg: number;
  behavioralNote?: string;
}

export interface Alternative {
  label: string;
  savingsPercent: number;
  description: string;
}

export interface Assumption {
  label: string;
  value: string;
}

export interface TrendingComparison {
  title: string;
  productA: string;
  productB: string;
  presetAttributesA: UserAttributes;
  presetAttributesB: UserAttributes;
}

// ---- Category Data Bundle ----
export interface CategoryData {
  category: Category;
  baseline: CategoryBaseline;
  maxReference: MaxReference;
  multipliers: AttributeMultiplier[];
  mitigations: string[];
  alternatives: Alternative[];
  punchlines: string[];
}
