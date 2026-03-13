import type { CategorySlug, Alternative } from "@/lib/types";

export const mitigations: Record<CategorySlug, string[]> = {
  phones: [
    "Use your current phone for at least 3 years before upgrading — the biggest savings come from not manufacturing a new one.",
    "Buy refurbished flagship models instead of new — same specs, ~80% less embodied carbon.",
    "Trade in or recycle your old phone through authorized e-waste channels instead of letting it collect dust.",
  ],
  laptops: [
    "Upgrade RAM or storage instead of buying a new laptop — extends useful life by 2-3 years.",
    "Enable battery-saver and sleep modes; a laptop drawing less power daily adds up over its lifetime.",
    "Choose refurbished business-grade laptops — they are built to last and cost a fraction of new.",
  ],
  "ac-appliances": [
    "Set your AC to 24-25 degrees C — every degree lower increases energy use by roughly 6%.",
    "Clean filters monthly and service the unit annually to maintain peak efficiency.",
    "When replacing, always pick a 5-star BEE rated model — it pays for itself in electricity savings within 2-3 years.",
  ],
  "small-appliances": [
    "Avoid buying unitaskers — one good convection microwave can replace an air fryer and toaster oven.",
    "Unplug appliances when not in use; standby power across multiple gadgets adds up silently.",
    "Repair before replacing — most small appliance failures are fixable for under 500 rupees.",
  ],
  fashion: [
    "Build a capsule wardrobe with fewer, versatile pieces — 30 items can cover most occasions.",
    "Buy thrift or swap with friends before buying new; pre-loved clothing has near-zero manufacturing footprint.",
    "Wash clothes in cold water and air-dry — reduces per-garment energy use by over 50%.",
  ],
  sneakers: [
    "Rotate between 2 pairs instead of buying 4 — each pair lasts longer and total footprint drops.",
    "Look for brands with take-back or recycling programs for worn-out shoes.",
    "Choose sneakers with recycled uppers or natural rubber soles when available.",
  ],
  furniture: [
    "Check local second-hand marketplaces first — solid wood furniture outlasts most new flat-pack options.",
    "If buying new, choose FSC-certified wood to support responsible forestry.",
    "Refinish or reupholster existing furniture instead of replacing — saves 90%+ of embodied emissions.",
  ],
  vehicles: [
    "Keep your current vehicle well-maintained — proper tyre pressure alone improves mileage by 3-4%.",
    "If buying new, consider an EV or hybrid — lifetime fuel emissions drop 40-70% depending on your grid.",
    "Carpool or use public transit for daily commutes; reserve the car for longer trips.",
  ],
  flights: [
    "Take one fewer flight per year — a single avoided round trip saves more CO2 than most other lifestyle changes.",
    "Choose economy class; business class allocates 3x the per-passenger emissions.",
    "For distances under 500 km, compare train options — Indian railways emit roughly 1/10th per km versus flying.",
  ],
  "smart-home": [
    "Consolidate devices — a single hub can replace multiple standalone gadgets.",
    "Buy devices with long software support cycles so they do not become e-waste in 2 years.",
    "Use smart plugs with scheduling to actually reduce power draw instead of just monitoring it.",
  ],
};

