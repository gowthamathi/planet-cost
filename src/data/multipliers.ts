import type { AttributeMultiplier } from "@/lib/types";

export const multipliers: AttributeMultiplier[] = [
  // ============================================================
  // PHONES
  // ============================================================
  // action
  { categorySlug: "phones", attributeId: "action", value: "upgrade", multipliers: { embodiedCO2e: 1.0, usePhaseEnergy: 1.0, lifespan: 1.0 } },
  { categorySlug: "phones", attributeId: "action", value: "keep", multipliers: { embodiedCO2e: 0.05, usePhaseEnergy: 1.0, lifespan: 1.0 } },
  { categorySlug: "phones", attributeId: "action", value: "replace-broken", multipliers: { embodiedCO2e: 0.8, usePhaseEnergy: 1.0, lifespan: 1.0 } },
  // tier
  { categorySlug: "phones", attributeId: "tier", value: "budget", multipliers: { embodiedCO2e: 0.6, usePhaseEnergy: 0.8, materialsIntensity: "low" } },
  { categorySlug: "phones", attributeId: "tier", value: "mid", multipliers: { embodiedCO2e: 1.0, usePhaseEnergy: 1.0, materialsIntensity: "medium" } },
  { categorySlug: "phones", attributeId: "tier", value: "flagship", multipliers: { embodiedCO2e: 1.4, usePhaseEnergy: 1.2, materialsIntensity: "high" } },
  { categorySlug: "phones", attributeId: "tier", value: "ultra", multipliers: { embodiedCO2e: 1.8, usePhaseEnergy: 1.4, materialsIntensity: "high" } },
  // screen_size
  { categorySlug: "phones", attributeId: "screen_size", value: "small", multipliers: { embodiedCO2e: 0.85, usePhaseEnergy: 0.85 } },
  { categorySlug: "phones", attributeId: "screen_size", value: "standard", multipliers: { embodiedCO2e: 1.0, usePhaseEnergy: 1.0 } },
  { categorySlug: "phones", attributeId: "screen_size", value: "large", multipliers: { embodiedCO2e: 1.15, usePhaseEnergy: 1.15 } },

  // ============================================================
  // LAPTOPS
  // ============================================================
  // type
  { categorySlug: "laptops", attributeId: "type", value: "ultrabook", multipliers: { embodiedCO2e: 1.1, usePhaseEnergy: 0.7, materialsIntensity: "medium" } },
  { categorySlug: "laptops", attributeId: "type", value: "standard", multipliers: { embodiedCO2e: 1.0, usePhaseEnergy: 1.0, materialsIntensity: "medium" } },
  { categorySlug: "laptops", attributeId: "type", value: "gaming", multipliers: { embodiedCO2e: 1.4, usePhaseEnergy: 2.0, materialsIntensity: "high" } },
  { categorySlug: "laptops", attributeId: "type", value: "workstation", multipliers: { embodiedCO2e: 1.5, usePhaseEnergy: 1.8, materialsIntensity: "high" } },
  // screen_size
  { categorySlug: "laptops", attributeId: "screen_size", value: "13", multipliers: { embodiedCO2e: 0.9, usePhaseEnergy: 0.85 } },
  { categorySlug: "laptops", attributeId: "screen_size", value: "14", multipliers: { embodiedCO2e: 1.0, usePhaseEnergy: 1.0 } },
  { categorySlug: "laptops", attributeId: "screen_size", value: "15", multipliers: { embodiedCO2e: 1.1, usePhaseEnergy: 1.1 } },
  { categorySlug: "laptops", attributeId: "screen_size", value: "17", multipliers: { embodiedCO2e: 1.25, usePhaseEnergy: 1.25 } },
  // usage
  { categorySlug: "laptops", attributeId: "usage", value: "light", multipliers: { usePhaseEnergy: 0.5, lifespan: 1.2 } },
  { categorySlug: "laptops", attributeId: "usage", value: "moderate", multipliers: { usePhaseEnergy: 1.0, lifespan: 1.0 } },
  { categorySlug: "laptops", attributeId: "usage", value: "heavy", multipliers: { usePhaseEnergy: 1.6, lifespan: 0.8 } },

  // ============================================================
  // AC-APPLIANCES
  // ============================================================
  // appliance_type
  { categorySlug: "ac-appliances", attributeId: "appliance_type", value: "ac", multipliers: { embodiedCO2e: 1.0, usePhaseEnergy: 1.0, wasteRisk: "medium" } },
  { categorySlug: "ac-appliances", attributeId: "appliance_type", value: "fridge", multipliers: { embodiedCO2e: 0.8, usePhaseEnergy: 0.7, wasteRisk: "medium" } },
  { categorySlug: "ac-appliances", attributeId: "appliance_type", value: "washer", multipliers: { embodiedCO2e: 0.7, usePhaseEnergy: 0.4, wasteRisk: "low" } },
  { categorySlug: "ac-appliances", attributeId: "appliance_type", value: "dishwasher", multipliers: { embodiedCO2e: 0.65, usePhaseEnergy: 0.5, wasteRisk: "low" } },
  // size
  { categorySlug: "ac-appliances", attributeId: "size", value: "small", multipliers: { embodiedCO2e: 0.7, usePhaseEnergy: 0.7 } },
  { categorySlug: "ac-appliances", attributeId: "size", value: "medium", multipliers: { embodiedCO2e: 1.0, usePhaseEnergy: 1.0 } },
  { categorySlug: "ac-appliances", attributeId: "size", value: "large", multipliers: { embodiedCO2e: 1.4, usePhaseEnergy: 1.4 } },
  // star_rating
  { categorySlug: "ac-appliances", attributeId: "star_rating", value: "3", multipliers: { usePhaseEnergy: 1.0 } },
  { categorySlug: "ac-appliances", attributeId: "star_rating", value: "4", multipliers: { usePhaseEnergy: 0.8 } },
  { categorySlug: "ac-appliances", attributeId: "star_rating", value: "5", multipliers: { usePhaseEnergy: 0.6 } },
  // usage_hours
  { categorySlug: "ac-appliances", attributeId: "usage_hours", value: "low", multipliers: { usePhaseEnergy: 0.5, lifespan: 1.2 } },
  { categorySlug: "ac-appliances", attributeId: "usage_hours", value: "medium", multipliers: { usePhaseEnergy: 1.0, lifespan: 1.0 } },
  { categorySlug: "ac-appliances", attributeId: "usage_hours", value: "high", multipliers: { usePhaseEnergy: 1.6, lifespan: 0.8 } },

  // ============================================================
  // SMALL-APPLIANCES
  // ============================================================
  // type
  { categorySlug: "small-appliances", attributeId: "type", value: "air-fryer", multipliers: { embodiedCO2e: 1.0, usePhaseEnergy: 1.0, wasteRisk: "medium" } },
  { categorySlug: "small-appliances", attributeId: "type", value: "coffee-machine", multipliers: { embodiedCO2e: 0.9, usePhaseEnergy: 0.8, wasteRisk: "medium" } },
  { categorySlug: "small-appliances", attributeId: "type", value: "microwave", multipliers: { embodiedCO2e: 1.1, usePhaseEnergy: 1.2, wasteRisk: "medium" } },
  { categorySlug: "small-appliances", attributeId: "type", value: "toaster-oven", multipliers: { embodiedCO2e: 0.85, usePhaseEnergy: 0.9, wasteRisk: "low" } },
  // usage
  { categorySlug: "small-appliances", attributeId: "usage", value: "daily", multipliers: { usePhaseEnergy: 1.4, lifespan: 0.8 } },
  { categorySlug: "small-appliances", attributeId: "usage", value: "few-times-week", multipliers: { usePhaseEnergy: 1.0, lifespan: 1.0 } },
  { categorySlug: "small-appliances", attributeId: "usage", value: "occasional", multipliers: { usePhaseEnergy: 0.4, lifespan: 1.3 } },
  // size
  { categorySlug: "small-appliances", attributeId: "size", value: "compact", multipliers: { embodiedCO2e: 0.7, usePhaseEnergy: 0.75 } },
  { categorySlug: "small-appliances", attributeId: "size", value: "standard", multipliers: { embodiedCO2e: 1.0, usePhaseEnergy: 1.0 } },
  { categorySlug: "small-appliances", attributeId: "size", value: "large", multipliers: { embodiedCO2e: 1.3, usePhaseEnergy: 1.3 } },

  // ============================================================
  // FASHION
  // ============================================================
  // type
  { categorySlug: "fashion", attributeId: "type", value: "fast", multipliers: { embodiedCO2e: 1.0, wasteRisk: "high", lifespan: 0.5 } },
  { categorySlug: "fashion", attributeId: "type", value: "durable", multipliers: { embodiedCO2e: 1.3, wasteRisk: "low", lifespan: 2.0 } },
  { categorySlug: "fashion", attributeId: "type", value: "thrift", multipliers: { embodiedCO2e: 0.1, wasteRisk: "low", lifespan: 0.8 } },
  // material
  { categorySlug: "fashion", attributeId: "material", value: "polyester", multipliers: { embodiedCO2e: 1.2, materialsIntensity: "high", wasteRisk: "high" } },
  { categorySlug: "fashion", attributeId: "material", value: "cotton", multipliers: { embodiedCO2e: 1.0, materialsIntensity: "medium", wasteRisk: "medium" } },
  { categorySlug: "fashion", attributeId: "material", value: "organic", multipliers: { embodiedCO2e: 0.7, materialsIntensity: "low", wasteRisk: "low" } },
  // pieces_per_year
  { categorySlug: "fashion", attributeId: "pieces_per_year", value: "few", multipliers: { embodiedCO2e: 0.5, usePhaseEnergy: 0.5 } },
  { categorySlug: "fashion", attributeId: "pieces_per_year", value: "moderate", multipliers: { embodiedCO2e: 1.0, usePhaseEnergy: 1.0 } },
  { categorySlug: "fashion", attributeId: "pieces_per_year", value: "many", multipliers: { embodiedCO2e: 2.0, usePhaseEnergy: 1.5 } },

  // ============================================================
  // SNEAKERS
  // ============================================================
  // tier
  { categorySlug: "sneakers", attributeId: "tier", value: "budget", multipliers: { embodiedCO2e: 0.7, materialsIntensity: "low", lifespan: 0.7 } },
  { categorySlug: "sneakers", attributeId: "tier", value: "mid", multipliers: { embodiedCO2e: 1.0, materialsIntensity: "medium", lifespan: 1.0 } },
  { categorySlug: "sneakers", attributeId: "tier", value: "premium", multipliers: { embodiedCO2e: 1.5, materialsIntensity: "high", lifespan: 1.3 } },
  // pairs_per_year
  { categorySlug: "sneakers", attributeId: "pairs_per_year", value: "1", multipliers: { embodiedCO2e: 1.0 } },
  { categorySlug: "sneakers", attributeId: "pairs_per_year", value: "2", multipliers: { embodiedCO2e: 2.0 } },
  { categorySlug: "sneakers", attributeId: "pairs_per_year", value: "3+", multipliers: { embodiedCO2e: 3.5 } },
  // material
  { categorySlug: "sneakers", attributeId: "material", value: "synthetic", multipliers: { embodiedCO2e: 1.0, materialsIntensity: "medium", wasteRisk: "high" } },
  { categorySlug: "sneakers", attributeId: "material", value: "leather", multipliers: { embodiedCO2e: 1.4, materialsIntensity: "high", wasteRisk: "medium" } },
  { categorySlug: "sneakers", attributeId: "material", value: "recycled", multipliers: { embodiedCO2e: 0.5, materialsIntensity: "low", wasteRisk: "low" } },

  // ============================================================
  // FURNITURE
  // ============================================================
  // type
  { categorySlug: "furniture", attributeId: "type", value: "engineered", multipliers: { embodiedCO2e: 1.0, lifespan: 0.7, wasteRisk: "medium" } },
  { categorySlug: "furniture", attributeId: "type", value: "solid", multipliers: { embodiedCO2e: 1.3, lifespan: 2.0, wasteRisk: "low" } },
  { categorySlug: "furniture", attributeId: "type", value: "metal", multipliers: { embodiedCO2e: 1.5, lifespan: 1.8, wasteRisk: "low" } },
  { categorySlug: "furniture", attributeId: "type", value: "used", multipliers: { embodiedCO2e: 0.1, lifespan: 0.8, wasteRisk: "low" } },
  // size
  { categorySlug: "furniture", attributeId: "size", value: "small", multipliers: { embodiedCO2e: 0.5, materialsIntensity: "low" } },
  { categorySlug: "furniture", attributeId: "size", value: "medium", multipliers: { embodiedCO2e: 1.0, materialsIntensity: "medium" } },
  { categorySlug: "furniture", attributeId: "size", value: "large", multipliers: { embodiedCO2e: 1.8, materialsIntensity: "high" } },
  // material_source
  { categorySlug: "furniture", attributeId: "material_source", value: "unknown", multipliers: { embodiedCO2e: 1.0, wasteRisk: "high" } },
  { categorySlug: "furniture", attributeId: "material_source", value: "certified", multipliers: { embodiedCO2e: 0.85, wasteRisk: "medium" } },
  { categorySlug: "furniture", attributeId: "material_source", value: "reclaimed", multipliers: { embodiedCO2e: 0.3, wasteRisk: "low" } },

  // ============================================================
  // VEHICLES
  // ============================================================
  // vehicle_type
  { categorySlug: "vehicles", attributeId: "vehicle_type", value: "car", multipliers: { embodiedCO2e: 1.0, usePhaseEnergy: 1.0, materialsIntensity: "medium" } },
  { categorySlug: "vehicles", attributeId: "vehicle_type", value: "suv", multipliers: { embodiedCO2e: 1.4, usePhaseEnergy: 1.5, materialsIntensity: "high" } },
  { categorySlug: "vehicles", attributeId: "vehicle_type", value: "two-wheeler", multipliers: { embodiedCO2e: 0.3, usePhaseEnergy: 0.35, materialsIntensity: "low" } },
  // fuel
  { categorySlug: "vehicles", attributeId: "fuel", value: "petrol", multipliers: { embodiedCO2e: 1.0, usePhaseEnergy: 1.0 } },
  { categorySlug: "vehicles", attributeId: "fuel", value: "diesel", multipliers: { embodiedCO2e: 1.05, usePhaseEnergy: 0.9 } },
  { categorySlug: "vehicles", attributeId: "fuel", value: "ev", multipliers: { embodiedCO2e: 1.3, usePhaseEnergy: 0.3 } },
  { categorySlug: "vehicles", attributeId: "fuel", value: "hybrid", multipliers: { embodiedCO2e: 1.15, usePhaseEnergy: 0.6 } },
  // action
  { categorySlug: "vehicles", attributeId: "action", value: "new", multipliers: { embodiedCO2e: 1.0, lifespan: 1.0 } },
  { categorySlug: "vehicles", attributeId: "action", value: "upgrade", multipliers: { embodiedCO2e: 0.7, lifespan: 0.8 } },
  { categorySlug: "vehicles", attributeId: "action", value: "maintain", multipliers: { embodiedCO2e: 0.05, lifespan: 1.0 } },

  // ============================================================
  // FLIGHTS
  // ============================================================
  // distance
  { categorySlug: "flights", attributeId: "distance", value: "short", multipliers: { embodiedCO2e: 0.4, usePhaseEnergy: 0.4 } },
  { categorySlug: "flights", attributeId: "distance", value: "medium", multipliers: { embodiedCO2e: 1.0, usePhaseEnergy: 1.0 } },
  { categorySlug: "flights", attributeId: "distance", value: "long", multipliers: { embodiedCO2e: 2.5, usePhaseEnergy: 2.5 } },
  // class
  { categorySlug: "flights", attributeId: "class", value: "economy", multipliers: { usePhaseEnergy: 1.0 } },
  { categorySlug: "flights", attributeId: "class", value: "premium-economy", multipliers: { usePhaseEnergy: 1.6 } },
  { categorySlug: "flights", attributeId: "class", value: "business", multipliers: { usePhaseEnergy: 3.0 } },
  // frequency
  { categorySlug: "flights", attributeId: "frequency", value: "1", multipliers: { embodiedCO2e: 1.0, usePhaseEnergy: 1.0 } },
  { categorySlug: "flights", attributeId: "frequency", value: "2-4", multipliers: { embodiedCO2e: 3.0, usePhaseEnergy: 3.0 } },
  { categorySlug: "flights", attributeId: "frequency", value: "5+", multipliers: { embodiedCO2e: 6.0, usePhaseEnergy: 6.0 } },

  // ============================================================
  // SMART-HOME
  // ============================================================
  // device_type
  { categorySlug: "smart-home", attributeId: "device_type", value: "speaker", multipliers: { embodiedCO2e: 1.0, usePhaseEnergy: 1.0, wasteRisk: "medium" } },
  { categorySlug: "smart-home", attributeId: "device_type", value: "camera", multipliers: { embodiedCO2e: 0.8, usePhaseEnergy: 1.3, wasteRisk: "medium" } },
  { categorySlug: "smart-home", attributeId: "device_type", value: "bulb", multipliers: { embodiedCO2e: 0.3, usePhaseEnergy: 0.5, wasteRisk: "low" } },
  { categorySlug: "smart-home", attributeId: "device_type", value: "hub", multipliers: { embodiedCO2e: 1.2, usePhaseEnergy: 0.8, wasteRisk: "medium" } },
  // quantity
  { categorySlug: "smart-home", attributeId: "quantity", value: "1", multipliers: { embodiedCO2e: 1.0, usePhaseEnergy: 1.0 } },
  { categorySlug: "smart-home", attributeId: "quantity", value: "2-3", multipliers: { embodiedCO2e: 2.5, usePhaseEnergy: 2.5 } },
  { categorySlug: "smart-home", attributeId: "quantity", value: "4+", multipliers: { embodiedCO2e: 5.0, usePhaseEnergy: 5.0 } },
  // replace_frequency
  { categorySlug: "smart-home", attributeId: "replace_frequency", value: "rarely", multipliers: { embodiedCO2e: 0.6, lifespan: 1.5, wasteRisk: "low" } },
  { categorySlug: "smart-home", attributeId: "replace_frequency", value: "sometimes", multipliers: { embodiedCO2e: 1.0, lifespan: 1.0, wasteRisk: "medium" } },
  { categorySlug: "smart-home", attributeId: "replace_frequency", value: "often", multipliers: { embodiedCO2e: 1.8, lifespan: 0.6, wasteRisk: "high" } },
];
