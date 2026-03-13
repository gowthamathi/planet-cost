import type { Category } from "@/lib/types";

export const categories: Category[] = [
  {
    slug: "phones",
    name: "Phones",
    icon: "📱",
    tagline: "Your pocket's annual upgrade. Earth's annual headache.",
    attributes: [
      {
        id: "action",
        label: "What are you doing?",
        type: "select",
        options: [
          { value: "upgrade", label: "Buying new / upgrading", description: "Replacing a working phone" },
          { value: "keep", label: "Keeping current phone 1 more year", description: "The planet's favourite option" },
          { value: "replace-broken", label: "Replacing a broken phone", description: "Actually necessary" },
        ],
        default: "upgrade",
      },
      {
        id: "tier",
        label: "Phone tier",
        type: "select",
        options: [
          { value: "budget", label: "Budget (under ₹15K)" },
          { value: "mid", label: "Mid-range (₹15-35K)" },
          { value: "flagship", label: "Flagship (₹35K+)" },
          { value: "ultra", label: "Ultra/Pro Max (₹80K+)" },
        ],
        default: "mid",
      },
      {
        id: "screen_size",
        label: "Screen size",
        type: "select",
        options: [
          { value: "small", label: "Small (under 6.1\")" },
          { value: "standard", label: "Standard (6.1-6.5\")" },
          { value: "large", label: "Large (6.5\"+)" },
        ],
        default: "standard",
      },
    ],
    trendingComparison: {
      title: "New iPhone vs keeping yours 1 more year",
      productA: "Flagship upgrade",
      productB: "Keep current phone",
      presetAttributesA: { action: "upgrade", tier: "flagship", screen_size: "large" },
      presetAttributesB: { action: "keep", tier: "flagship", screen_size: "large" },
    },
  },
  {
    slug: "laptops",
    name: "Laptops",
    icon: "💻",
    tagline: "300 kg of CO₂ before you even open the lid.",
    attributes: [
      {
        id: "type",
        label: "Laptop type",
        type: "select",
        options: [
          { value: "ultrabook", label: "Ultrabook / Thin & light" },
          { value: "standard", label: "Standard laptop" },
          { value: "gaming", label: "Gaming laptop" },
          { value: "workstation", label: "Workstation / Creator" },
        ],
        default: "standard",
      },
      {
        id: "screen_size",
        label: "Screen size",
        type: "select",
        options: [
          { value: "13", label: "13 inch" },
          { value: "14", label: "14 inch" },
          { value: "15", label: "15-16 inch" },
          { value: "17", label: "17 inch+" },
        ],
        default: "14",
      },
      {
        id: "usage",
        label: "Daily usage",
        type: "select",
        options: [
          { value: "light", label: "Light (2-3 hrs/day)" },
          { value: "moderate", label: "Moderate (4-6 hrs/day)" },
          { value: "heavy", label: "Heavy (8+ hrs/day)" },
        ],
        default: "moderate",
      },
    ],
    trendingComparison: {
      title: "Gaming laptop vs ultrabook",
      productA: "Gaming laptop",
      productB: "Ultrabook",
      presetAttributesA: { type: "gaming", screen_size: "15", usage: "heavy" },
      presetAttributesB: { type: "ultrabook", screen_size: "14", usage: "moderate" },
    },
  },
  {
    slug: "ac-appliances",
    name: "AC & Appliances",
    icon: "❄️",
    tagline: "Cooling you down. Heating the planet up.",
    attributes: [
      {
        id: "appliance_type",
        label: "Appliance",
        type: "select",
        options: [
          { value: "ac", label: "Air Conditioner" },
          { value: "fridge", label: "Refrigerator" },
          { value: "washer", label: "Washing Machine" },
          { value: "dishwasher", label: "Dishwasher" },
        ],
        default: "ac",
      },
      {
        id: "size",
        label: "Size / Capacity",
        type: "select",
        options: [
          { value: "small", label: "Small (1 ton / 180L / 6kg)" },
          { value: "medium", label: "Medium (1.5 ton / 260L / 7kg)" },
          { value: "large", label: "Large (2 ton / 350L+ / 8kg+)" },
        ],
        default: "medium",
      },
      {
        id: "star_rating",
        label: "Energy star rating",
        type: "select",
        options: [
          { value: "3", label: "3 Star" },
          { value: "4", label: "4 Star" },
          { value: "5", label: "5 Star (Inverter)" },
        ],
        default: "3",
      },
      {
        id: "usage_hours",
        label: "Daily usage",
        type: "select",
        options: [
          { value: "low", label: "4-6 hours/day" },
          { value: "medium", label: "8-10 hours/day" },
          { value: "high", label: "12+ hours/day" },
        ],
        default: "medium",
      },
    ],
    featureDelta: {
      featureLabel: "Smart / WiFi connectivity",
      attributeId: "smart_features",
      behavioralNote: "Smart features add small manufacturing cost, but the real risk is behavioral — frictionless control encourages more usage. If it adds even 30 extra minutes/day, that dominates the impact.",
      extraMinutesPerDay: 30,
    },
    trendingComparison: {
      title: "1.5 ton 3-star vs 5-star inverter AC",
      productA: "3-Star AC",
      productB: "5-Star Inverter",
      presetAttributesA: { appliance_type: "ac", size: "medium", star_rating: "3", usage_hours: "medium" },
      presetAttributesB: { appliance_type: "ac", size: "medium", star_rating: "5", usage_hours: "medium" },
    },
  },
  {
    slug: "small-appliances",
    name: "Small Appliances",
    icon: "🍳",
    tagline: "Tiny gadgets. Not-so-tiny footprints.",
    attributes: [
      {
        id: "type",
        label: "Appliance type",
        type: "select",
        options: [
          { value: "air-fryer", label: "Air Fryer" },
          { value: "coffee-machine", label: "Coffee Machine" },
          { value: "microwave", label: "Microwave" },
          { value: "toaster-oven", label: "Toaster / Oven" },
        ],
        default: "air-fryer",
      },
      {
        id: "usage",
        label: "How often do you use it?",
        type: "select",
        options: [
          { value: "daily", label: "Daily" },
          { value: "few-times-week", label: "Few times a week" },
          { value: "occasional", label: "Occasionally (weekends)" },
        ],
        default: "few-times-week",
      },
      {
        id: "size",
        label: "Size",
        type: "select",
        options: [
          { value: "compact", label: "Compact" },
          { value: "standard", label: "Standard" },
          { value: "large", label: "Large / Family size" },
        ],
        default: "standard",
      },
    ],
  },
  {
    slug: "fashion",
    name: "Fashion",
    icon: "👕",
    tagline: "Fast fashion is slow poison. For the planet.",
    attributes: [
      {
        id: "type",
        label: "Type of fashion",
        type: "select",
        options: [
          { value: "fast", label: "Fast fashion (Zara, H&M, Shein)" },
          { value: "durable", label: "Durable / quality brand" },
          { value: "thrift", label: "Thrift / secondhand" },
        ],
        default: "fast",
      },
      {
        id: "material",
        label: "Primary material",
        type: "select",
        options: [
          { value: "polyester", label: "Polyester / Synthetic" },
          { value: "cotton", label: "Cotton" },
          { value: "organic", label: "Organic / Sustainable fibers" },
        ],
        default: "polyester",
      },
      {
        id: "pieces_per_year",
        label: "Pieces bought per year",
        type: "select",
        options: [
          { value: "few", label: "1-5 pieces" },
          { value: "moderate", label: "6-15 pieces" },
          { value: "many", label: "16+ pieces" },
        ],
        default: "moderate",
      },
    ],
    trendingComparison: {
      title: "Fast fashion haul vs 3 quality pieces",
      productA: "12 fast fashion pieces",
      productB: "3 quality pieces",
      presetAttributesA: { type: "fast", material: "polyester", pieces_per_year: "moderate" },
      presetAttributesB: { type: "durable", material: "cotton", pieces_per_year: "few" },
    },
  },
  {
    slug: "sneakers",
    name: "Sneakers",
    icon: "👟",
    tagline: "14 kg of CO₂. Per pair. Before your first step.",
    attributes: [
      {
        id: "tier",
        label: "Sneaker tier",
        type: "select",
        options: [
          { value: "budget", label: "Budget (under ₹3K)" },
          { value: "mid", label: "Mid-range (₹3-8K)" },
          { value: "premium", label: "Premium (₹8K+)" },
        ],
        default: "mid",
      },
      {
        id: "pairs_per_year",
        label: "Pairs bought per year",
        type: "select",
        options: [
          { value: "1", label: "1 pair" },
          { value: "2", label: "2 pairs" },
          { value: "3+", label: "3 or more pairs" },
        ],
        default: "1",
      },
      {
        id: "material",
        label: "Primary material",
        type: "select",
        options: [
          { value: "synthetic", label: "Synthetic / Plastic-based" },
          { value: "leather", label: "Leather" },
          { value: "recycled", label: "Recycled / Sustainable materials" },
        ],
        default: "synthetic",
      },
    ],
  },
  {
    slug: "furniture",
    name: "Furniture",
    icon: "🪑",
    tagline: "Your sofa has a past. Usually a forest.",
    attributes: [
      {
        id: "type",
        label: "Furniture type",
        type: "select",
        options: [
          { value: "engineered", label: "Engineered wood (MDF/particle board)" },
          { value: "solid", label: "Solid wood" },
          { value: "metal", label: "Metal / Steel" },
          { value: "used", label: "Secondhand / Refurbished" },
        ],
        default: "engineered",
      },
      {
        id: "size",
        label: "Size",
        type: "select",
        options: [
          { value: "small", label: "Small (chair, side table)" },
          { value: "medium", label: "Medium (desk, bookshelf)" },
          { value: "large", label: "Large (sofa, bed, wardrobe)" },
        ],
        default: "medium",
      },
      {
        id: "material_source",
        label: "Material source",
        type: "select",
        options: [
          { value: "unknown", label: "Unknown / Mass market" },
          { value: "certified", label: "FSC Certified / Sustainable" },
          { value: "reclaimed", label: "Reclaimed / Upcycled" },
        ],
        default: "unknown",
      },
    ],
  },
  {
    slug: "vehicles",
    name: "Cars & Two-wheelers",
    icon: "🚗",
    tagline: "6 tonnes of CO₂ before you turn the key.",
    attributes: [
      {
        id: "vehicle_type",
        label: "Vehicle type",
        type: "select",
        options: [
          { value: "car", label: "Car" },
          { value: "suv", label: "SUV" },
          { value: "two-wheeler", label: "Two-wheeler / Scooter" },
        ],
        default: "car",
      },
      {
        id: "fuel",
        label: "Fuel type",
        type: "select",
        options: [
          { value: "petrol", label: "Petrol" },
          { value: "diesel", label: "Diesel" },
          { value: "ev", label: "Electric (EV)" },
          { value: "hybrid", label: "Hybrid" },
        ],
        default: "petrol",
      },
      {
        id: "action",
        label: "What are you doing?",
        type: "select",
        options: [
          { value: "new", label: "Buying new" },
          { value: "upgrade", label: "Upgrading (current works fine)" },
          { value: "maintain", label: "Maintaining current vehicle" },
        ],
        default: "new",
      },
    ],
    trendingComparison: {
      title: "New petrol car vs maintaining old one",
      productA: "Buy new petrol car",
      productB: "Maintain current car",
      presetAttributesA: { vehicle_type: "car", fuel: "petrol", action: "new" },
      presetAttributesB: { vehicle_type: "car", fuel: "petrol", action: "maintain" },
    },
  },
  {
    slug: "flights",
    name: "Flights",
    icon: "✈️",
    tagline: "3 hours in the sky. 3 months of your carbon budget.",
    attributes: [
      {
        id: "distance",
        label: "Flight distance",
        type: "select",
        options: [
          { value: "short", label: "Short haul (under 1,500 km)" },
          { value: "medium", label: "Medium haul (1,500-4,000 km)" },
          { value: "long", label: "Long haul (4,000+ km)" },
        ],
        default: "medium",
      },
      {
        id: "class",
        label: "Travel class",
        type: "select",
        options: [
          { value: "economy", label: "Economy" },
          { value: "premium-economy", label: "Premium Economy" },
          { value: "business", label: "Business" },
        ],
        default: "economy",
      },
      {
        id: "frequency",
        label: "How often per year?",
        type: "select",
        options: [
          { value: "1", label: "1 flight / year" },
          { value: "2-4", label: "2-4 flights / year" },
          { value: "5+", label: "5+ flights / year (frequent)" },
        ],
        default: "2-4",
      },
    ],
  },
  {
    slug: "smart-home",
    name: "Smart Home",
    icon: "🔊",
    tagline: "Always listening. Always drawing power.",
    attributes: [
      {
        id: "device_type",
        label: "Device type",
        type: "select",
        options: [
          { value: "speaker", label: "Smart Speaker (Alexa, Google Home)" },
          { value: "camera", label: "Security Camera" },
          { value: "bulb", label: "Smart Bulbs / Plugs" },
          { value: "hub", label: "Smart Hub / Display" },
        ],
        default: "speaker",
      },
      {
        id: "quantity",
        label: "How many devices?",
        type: "select",
        options: [
          { value: "1", label: "1 device" },
          { value: "2-3", label: "2-3 devices" },
          { value: "4+", label: "4+ devices (whole home)" },
        ],
        default: "2-3",
      },
      {
        id: "replace_frequency",
        label: "How often do you upgrade?",
        type: "select",
        options: [
          { value: "rarely", label: "Rarely (4+ years)" },
          { value: "sometimes", label: "Sometimes (2-3 years)" },
          { value: "often", label: "Often (every year)" },
        ],
        default: "sometimes",
      },
    ],
  },
];

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}
