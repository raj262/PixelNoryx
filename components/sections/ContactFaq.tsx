import Link from "next/link";

const faqs = [
  {
    q: "How fast do you reply?",
    a: "We aim to answer sponsorship, partnership, and reader emails within 1–2 business days. Simple corrections are often faster.",
  },
  {
    q: "Can I guest post?",
    a: "Yes — pitch a specific production problem you solved (with outline and audience). We prefer original drafts over AI-spun SEO filler. See the editorial policy for standards.",
  },
  {
    q: "Do you offer sponsorships?",
    a: "Select sponsorships and newsletter mentions are available for developer tools that fit our audience. Include budget range, creative specs, and target dates in your message.",
  },
  {
    q: "How do I report a content error?",
    a: "Use this form or email us with the article URL, what is wrong, and a suggested correction. We update posts when the fix is verified.",
  },
];

export default function ContactFaq() {
  return (
    <section className="border-t border-border/70 py-14 sm:py-16">
      <div className="magazine-container max-w-3xl">
        <p className="section-subtitle">Help</p>
        <h2 className="section-title mt-2">Before you write</h2>
        <p className="mt-3 text-sm text-muted sm:text-base">
          Quick answers for common requests. Full standards live on our{" "}
          <Link href="/editorial-policy" className="font-semibold text-primary hover:underline">
            editorial policy
          </Link>
          .
        </p>
        <dl className="mt-8 space-y-6">
          {faqs.map((item) => (
            <div
              key={item.q}
              className="rounded-2xl border border-border/80 bg-white p-5 shadow-card sm:p-6"
            >
              <dt className="font-display text-base font-bold text-foreground">
                {item.q}
              </dt>
              <dd className="mt-2 text-sm leading-relaxed text-muted">{item.a}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
