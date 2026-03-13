import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About — Planet Cost",
  description: "Why we built Planet Cost. The real price tag of convenience.",
};

export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
      <h1 className="text-2xl sm:text-3xl font-bold text-text-primary mb-2">
        About Planet Cost
      </h1>
      <p className="text-lg text-text-secondary mb-8">
        Every product screams its benefit to you.<br />
        We show the cost to the planet.
      </p>

      <div className="space-y-8">
        <section>
          <h2 className="text-lg font-semibold text-text-primary mb-2">
            Why this exists
          </h2>
          <p className="text-sm text-text-secondary leading-relaxed">
            You can check a product&apos;s price, ratings, delivery time — but not
            its environmental cost. We think that should change. Planet Cost gives
            you a &ldquo;nutrition label&rdquo; for your purchases: fast, comparable, and
            slightly uncomfortable.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-text-primary mb-2">
            Our approach
          </h2>
          <ul className="space-y-2 text-sm text-text-secondary">
            <li className="flex gap-2">
              <span className="text-planet-500 font-bold shrink-0">1.</span>
              <span><strong className="text-text-primary">Honest, not perfect.</strong> We&apos;d rather be directionally right and transparent than precise and opaque.</span>
            </li>
            <li className="flex gap-2">
              <span className="text-planet-500 font-bold shrink-0">2.</span>
              <span><strong className="text-text-primary">Witty, not preachy.</strong> Moralistic messaging makes people bounce. We go with factual and slightly savage.</span>
            </li>
            <li className="flex gap-2">
              <span className="text-planet-500 font-bold shrink-0">3.</span>
              <span><strong className="text-text-primary">Actionable, not paralyzing.</strong> Every cost card comes with mitigations and alternatives. We don&apos;t shame; we inform.</span>
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-text-primary mb-2">
            The tone
          </h2>
          <div className="bg-surface-secondary rounded-xl border border-border-subtle p-4 space-y-2">
            {[
              "Not illegal. Just expensive—for Earth.",
              "This feature saves you 12 seconds. Costs the planet 47 kg.",
              "If convenience had a bill, here it is.",
              "Your old phone still works. Just saying.",
            ].map((quote, i) => (
              <p key={i} className="text-sm text-text-secondary italic">
                &ldquo;{quote}&rdquo;
              </p>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-text-primary mb-2">
            What&apos;s next
          </h2>
          <ul className="space-y-1.5 text-sm text-text-secondary">
            <li className="flex gap-2">
              <span className="text-text-muted">→</span>
              More products and brand-specific data
            </li>
            <li className="flex gap-2">
              <span className="text-text-muted">→</span>
              &ldquo;Receipt mode&rdquo; — upload a shopping list, get a total planet cost
            </li>
            <li className="flex gap-2">
              <span className="text-text-muted">→</span>
              Community corrections and expert contributions
            </li>
            <li className="flex gap-2">
              <span className="text-text-muted">→</span>
              B2B widget for e-commerce product pages
            </li>
          </ul>
        </section>

        <section className="bg-surface-secondary rounded-xl border border-border-subtle p-5">
          <p className="text-xs text-text-muted">
            Planet Cost is not financial advice, legal advice, or a guilt trip.
            It&apos;s data, honestly presented, for people who want to know.
            All calculations are based on publicly available LCA research and
            are explained in our{" "}
            <a href="/methodology" className="underline hover:text-text-secondary">
              methodology
            </a>
            .
          </p>
        </section>
      </div>
    </div>
  );
}