export const alternatives: Record<CategorySlug, Alternative[]> = {
  phones: [
    { label: "Keep current phone", savingsPercent: 95, description: "Skip the upgrade cycle entirely and use your phone until it truly stops working." },
    { label: "Buy refurbished", savingsPercent: 80, description: "A factory-refurbished model delivers near-new performance with a fraction of the manufacturing footprint." },
    { label: "Choose a mid-range phone", savingsPercent: 35, description: "Mid-range chips are now fast enough for most users — skip the flagship premium." },
  ],
  laptops: [
    { label: "Upgrade components", savingsPercent: 85, description: "Adding RAM or swapping to an SSD extends your laptop's usable life by years." },
    { label: "Buy refurbished", savingsPercent: 75, description: "Enterprise-grade refurbished laptops are durable, affordable, and already manufactured." },
    { label: "Choose an ultrabook over gaming", savingsPercent: 40, description: "Unless you game daily, an ultrabook uses half the energy and lasts just as long." },
  ],
  "ac-appliances": [
    { label: "5-star rated model", savingsPercent: 40, description: "A 5-star BEE rated AC uses up to 40% less electricity than a 3-star equivalent." },
    { label: "Ceiling fan + cooler combo", savingsPercent: 70, description: "For moderate climates, a fan-cooler setup uses a fraction of AC energy." },
    { label: "Inverter technology", savingsPercent: 30, description: "Inverter compressors adjust speed rather than cycling on/off, saving energy continuously." },
  ],
  "small-appliances": [
    { label: "Multi-function appliance", savingsPercent: 50, description: "One convection microwave replaces three single-purpose gadgets." },
    { label: "Manual alternatives", savingsPercent: 90, description: "A moka pot, hand whisk, or stovetop pan do the job with zero electronics." },
    { label: "Buy commercial-grade", savingsPercent: 25, description: "Built to last 10+ years instead of 3, reducing long-term waste and replacement cycles." },
  ],
  fashion: [
    { label: "Thrift and second-hand", savingsPercent: 90, description: "Pre-owned clothing has almost zero new manufacturing emissions." },
    { label: "Capsule wardrobe", savingsPercent: 60, description: "Fewer, versatile pieces mean fewer purchases and less waste over time." },
    { label: "Organic and natural fibres", savingsPercent: 30, description: "Organic cotton and linen have lower chemical and water footprints than synthetic fabrics." },
  ],
  sneakers: [
    { label: "One quality pair per year", savingsPercent: 50, description: "A single well-made pair outlasts two cheap ones and halves total footprint." },
    { label: "Recycled-material sneakers", savingsPercent: 45, description: "Brands using recycled polyester and rubber cut embodied emissions significantly." },
    { label: "Resoling and repair", savingsPercent: 70, description: "A good cobbler can extend your favourite pair by another year or two." },
  ],
  furniture: [
    { label: "Buy used furniture", savingsPercent: 90, description: "Second-hand solid wood furniture is often better quality than new flat-pack." },
    { label: "Reclaimed wood", savingsPercent: 70, description: "Furniture from reclaimed timber skips the forestry and processing emissions entirely." },
    { label: "Refinish existing pieces", savingsPercent: 85, description: "A fresh coat of paint or new upholstery transforms old furniture at minimal environmental cost." },
  ],
  vehicles: [
    { label: "Maintain current vehicle", savingsPercent: 95, description: "Keeping your existing car running avoids the massive embodied cost of a new one." },
    { label: "Switch to EV", savingsPercent: 55, description: "Even on India's coal-heavy grid, EVs emit 40-60% less CO2 over their lifetime." },
    { label: "Two-wheeler instead of car", savingsPercent: 65, description: "For solo commutes, a two-wheeler uses a fraction of the fuel and materials." },
  ],
  flights: [
    { label: "Train for short distances", savingsPercent: 90, description: "Indian railways emit roughly one-tenth the CO2 per passenger-km versus domestic flights." },
    { label: "Fly economy", savingsPercent: 65, description: "Economy class allocates 3x fewer emissions per seat than business class." },
    { label: "Reduce one round trip per year", savingsPercent: 50, description: "Cutting a single return flight often saves more CO2 than all other daily habits combined." },
  ],
  "smart-home": [
    { label: "Consolidate to fewer devices", savingsPercent: 55, description: "A single hub with integrations replaces multiple standalone gadgets." },
    { label: "Choose long-support brands", savingsPercent: 40, description: "Devices with 5+ years of updates avoid premature e-waste." },
    { label: "Skip smart, use timers", savingsPercent: 80, description: "A simple mechanical timer on a power strip achieves most smart-plug benefits at zero e-waste." },
  ],
};

export const punchlines: Record<CategorySlug, string[]> = {
  phones: [
    "Your new phone has 48 megapixels. The planet preferred the old 12.",
    "Upgrading every year is not illegal. Just expensive — for Earth.",
    "That unboxing video cost more carbon than a week of driving.",
    "The best feature of your current phone? It already exists.",
  ],
  laptops: [
    "Your laptop has 32 GB of RAM and 32 kg of embodied carbon.",
    "RGB lighting: makes your desk glow, makes the grid groan.",
    "That 0.3 GHz speed bump cost a small forest worth of emissions.",
    "The greenest laptop is the one you are already typing on.",
  ],
  "ac-appliances": [
    "Comfort at 18 degrees. Discomfort for the next generation.",
    "Your AC works harder than you do — and the planet pays its overtime.",
    "A 3-star rating sounds decent until you see the electricity bill. And the emissions.",
    "Cooling one room, warming the whole planet. Classic.",
  ],
  "small-appliances": [
    "You bought an air fryer to be healthy. The planet's cholesterol went up.",
    "If convenience had a carbon bill, your kitchen counter is a gold mine.",
    "That gadget saves you 4 minutes. Costs the planet 4 years of landfill.",
    "One more appliance, one more thing to forget to unplug.",
  ],
  fashion: [
    "Fast fashion: arrives in 2 days, lasts 2 washes, lingers in a landfill for 200 years.",
    "Your wardrobe has 80 outfits. You wear 8. The planet paid for all 80.",
    "Polyester is just fossil fuel you can wear. Think about that.",
    "The most sustainable outfit? The one already in your closet.",
  ],
  sneakers: [
    "Fresh kicks, stale planet.",
    "Three pairs a year. Your feet are happy. The ocean is not.",
    "Every sneaker has a sole. Not every purchase has a reason.",
    "Limited edition drops, unlimited edition emissions.",
  ],
  furniture: [
    "That flat-pack bookshelf has seen more countries than you have.",
    "Built to assemble in 20 minutes. Built to last about 20 months.",
    "Your grandparents' furniture survived decades. Yours survived one move.",
    "If it comes with an Allen key, it probably comes with a short lifespan.",
  ],
  vehicles: [
    "Your new SUV has 7 seats. It usually carries 1 person and 6 empty guilt trips.",
    "Maintaining your old car is boring. But so is breathable air, apparently.",
    "A new car loses 20% value driving off the lot. The planet loses more.",
    "Four wheels, one driver, zero carpooling. Peak efficiency.",
  ],
  flights: [
    "One business class ticket emits more than some people do in a month.",
    "You flew 2 hours to skip an 8-hour train ride. The atmosphere noticed.",
    "Weekend getaway by air: 3 days of fun, 300 kg of CO2.",
    "Frequent flyer miles are loyalty points for climate change.",
  ],
  "smart-home": [
    "Your smart bulb needs firmware updates. A regular bulb just needs electricity.",
    "You automated your lights. The planet automated its warming.",
    "4 smart speakers, 3 cameras, 2 hubs, and a partridge in a landfill.",
    "Your home got smarter. Its carbon footprint did not.",
  ],
};
