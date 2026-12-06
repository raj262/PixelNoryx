import Link from "next/link";

/** Server-rendered copy so crawlers and AdSense reviewers see substantial About content. */
export default function AboutEditorial() {
  return (
    <section className="border-t border-border/70 bg-surface/40 py-14 sm:py-16">
      <div className="magazine-container max-w-3xl">
        <p className="section-subtitle">Editorial</p>
        <h2 className="section-title mt-2">Why PixelNoryx exists</h2>
        <div className="prose-magazine mt-6 space-y-4 text-sm leading-relaxed text-muted sm:text-base">
          <p>
            PixelNoryx is a free weekly developer dispatch focused on{" "}
            <strong className="text-foreground">shipping real products</strong> —
            React and Next.js fronts, Laravel APIs, SaaS packaging, and the
            operational details that usually get skipped in tutorial dumps.
          </p>
          <p>
            We publish original guides, incident explainers, and production
            checklists written from hands-on work: queues that fail quietly,
            pricing pages that confuse buyers, PHP security releases that need
            same-day patches, and UI patterns that convert without dark patterns.
          </p>
          <h3 className="pt-2 font-display text-lg font-bold text-foreground">
            What we cover
          </h3>
          <ul className="list-disc space-y-2 pl-5">
            <li>React, Next.js, and frontend architecture that stays maintainable</li>
            <li>Laravel APIs, queues, auth, and production hardening</li>
            <li>SaaS launch mechanics: pricing, onboarding, and retention basics</li>
            <li>UI/UX for developer tools and content products</li>
            <li>Practical DevOps notes when security or hosting incidents hit</li>
          </ul>
          <h3 className="pt-2 font-display text-lg font-bold text-foreground">
            Editorial standards
          </h3>
          <p>
            Every featured article should be useful without an account wall on
            core reading. We prefer concrete steps, copy-pasteable snippets, and
            clear “who this is for” framing over keyword stuffing. When we cover
            CVEs or third-party products, we cite public advisories and avoid
            exploit how-tos.
          </p>
          <p>
            Read our full{" "}
            <Link href="/editorial-policy" className="font-semibold text-primary hover:underline">
              editorial policy
            </Link>
            , browse the{" "}
            <Link href="/archive" className="font-semibold text-primary hover:underline">
              archive
            </Link>
            , or{" "}
            <Link href="/contact" className="font-semibold text-primary hover:underline">
              contact the editor
            </Link>{" "}
            for corrections and guest ideas.
          </p>
          <p className="text-xs text-muted/80">
            Site curated weekly · Last editorial refresh: 6 December 2026
          </p>
        </div>
      </div>
    </section>
  );
}
