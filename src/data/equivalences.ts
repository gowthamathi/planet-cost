/**
 * Converts an annual CO2e figure (in kg) into relatable real-world equivalences.
 *
 * Conversion factors:
 * - Driving: ~165 g CO2 per km for an average Indian petrol car → 1 kg ≈ 6 km
 * - Home electricity: avg Indian household uses ~250 kWh/month at ~0.75 kg CO2/kWh
 *   → 250 × 0.75 = 187.5 kg CO2e per month
 * - Phone charging: ~5 g CO2 per full charge (5 Wh battery × grid factor)
 */
export function toEquivalences(
  annualCO2eKg: number,
): { label: string; value: number; unit: string }[] {
  return [
    {
      label: "driving a petrol car",
      value: Math.round(annualCO2eKg * 6),
      unit: "km",
    },
    {
      label: "of home electricity",
      value: +(annualCO2eKg / (250 * 0.75)).toFixed(1),
      unit: "months",
    },
    {
      label: "of charging your phone",
      value: Math.round(annualCO2eKg / 0.005),
      unit: "times",
    },
  ];
}
