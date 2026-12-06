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

const posts = [
  {
    issueNumber: 47,
    slug: "nextjs-neon-production-checklist",
    title:
      "Next.js on Vercel + Neon Postgres: A Production Checklist That Actually Holds",
    excerpt:
      "From pooled DATABASE_URL to Prisma adapters, env hygiene, cold starts, and sitemap/canonical mistakes that quietly kill SEO — a field checklist for Next.js apps on Neon.",
    preview:
      "Your app works in preview. Production fails on idle DB connections, localhost canonicals, and missing env vars. Here is the checklist we use before every launch.",
    topic: "APIs",
    tags: ["Next.js", "Neon", "Vercel", "Postgres", "Production"],
    image:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1200&q=80",
    readTime: "11 min read",
    featured: true,
    publishedAt: new Date("2026-12-06T10:00:00.000Z"),
    metaTitle: "Next.js + Neon Production Checklist for Vercel Apps",
    metaDescription:
      "Ship a stable Next.js + Neon Postgres app on Vercel: pooled URLs, Prisma adapter, env checklist, SEO canonicals, cold starts, and post-deploy verification.",
    metaKeywords:
      "Next.js Neon Postgres, Vercel production checklist, Prisma Neon adapter, DATABASE_URL pooled, Next.js SEO canonical",
  },
  {
    issueNumber: 46,
    slug: "laravel-api-n-plus-one-debugging",
    title:
      "Stop Guessing: How to Find and Fix Laravel API N+1 Queries in One Afternoon",
    excerpt:
      "Slow JSON endpoints are often eager-loading problems in disguise. Learn a repeatable workflow with Laravel Debugbar/Telescope, eager loads, and API resource shaping.",
    preview:
      "If every list endpoint feels fine with 10 rows and dies at 500, you probably have an N+1 — here is how to prove it and fix it without a rewrite.",
    topic: "Laravel",
    tags: ["Laravel", "Performance", "API", "Eloquent", "Debugging"],
    image:
      "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1200&q=80",
    readTime: "10 min read",
    featured: false,
    publishedAt: new Date("2026-12-04T10:00:00.000Z"),
    metaTitle: "Fix Laravel API N+1 Queries: Detection and Eager Loading Guide",
    metaDescription:
      "Find Laravel N+1 queries in APIs with Telescope/query logs, fix them with eager loading and API Resources, and verify performance with realistic data sizes.",
    metaKeywords:
      "Laravel N+1, Eloquent eager loading, Laravel API performance, Laravel Telescope queries, fix slow Laravel API",
  },
];

const prisma = new PrismaClient();

async function main() {
  const admin = await prisma.user.findFirst({
    where: { role: "ADMIN" },
    orderBy: { createdAt: "asc" },
  });

  await prisma.post.updateMany({
    where: {
      featured: true,
      slug: { not: "nextjs-neon-production-checklist" },
    },
    data: { featured: false },
  });

  for (const p of posts) {
    const content = `<p>${p.excerpt}</p><p>Full article body is served from the PixelNoryx content layer.</p>`;
    await prisma.post.upsert({
      where: { slug: p.slug },
      update: {
        ...p,
        tags: JSON.stringify(p.tags),
        content,
        status: "PUBLISHED",
        free: true,
        authorId: admin?.id ?? null,
      },
      create: {
        ...p,
        tags: JSON.stringify(p.tags),
        content,
        status: "PUBLISHED",
        free: true,
        authorId: admin?.id ?? null,
      },
    });
    console.log("Published", p.slug);
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
