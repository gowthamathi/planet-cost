import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Methodology — Planet Cost",
  description: "How we calculate Planet Cost Scores. Transparent, honest, open to correction.",
};

export default function MethodologyPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
      <h1 className="text-2xl sm:text-3xl font-bold text-text-primary mb-2">
        Methodology
      </h1>
      <p className="text-text-secondary mb-8">
        How we calculate Planet Cost Scores. We prioritize honesty over precision.
      </p>

      <section className="space-y-8">
        {/* Score Formula */}
        <div>
          <h2 className="text-lg font-semibold text-text-primary mb-3">
            The Planet Cost Score (0–100)
          </h2>
          <p className="text-sm text-text-secondary mb-4">
            Higher = worse for the planet. The score is a weighted index of four components:
          </p>
          <div className="bg-surface-secondary rounded-xl border border-border-subtle p-4">
            <div className="space-y-3">
              {[
                { label: "Embodied Footprint", weight: "35%", desc: "Manufacturing, materials, and shipping — the CO₂ baked in before you use it." },
                { label: "Use-Phase Footprint", weight: "30%", desc: "Energy consumed during typical use over its lifetime." },
                { label: "Materials Intensity", weight: "15%", desc: "How much water, mined materials, and rare earths went in." },
                { label: "Waste & End-of-Life Risk", weight: "20%", desc: "Repairability, recyclability, toxic components." },
              ].map((item) => (
                <div key={item.label} className="flex gap-3">
                  <span className="shrink-0 font-mono text-xs font-semibold bg-planet-50 text-planet-900 px-2 py-1 rounded-lg">
                    {item.weight}
                  </span>
                  <div>
                    <p className="text-sm font-medium text-text-primary">{item.label}</p>
                    <p className="text-xs text-text-muted">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Data Sources */}
        <div>
          <h2 className="text-lg font-semibold text-text-primary mb-3">
            Where our data comes from
          </h2>
          <p className="text-sm text-text-secondary mb-3">
            We use a three-tier data model:
          </p>
          <div className="space-y-3">
            {[
              { tier: "A", label: "Category baselines", desc: "Public LCA (Life Cycle Assessment) averages from academic and industry sources. Think: 'a typical smartphone' or 'a typical 1.5-ton AC'." },
              { tier: "B", label: "Attribute multipliers", desc: "Adjustments based on your selections — screen size, efficiency rating, usage hours. These shift the baseline up or down." },
              { tier: "C", label: "Brand overrides", desc: "Specific data when we have it (rare in v1). We'll expand this with better data over time." },
            ].map((item) => (
              <div key={item.tier} className="flex gap-3 text-sm">
                <span className="shrink-0 w-7 h-7 flex items-center justify-center bg-gray-100 text-text-secondary font-mono font-bold rounded-lg text-xs">
                  {item.tier}
                </span>
                <div>
                  <p className="font-medium text-text-primary">{item.label}</p>
                  <p className="text-xs text-text-muted">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Confidence Levels */}
        <div>
          <h2 className="text-lg font-semibold text-text-primary mb-3">
            Confidence levels
          </h2>
          <div className="space-y-2">
            {[
              { level: "High", dots: "●●●", desc: "Based on peer-reviewed LCA data with minimal multiplier stacking." },
              { level: "Medium", dots: "●●○", desc: "Based on category averages with 1-2 attribute adjustments." },
              { level: "Low", dots: "●○○", desc: "Estimated from limited data or heavy multiplier stacking. Directionally correct, not precise." },
            ].map((item) => (
              <div key={item.level} className="flex items-start gap-3 text-sm">
                <span className="shrink-0 font-mono text-xs">{item.dots}</span>
                <div>
                  <span className="font-medium text-text-primary">{item.level}: </span>
                  <span className="text-text-muted">{item.desc}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Important Caveats */}
        <div>
          <h2 className="text-lg font-semibold text-text-primary mb-3">
            What we don&apos;t capture (yet)
          </h2>
          <ul className="space-y-1.5 text-sm text-text-secondary">
            <li className="flex gap-2">
              <span className="text-text-muted">•</span>
              Full supply chain (Scope 3) emissions beyond manufacturing
            </li>
            <li className="flex gap-2">
              <span className="text-text-muted">•</span>
              Marginal grid emissions (we use India average: 0.75 kg CO₂e/kWh)
            </li>
            <li className="flex gap-2">
              <span className="text-text-muted">•</span>
              Water footprint in detail (approximated via Materials Intensity)
            </li>
            <li className="flex gap-2">
              <span className="text-text-muted">•</span>
              Social and labor impacts
            </li>
            <li className="flex gap-2">
              <span className="text-text-muted">•</span>
              Scores are comparable within a category, not across categories
            </li>
          </ul>
        </div>

        {/* Corrections */}
        <div className="bg-planet-50 rounded-xl p-5 border border-planet-100">
          <h2 className="text-lg font-semibold text-planet-900 mb-2">
            Think we got something wrong?
          </h2>
          <p className="text-sm text-planet-900/70 mb-3">
            We&apos;d rather be corrected than wrong. If you have better data,
            peer-reviewed sources, or spotted an error — we want to hear it.
          </p>
          <a
            href="mailto:hello@planetcost.earth"
            className="inline-flex items-center gap-2 text-sm font-medium text-planet-900 hover:underline"
          >
            Suggest a correction →
          </a>
        </div>
      </section>
    </div>
  );
}
