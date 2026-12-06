import type { MetadataRoute } from "next";
import { newsletterIssues, newsletterTopics } from "@/lib/data";
import { applyPublishSchedule } from "@/lib/publish-schedule";
import { topicHref } from "@/lib/topics";

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.pixelnoryx.com"
).replace(/\/$/, "");

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();

  const staticPages: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}/`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 1,
    },
    {
      url: `${SITE_URL}/features`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/about`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/contact`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/editorial-policy`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${SITE_URL}/privacy-policy`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.4,
    },
    {
      url: `${SITE_URL}/disclaimer`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${SITE_URL}/terms-and-conditions`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.4,
    },
    {
      url: `${SITE_URL}/archive`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.8,
    },
  ];

  // Clean topic paths — query URLs (?topic=) inflate GSC "not indexed" counts.
  const topicPages: MetadataRoute.Sitemap = newsletterTopics.map((topic) => ({
    url: `${SITE_URL}${topicHref(topic)}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.7,
  }));

  const liveLocal = applyPublishSchedule(newsletterIssues);
  const slugs = new Set(liveLocal.map((p) => p.slug));

  try {
    const { prisma } = await import("@/lib/db");
    const dbPosts = await prisma.post.findMany({
      where: {
        status: "PUBLISHED",
        OR: [{ publishedAt: null }, { publishedAt: { lte: now } }],
      },
      select: { slug: true, updatedAt: true, publishedAt: true },
    });
    for (const post of dbPosts) {
      if (post.slug) slugs.add(post.slug);
    }
  } catch {
    // Neon unavailable at build — local articles still cover the sitemap.
  }

  const articlePages: MetadataRoute.Sitemap = [...slugs].map((slug) => {
    const local = liveLocal.find((p) => p.slug === slug);
    return {
      url: `${SITE_URL}/archive/${slug}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: local?.featured ? 0.9 : 0.8,
    };
  });

  return [...staticPages, ...topicPages, ...articlePages];
}
