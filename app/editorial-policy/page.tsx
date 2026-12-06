import type { Metadata } from "next";
import Link from "next/link";
import { fetchSeo } from "@/lib/cms";
import { buildSiteMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const seo = await fetchSeo();
  return buildSiteMetadata(seo, {
    title: "Editorial Policy",
    description:
      "How PixelNoryx researches, writes, updates, and corrects developer articles — our standards for accuracy, originality, and reader trust.",
    path: "/editorial-policy",
  });
}

export default function EditorialPolicyPage() {
  return (
    <div className="py-12 sm:py-16">
      <article className="magazine-container max-w-3xl">
        <p className="section-subtitle">Trust</p>
        <h1 className="section-title mt-2">Editorial policy</h1>
        <p className="mt-3 text-sm text-muted">Last updated: 6 December 2026</p>

        <div className="prose-magazine mt-8 space-y-5 text-sm leading-relaxed text-muted sm:text-base">
          <p>
            PixelNoryx publishes original developer content. This page explains how
            we create, review, and maintain that content so readers and partners
            know what to expect.
          </p>

          <h2 className="font-display text-xl font-bold text-foreground">Mission</h2>
          <p>
            Help builders ship faster with practical, honest guidance — not thin
            rewrites of documentation. We prioritize production lessons,
            checklists, and clear trade-offs.
          </p>

          <h2 className="font-display text-xl font-bold text-foreground">
            Originality and sourcing
          </h2>
          <ul className="list-disc space-y-2 pl-5">
            <li>Articles are written for PixelNoryx; we do not scrape or auto-spin third-party posts.</li>
            <li>Security and CVE coverage summarizes public advisories with patch guidance — never weaponized steps.</li>
            <li>Code samples are illustrative; always test in your own environment.</li>
            <li>We link to primary sources (official docs, changelogs, CERTs) when claims depend on them.</li>
          </ul>

          <h2 className="font-display text-xl font-bold text-foreground">
            Review and updates
          </h2>
          <p>
            Featured pieces are edited for clarity and technical accuracy before
            publishing. When platforms change (framework releases, security
            patches), we update or annotate articles rather than leaving broken
            advice live without notice.
          </p>

          <h2 className="font-display text-xl font-bold text-foreground">
            Corrections
          </h2>
          <p>
            Found an error? Email{" "}
            <a
              className="font-semibold text-primary hover:underline"
              href="mailto:designer.rajesh567@gmail.com"
            >
              designer.rajesh567@gmail.com
            </a>{" "}
            or use the{" "}
            <Link href="/contact" className="font-semibold text-primary hover:underline">
              contact form
            </Link>
            . Material corrections are noted in the article or changelog-style
            update line when appropriate.
          </p>

          <h2 className="font-display text-xl font-bold text-foreground">
            Advertising and sponsorships
          </h2>
          <p>
            Display ads (for example Google AdSense) may appear after policy
            approval. Sponsored placements, when accepted, are labeled. Editorial
            recommendations are not sold as covert ads.
          </p>

          <h2 className="font-display text-xl font-bold text-foreground">
            Comments and community
          </h2>
          <p>
            Comments should stay on-topic and respectful. Spam, harassment, and
            malware links are removed. Accounts that abuse the platform may be
            restricted.
          </p>

          <p className="pt-4">
            Related:{" "}
            <Link href="/about" className="text-primary hover:underline">
              About
            </Link>
            {" · "}
            <Link href="/privacy-policy" className="text-primary hover:underline">
              Privacy
            </Link>
            {" · "}
            <Link href="/archive" className="text-primary hover:underline">
              Archive
            </Link>
          </p>
        </div>
      </article>
    </div>
  );
}
