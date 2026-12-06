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

const slug = "laravel-rust-beta-what-php-devs-should-know";
const prisma = new PrismaClient();

async function main() {
  const admin = await prisma.user.findFirst({
    where: { role: "ADMIN" },
    orderBy: { createdAt: "asc" },
  });

  await prisma.post.updateMany({
    where: { featured: true, slug: { not: slug } },
    data: { featured: false },
  });

  const data = {
    issueNumber: 48,
    slug,
    title:
      "Laravel Rust Just Dropped in Beta — What PHP Developers Should Actually Do",
    excerpt:
      "Taylor’s team shipped Laravel conventions on Rust (Axum/Tokio): routing, ORM, queues, Inertia. Huge benchmarks, longer builds. Here is a calm take on when to try it — and when to stay on PHP.",
    preview:
      "18× throughput demos are exciting. Your production Laravel app still needs patches, tests, and customers. Here is how to evaluate Laravel Rust without FOMO.",
    content:
      "<p>Full article body is served from the PixelNoryx content layer.</p>",
    image:
      "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=1200&q=80",
    topic: "Laravel",
    tags: JSON.stringify([
      "Laravel",
      "Rust",
      "Performance",
      "Inertia",
      "Backend",
    ]),
    readTime: "9 min read",
    status: "PUBLISHED",
    featured: true,
    free: true,
    publishedAt: new Date("2026-12-06T12:30:00.000Z"),
    metaTitle: "Laravel Rust Beta Explained for PHP Developers (Dec 2026)",
    metaDescription:
      "Laravel Rust beta overview for PHP teams: conventions on Axum/Tokio, benchmark claims, Inertia support, cold build trade-offs, and when to experiment vs stay on Laravel PHP.",
    metaKeywords:
      "Laravel Rust, Laravel Rust beta, Laravel PHP vs Rust, Axum Tokio Laravel, Inertia React Laravel Rust",
    authorId: admin?.id ?? null,
  };

  await prisma.post.upsert({
    where: { slug },
    update: data,
    create: data,
  });

  console.log("Published", slug);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
