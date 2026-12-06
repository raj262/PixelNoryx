import type { Metadata } from "next";
import Link from "next/link";
import PostCard from "@/components/magazine/PostCard";
import Sidebar from "@/components/magazine/Sidebar";
import { newsletterIssues, newsletterTopics } from "@/lib/data";
import { enrichPostContent } from "@/lib/article-bodies";
import { fetchSeo } from "@/lib/api";
import { applyPublishSchedule } from "@/lib/publish-schedule";
import { buildSiteMetadata, getPublicSiteUrl } from "@/lib/seo";
import { topicHref } from "@/lib/topics";

export const revalidate = 3600;

export async function generateMetadata(): Promise<Metadata> {
  const seo = await fetchSeo();

  return buildSiteMetadata(seo, {
    title: "Archive | PixelNoryx",
    description:
      "Browse all PixelNoryx developer articles — React, Laravel, SaaS, APIs, UI/UX, and shipping guides. Free to read.",
    path: "/archive",
  });
}

export default async function ArchivePage() {
  const posts = applyPublishSchedule(
    newsletterIssues.map((p) => enrichPostContent({ ...p }))
  );
  const siteUrl = getPublicSiteUrl();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "PixelNoryx Archive",
    description:
      "Browse all PixelNoryx developer articles on React, Laravel, SaaS, APIs, and shipping.",
    url: `${siteUrl}/archive`,
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: posts.length,
      itemListElement: posts.map((post, i) => ({
        "@type": "ListItem",
        position: i + 1,
        url: `${siteUrl}/archive/${post.slug}`,
        name: post.title,
      })),
    },
  };

  return (
    <div className="py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="magazine-container">
        <p className="section-subtitle">Archive</p>
        <h1 className="section-title">Latest Posts</h1>
        <p className="mt-2 text-muted">
          {posts.length} free guides on React, Laravel, SaaS, and shipping digital products.
        </p>

        <div className="mb-8 mt-8 flex flex-wrap gap-2">
          <Link
            href="/archive"
            className="bg-primary px-4 py-2 text-xs font-bold uppercase tracking-wide text-white"
          >
            All
          </Link>
          {newsletterTopics.map((t) => (
            <Link
              key={t}
              href={topicHref(t)}
              className="border border-border bg-white px-4 py-2 text-xs font-bold uppercase tracking-wide hover:border-primary"
            >
              {t}
            </Link>
          ))}
        </div>

        <div className="mt-10 flex flex-col gap-10 lg:flex-row">
          <div className="min-w-0 flex-1">
            <div className="grid gap-8 sm:grid-cols-2">
              {posts.map((post) => (
                <PostCard key={post.slug} post={post} variant="standard" />
              ))}
            </div>
          </div>
          <Sidebar />
        </div>
      </div>
    </div>
  );
}
