import type { CategoryBaseline, MaxReference, CategorySlug } from "@/lib/types";

// ---------------------------------------------------------------------------
// Tier A: Category Baselines
// Research-backed reference values for the "typical" product in each category.
// usePhaseCO2ePerYear = usePhaseKwhPerYear * 0.75 (global avg grid factor)
// unless the category is fuel-based (vehicles, flights) where CO2e is direct.
// ---------------------------------------------------------------------------

export const baselines: Record<CategorySlug, CategoryBaseline> = {
  phones: {
    slug: "phones",
    embodiedCO2eKg: 65,
    usePhaseKwhPerYear: 6,
    usePhaseCO2ePerYear: 4.5, // 6 * 0.75
    lifespanYears: 3,
    materialsIntensity: "high",
    wasteRisk: "high",
    recyclabilityPercent: 15,
    confidence: "high",
    sources: [
      "Ericsson LCA Smartphone Study (2024)",
      "Apple Environmental Progress Report (2024)",
      "ITU E-waste Monitor (2024)",
    ],
    lastUpdated: "2026-03-01",
  },

  laptops: {
    slug: "laptops",
    embodiedCO2eKg: 350,
    usePhaseKwhPerYear: 45,
    usePhaseCO2ePerYear: 33.75, // 45 * 0.75
    lifespanYears: 4.5,
    materialsIntensity: "high",
    wasteRisk: "medium",
    recyclabilityPercent: 25,
    confidence: "high",
    sources: [
      "Dell Product Carbon Footprint Reports (2024)",
      "Circular Computing LCA Study (2023)",
      "IEA Energy Efficiency Data (2024)",
    ],
    lastUpdated: "2026-03-01",
  },

  "ac-appliances": {
    slug: "ac-appliances",
    embodiedCO2eKg: 750,
    usePhaseKwhPerYear: 1500,
    usePhaseCO2ePerYear: 1125, // 1500 * 0.75
    lifespanYears: 10,
    materialsIntensity: "high",
    wasteRisk: "high",
    recyclabilityPercent: 30,
    confidence: "medium",
    sources: [
      "BEE India Star Rating Database (2025)",
      "IEA Cooling Report (2024)",
      "UNEP Refrigerant GWP Data (2023)",
    ],
    lastUpdated: "2026-03-01",
  },

  "small-appliances": {
    slug: "small-appliances",
    embodiedCO2eKg: 40,
    usePhaseKwhPerYear: 75,
    usePhaseCO2ePerYear: 56.25, // 75 * 0.75
    lifespanYears: 5,
    materialsIntensity: "medium",
    wasteRisk: "medium",
    recyclabilityPercent: 40,
    confidence: "medium",
    sources: [
      "EU Ecodesign Preparatory Study (2024)",
      "IEA Energy Efficiency Data (2024)",
      "WRAP Product Sustainability Forum (2023)",
    ],
    lastUpdated: "2026-03-01",
  },

  fashion: {
    slug: "fashion",
    embodiedCO2eKg: 12,
    usePhaseKwhPerYear: 5,
    usePhaseCO2ePerYear: 3.75, // 5 * 0.75
    lifespanYears: 1.5,
    materialsIntensity: "medium",
    wasteRisk: "high",
    recyclabilityPercent: 10,
    confidence: "medium",
    sources: [
      "WRAP Textiles Carbon Footprint Study (2023)",
      "Quantis Measuring Fashion Report (2018)",
      "Ellen MacArthur Foundation Textiles Economy (2024)",
    ],
    lastUpdated: "2026-03-01",
  },

  sneakers: {
    slug: "sneakers",
    embodiedCO2eKg: 14,
    usePhaseKwhPerYear: 0,
    usePhaseCO2ePerYear: 0,
    lifespanYears: 2,
    materialsIntensity: "medium",
    wasteRisk: "high",
    recyclabilityPercent: 5,
    confidence: "medium",
    sources: [
      "MIT Material Systems Lab Sneaker LCA (2021)",
      "Nike FY2024 Impact Report",
      "Quantis Footwear LCA Study (2018)",
    ],
    lastUpdated: "2026-03-01",
  },

  furniture: {
    slug: "furniture",
    embodiedCO2eKg: 150,
    usePhaseKwhPerYear: 0,
    usePhaseCO2ePerYear: 0,
    lifespanYears: 10,
    materialsIntensity: "medium",
    wasteRisk: "low",
    recyclabilityPercent: 50,
    confidence: "low",
    sources: [
      "IKEA Sustainability Report (2024)",
      "EU Furniture PEF Study (2023)",
      "WRAP Furniture Flow Data (2023)",
    ],
    lastUpdated: "2026-03-01",
  },

  vehicles: {
    slug: "vehicles",
    embodiedCO2eKg: 8000,
    usePhaseKwhPerYear: 0, // fuel-based, not electricity
    usePhaseCO2ePerYear: 2000, // ~12000 km/yr at 165 g CO2e/km (India avg petrol car)
    lifespanYears: 12,
    materialsIntensity: "high",
    wasteRisk: "medium",
    recyclabilityPercent: 85,
    confidence: "high",
    sources: [
      "ICCT India Vehicle Emissions Report (2024)",
      "IEA Global EV Outlook (2025)",
      "Argonne GREET Model (2024)",
    ],
    lastUpdated: "2026-03-01",
  },

  flights: {
    slug: "flights",
    embodiedCO2eKg: 0, // no embodied; fuel-only per flight
    usePhaseKwhPerYear: 0,
    usePhaseCO2ePerYear: 500, // one medium-haul economy flight (~2500 km)
    lifespanYears: 1, // per-flight basis
    materialsIntensity: "low",
    wasteRisk: "low",
    recyclabilityPercent: 0,
    confidence: "medium",
    sources: [
      "ICAO Carbon Emissions Calculator (2024)",
      "DEFRA Emission Factors (2025)",
      "atmosfair Flight Emissions Data (2024)",
    ],
    lastUpdated: "2026-03-01",
  },

  "smart-home": {
    slug: "smart-home",
    embodiedCO2eKg: 20,
    usePhaseKwhPerYear: 20,
    usePhaseCO2ePerYear: 15, // 20 * 0.75
    lifespanYears: 4,
    materialsIntensity: "high",
    wasteRisk: "high",
    recyclabilityPercent: 10,
    confidence: "low",
    sources: [
      "IEA Connected Devices Report (2024)",
      "Amazon Sustainability Report (2024)",
      "WEEE Forum E-waste Data (2024)",
    ],
    lastUpdated: "2026-03-01",
  },
};

