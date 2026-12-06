import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PostCard from "@/components/magazine/PostCard";
import { newsletterIssues, newsletterTopics } from "@/lib/data";
import { enrichPostContent } from "@/lib/article-bodies";
import { fetchSeo } from "@/lib/cms";
import { applyPublishSchedule } from "@/lib/publish-schedule";
import { buildSiteMetadata, getPublicSiteUrl } from "@/lib/seo";
import {
  allTopicSlugs,
  slugToTopic,
  topicBlurb,
  topicHref,
  topicToSlug,
} from "@/lib/topics";

export const revalidate = 3600;

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return allTopicSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const topic = slugToTopic(slug);
  if (!topic) return { title: "Topic not found" };

  const seo = await fetchSeo();
  const count = applyPublishSchedule(newsletterIssues).filter(
    (p) => p.topic === topic
  ).length;

  return buildSiteMetadata(seo, {
    title: `${topic} articles | PixelNoryx`,
    description: `${topicBlurb(topic)} Browse ${count} free ${topic} guides on PixelNoryx.`,
    path: topicHref(topic),
  });
}

export default async function TopicPage({ params }: PageProps) {
  const { slug } = await params;
  const topic = slugToTopic(slug);
  if (!topic) notFound();

  const posts = applyPublishSchedule(
    newsletterIssues.map((p) => enrichPostContent({ ...p }))
  ).filter((p) => p.topic === topic);

  const siteUrl = getPublicSiteUrl();
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `${topic} articles`,
    description: topicBlurb(topic),
    url: `${siteUrl}${topicHref(topic)}`,
    isPartOf: { "@type": "WebSite", name: "PixelNoryx", url: siteUrl },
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
        <nav className="text-sm text-muted" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-primary">
            Home
          </Link>
          <span className="mx-2">/</span>
          <Link href="/archive" className="hover:text-primary">
            Archive
          </Link>
          <span className="mx-2">/</span>
          <span className="text-foreground">{topic}</span>
        </nav>

        <p className="section-subtitle mt-6">Topic</p>
        <h1 className="section-title mt-2">{topic}</h1>
        <p className="mt-3 max-w-2xl text-muted">{topicBlurb(topic)}</p>
        <p className="mt-2 text-sm text-muted">
          {posts.length} published {posts.length === 1 ? "article" : "articles"} · Updated regularly
        </p>

        <div className="mb-8 mt-8 flex flex-wrap gap-2">
          <Link
            href="/archive"
            className="border border-border bg-white px-4 py-2 text-xs font-bold uppercase tracking-wide hover:border-primary"
          >
            All
          </Link>
          {newsletterTopics.map((t) => (
            <Link
              key={t}
              href={topicHref(t)}
              className={
                topicToSlug(t) === slug
                  ? "bg-primary px-4 py-2 text-xs font-bold uppercase tracking-wide text-white"
                  : "border border-border bg-white px-4 py-2 text-xs font-bold uppercase tracking-wide hover:border-primary"
              }
            >
              {t}
            </Link>
          ))}
        </div>

        {posts.length === 0 ? (
          <p className="rounded-lg border border-dashed border-border px-6 py-10 text-center text-sm text-muted">
            No published posts in {topic} yet. Check back soon or browse the{" "}
            <Link href="/archive" className="text-primary hover:underline">
              full archive
            </Link>
            .
          </p>
        ) : (
          <div className="grid gap-8 sm:grid-cols-2">
            {posts.map((post) => (
              <PostCard key={post.slug} post={post} variant="standard" />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
