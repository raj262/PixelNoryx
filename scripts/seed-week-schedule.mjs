import { PrismaClient } from "@prisma/client";
import { readFileSync } from "fs";
import { resolve } from "path";

function loadEnvFile(name) {
  try {
    const text = readFileSync(resolve(process.cwd(), name), "utf8");
    for (const line of text.split(/\r?\n/)) {
      const m = line.match(/^([^#=]+)=(.*)$/);
      if (!m) continue;
      const key = m[1].trim();
      let val = m[2].trim();
      if (
        (val.startsWith('"') && val.endsWith('"')) ||
        (val.startsWith("'") && val.endsWith("'"))
      ) {
        val = val.slice(1, -1);
      }
      if (!process.env[key]) process.env[key] = val;
    }
  } catch {
    /* ok */
  }
}

loadEnvFile(".env.local");
loadEnvFile(".env");

/** Go live at 02:30 UTC ≈ 08:00 IST on that calendar day. */
const posts = [
  {
    issueNumber: 49,
    slug: "react-server-components-data-fetching",
    title: "React Server Components Data Fetching: Patterns That Stay Fast and Clear",
    excerpt:
      "Fetch on the server by default, stream wisely, and push client JS only where interactivity needs it. A practical RSC playbook for Next.js App Router teams.",
    preview:
      "RSC is not “no JavaScript.” It is a boundary decision. Here is how to fetch data without turning every page into a waterwall of awaits.",
    topic: "React.js",
    tags: ["React.js", "RSC", "Next.js", "Performance", "App Router"],
    image:
      "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=1200&q=80",
    readTime: "10 min read",
    publishedAt: "2026-12-07T02:30:00.000Z",
    metaTitle: "React Server Components Data Fetching Patterns (Next.js)",
    metaDescription:
      "Practical RSC data fetching for Next.js App Router: server-side fetch, parallel loading, Suspense, caching, and clear rules for when client components are required.",
    metaKeywords:
      "React Server Components data fetching, Next.js RSC patterns, App Router fetch, RSC Suspense",
  },
  {
    issueNumber: 50,
    slug: "laravel-form-request-api-validation",
    title: "Laravel Form Requests for APIs: Clean Validation Without Fat Controllers",
    excerpt:
      "Move rules, authorize logic, and normalized input into Form Requests so API controllers stay thin — and error JSON stays consistent for every client.",
    preview:
      "If your controller starts with 40 lines of Validator::make, you are paying interest on every new endpoint.",
    topic: "Laravel",
    tags: ["Laravel", "Validation", "API", "Form Request", "Best Practices"],
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1200&q=80",
    readTime: "9 min read",
    publishedAt: "2026-12-08T02:30:00.000Z",
    metaTitle: "Laravel Form Requests for APIs: Validation Best Practices",
    metaDescription:
      "Structure Laravel API validation with Form Requests: authorize rules, custom messages, prepareForValidation, and consistent 422 responses for SPA and mobile clients.",
    metaKeywords:
      "Laravel Form Request, Laravel API validation, 422 JSON Laravel, thin Laravel controllers",
  },
  {
    issueNumber: 51,
    slug: "saas-free-trial-conversion-playbook",
    title: "SaaS Free Trial Conversion Playbook: From Signup to Paid Without Dark Patterns",
    excerpt:
      "Trials fail when activation is vague. Map the aha moment, time-box nudges, and price the upgrade around proven value — not countdown panic.",
    preview:
      "Card-upfront vs freemium arguments miss the point: if users never reach value, neither model converts.",
    topic: "SaaS",
    tags: ["SaaS", "Conversion", "Trials", "Onboarding", "Growth"],
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&q=80",
    readTime: "10 min read",
    publishedAt: "2026-12-09T02:30:00.000Z",
    metaTitle: "SaaS Free Trial Conversion Playbook (No Dark Patterns)",
    metaDescription:
      "Convert SaaS free trials ethically: define activation, run a 7-day nudge plan, design upgrade moments, and measure trial-to-paid without fake urgency.",
    metaKeywords:
      "SaaS free trial conversion, trial to paid playbook, SaaS activation metric",
  },
  {
    issueNumber: 52,
    slug: "laravel-api-rate-limiting-guide",
    title: "Laravel API Rate Limiting Done Right: Buckets, Keys, and Friendly 429s",
    excerpt:
      "Throttle abuse without locking out real users. Design rate limiters by route group, API token, and IP — plus clear Retry-After responses clients can handle.",
    preview:
      "A global 60/minute cap is not a strategy. Here is how to rate-limit Laravel APIs by identity, route cost, and burst needs.",
    topic: "APIs",
    tags: ["APIs", "Laravel", "Security", "Rate Limiting", "Redis"],
    image:
      "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=1200&q=80",
    readTime: "10 min read",
    publishedAt: "2026-12-10T02:30:00.000Z",
    metaTitle: "Laravel API Rate Limiting: Keys, Buckets, and 429 UX",
    metaDescription:
      "Implement Laravel API rate limiting by user, token, and route cost. Configure RateLimiter, Redis-backed counters, Retry-After headers, and client-friendly 429 responses.",
    metaKeywords:
      "Laravel rate limiting, API throttling Laravel, RateLimiter Laravel, 429 Retry-After",
  },
  {
    issueNumber: 53,
    slug: "empty-states-that-convert",
    title: "Empty States That Convert: Turn First-Run Silence into Activation",
    excerpt:
      "Blank screens kill activation. Design empty states with one clear next step, sample data options, and copy that teaches without condescension.",
    preview:
      "Your onboarding ends and the dashboard is empty. That silence is where trials die — unless the empty state does real work.",
    topic: "UI/UX",
    tags: ["UI/UX", "Onboarding", "SaaS", "Activation", "Design"],
    image:
      "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=1200&q=80",
    readTime: "8 min read",
    publishedAt: "2026-12-11T02:30:00.000Z",
    metaTitle: "Empty States That Convert: SaaS Activation UI Patterns",
    metaDescription:
      "Design empty states that drive activation: primary CTA, secondary sample data, helpful copy, and anti-patterns that stall SaaS and tool onboarding.",
    metaKeywords:
      "empty state UX, SaaS activation empty state, onboarding UI patterns",
  },
  {
    issueNumber: 54,
    slug: "laravel-cart-abandonment-recovery",
    title: "Cart Abandonment Recovery for Laravel Stores: Emails, Holds, and Honest UX",
    excerpt:
      "Most carts die from friction, not lack of ads. Recover revenue with timed emails, stock holds, guest checkout fixes, and Laravel jobs you can actually maintain.",
    preview:
      "If your funnel leaks between cart and pay, more traffic just wastes ad spend. Fix recovery before you buy more clicks.",
    topic: "Ecommerce",
    tags: ["Ecommerce", "Laravel", "Email", "Conversion", "Queues"],
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1200&q=80",
    readTime: "10 min read",
    publishedAt: "2026-12-12T02:30:00.000Z",
    metaTitle: "Laravel Cart Abandonment Recovery: Emails & UX Checklist",
    metaDescription:
      "Recover abandoned carts in Laravel ecommerce: trigger rules, email sequence, queue jobs, stock holds, guest checkout fixes, and ethical discount tactics.",
    metaKeywords:
      "Laravel cart abandonment, ecommerce recovery emails, Laravel checkout conversion",
  },
  {
    issueNumber: 55,
    slug: "build-in-public-without-burnout",
    title: "Build in Public Without Burning Out: A Sustainable Cadence for Solo Founders",
    excerpt:
      "Sharing progress grows an audience — until it becomes a second full-time job. A weekly cadence, metrics that matter, and boundaries that keep you shipping.",
    preview:
      "If every day needs a thread to feel “legit,” you are optimizing for applause, not a product. Here is a calmer public-building system.",
    topic: "Startup",
    tags: ["Startup", "Indie Hacker", "Build in Public", "Productivity"],
    image:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&q=80",
    readTime: "9 min read",
    publishedAt: "2026-12-13T02:30:00.000Z",
    metaTitle: "Build in Public Without Burnout: Solo Founder Cadence",
    metaDescription:
      "Sustainable build-in-public habits for indie founders: weekly update templates, metrics that matter, privacy boundaries, and how to grow an audience without quitting the product.",
    metaKeywords:
      "build in public, indie hacker burnout, solo founder content cadence",
  },
];

const prisma = new PrismaClient();

async function main() {
  const admin = await prisma.user.findFirst({
    where: { role: "ADMIN" },
    orderBy: { createdAt: "asc" },
  });

  for (const p of posts) {
    const data = {
      issueNumber: p.issueNumber,
      slug: p.slug,
      title: p.title,
      excerpt: p.excerpt,
      preview: p.preview,
      content: `<p>${p.excerpt}</p><p>Full article body is served from the PixelNoryx content layer.</p>`,
      image: p.image,
      topic: p.topic,
      tags: JSON.stringify(p.tags),
      readTime: p.readTime,
      status: "PUBLISHED",
      featured: false,
      free: true,
      publishedAt: new Date(p.publishedAt),
      metaTitle: p.metaTitle,
      metaDescription: p.metaDescription,
      metaKeywords: p.metaKeywords,
      authorId: admin?.id ?? null,
    };

    await prisma.post.upsert({
      where: { slug: p.slug },
      update: data,
      create: data,
    });
    console.log("Scheduled", p.slug, p.publishedAt);
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