// ---------------------------------------------------------------------------
// Max References (worst plausible case for each category)
// Used to normalize scores onto a 0-100 planet cost scale.
// maxLifetimeCO2eKg = embodied + (usePhaseCO2ePerYear * lifespan) for worst case
// maxAnnualCO2eKg = embodied/lifespan + usePhaseCO2ePerYear for worst case
// ---------------------------------------------------------------------------

export const maxReferences: Record<CategorySlug, MaxReference> = {
  // Ultra-flagship replaced every year: ~120 kg embodied, 8 kWh/yr use
  phones: {
    maxLifetimeCO2eKg: 126, // 120 + (8 * 0.75 * 1)
    maxAnnualCO2eKg: 126,   // replaced yearly so lifetime = annual
  },

  // High-end gaming laptop, 3yr lifespan: ~600 kg embodied, 200 kWh/yr
  laptops: {
    maxLifetimeCO2eKg: 1050, // 600 + (200 * 0.75 * 3)
    maxAnnualCO2eKg: 350,    // 600/3 + 150
  },

  // 2-ton inverter AC running 12 hrs/day in hot climate: ~1000 kg embodied, 2500 kWh/yr
  "ac-appliances": {
    maxLifetimeCO2eKg: 19750, // 1000 + (2500 * 0.75 * 10)
    maxAnnualCO2eKg: 1975,    // 1000/10 + 1875
  },

  // Large oven + heavy daily use: ~100 kg embodied, 300 kWh/yr
  "small-appliances": {
    maxLifetimeCO2eKg: 1225, // 100 + (300 * 0.75 * 5)
    maxAnnualCO2eKg: 245,   // 100/5 + 225
  },

  // Ultra-fast fashion wardrobe (50 items/yr): ~600 kg embodied, 100 kWh/yr washing
  fashion: {
    maxLifetimeCO2eKg: 675, // 600 + (100 * 0.75 * 1)
    maxAnnualCO2eKg: 675,   // replaced yearly
  },

  // Collector buying premium sneakers frequently: ~30 kg per pair, 4 pairs/yr
  sneakers: {
    maxLifetimeCO2eKg: 120, // 4 pairs * 30 kg each
    maxAnnualCO2eKg: 120,
  },

  // Large hardwood sofa set: ~500 kg embodied, 15yr lifespan
  furniture: {
    maxLifetimeCO2eKg: 500,
    maxAnnualCO2eKg: 50, // 500/10
  },

  // New large SUV: ~15000 kg embodied, 3500 kg CO2e/yr fuel (poor efficiency)
  vehicles: {
    maxLifetimeCO2eKg: 57000, // 15000 + (3500 * 12)
    maxAnnualCO2eKg: 4750,    // 15000/12 + 3500
  },

  // Frequent long-haul flyer: ~12 long-haul flights/yr at 2000 kg each
  flights: {
    maxLifetimeCO2eKg: 24000, // 12 * 2000
    maxAnnualCO2eKg: 24000,
  },

  // Full smart home (20+ devices): ~400 kg embodied, 200 kWh/yr
  "smart-home": {
    maxLifetimeCO2eKg: 1000, // 400 + (200 * 0.75 * 4)
    maxAnnualCO2eKg: 250,    // 400/4 + 150
  },
};
