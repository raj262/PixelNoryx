import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import SharePostButton from "@/components/magazine/SharePostButton";
import { buildPostMetadata, getPublicSiteUrl } from "@/lib/seo";
import { topicHref } from "@/lib/topics";
import PostCard from "@/components/magazine/PostCard";
import Sidebar from "@/components/magazine/Sidebar";
import PostMeta from "@/components/magazine/PostMeta";
import { getTopicColor } from "@/lib/topic-colors";
import PostComments from "@/components/comments/PostComments";
import SubscribeForm from "@/components/newsletter/SubscribeForm";
import { newsletterIssues } from "@/lib/data";
import { enrichPostContent } from "@/lib/article-bodies";
import { applyPublishSchedule, isPostLive } from "@/lib/publish-schedule";

export const revalidate = 3600;

interface PageProps {
  params: Promise<{ slug: string }>;
}

function getLocalLivePost(slug: string) {
  const post = newsletterIssues.find((p) => p.slug === slug);
  if (!post || !isPostLive(post)) return null;
  return enrichPostContent({ ...post });
}

export async function generateStaticParams() {
  return applyPublishSchedule(newsletterIssues).map((issue) => ({
    slug: issue.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const issue = getLocalLivePost(slug);
  if (!issue) return { title: "Not Found" };

  const siteUrl = getPublicSiteUrl();
  const title = issue.metaTitle?.trim() || issue.title;
  const description = issue.metaDescription?.trim() || issue.excerpt;
  const keywords =
    issue.metaKeywords?.length ? issue.metaKeywords : issue.tags ?? [];

  return buildPostMetadata(
    null,
    {
      title,
      description,
      keywords,
      canonical: `${siteUrl}/archive/${slug}`,
      robots: "index, follow",
      openGraph: {
        title,
        description,
        image: issue.image,
        url: `${siteUrl}/archive/${slug}`,
        type: "article",
      },
    },
    { title, description, image: issue.image }
  );
}

export default async function IssuePage({ params }: PageProps) {
  const { slug } = await params;
  const issue = getLocalLivePost(slug);
  if (!issue) notFound();

  const related = applyPublishSchedule(newsletterIssues)
    .filter((i) => i.slug !== slug)
    .slice(0, 2)
    .map((p) => enrichPostContent({ ...p }));

  const siteUrl = getPublicSiteUrl();
  const postUrl = `${siteUrl}/archive/${slug}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: issue.metaTitle || issue.title,
    description: issue.metaDescription || issue.excerpt,
    image: [issue.image],
    datePublished: issue.date,
    dateModified: issue.date,
    author: {
      "@type": "Person",
      name: issue.author,
    },
    publisher: {
      "@type": "Organization",
      name: "PixelNoryx",
      url: siteUrl,
    },
    mainEntityOfPage: postUrl,
    keywords: (issue.metaKeywords?.length ? issue.metaKeywords : issue.tags).join(
      ", "
    ),
  };

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
      { "@type": "ListItem", position: 2, name: "Archive", item: `${siteUrl}/archive` },
      {
        "@type": "ListItem",
        position: 3,
        name: issue.topic,
        item: `${siteUrl}${topicHref(issue.topic)}`,
      },
      { "@type": "ListItem", position: 4, name: issue.title, item: postUrl },
    ],
  };

  return (
    <div className="py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      <div className="magazine-container">
        <div className="flex flex-col gap-10 lg:flex-row">
          <article className="min-w-0 flex-1">
            <Link
              href="/archive"
              className="text-sm font-semibold text-primary hover:underline"
            >
              ← Back to archive
            </Link>

            {issue.sponsored && (
              <span className="mt-4 inline-block bg-primary px-2 py-0.5 text-[10px] font-bold uppercase text-white">
                Sponsored
              </span>
            )}

            <Link
              href={topicHref(issue.topic)}
              className={`category-badge mt-4 block ${getTopicColor(issue.topic)}`}
            >
              {issue.topic}
            </Link>

            <h1 className="mt-4 font-display text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
              {issue.title}
            </h1>

            <div className="mt-4">
              <PostMeta post={issue} showTopic={false} />
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <SharePostButton
                title={issue.title}
                url={postUrl}
                text={issue.excerpt}
              />
            </div>

            <div className="relative mt-8 aspect-[21/9] overflow-hidden">
              <Image
                src={issue.image}
                alt=""
                fill
                className="object-cover"
                priority
                sizes="(max-width: 1024px) 100vw, 800px"
              />
            </div>

            <div className="prose-article mt-10">
              <p className="text-xl font-medium text-foreground">{issue.preview}</p>
              <p>{issue.excerpt}</p>
              <div dangerouslySetInnerHTML={{ __html: issue.content }} />
            </div>

            <PostComments slug={slug} initialCount={issue.commentCount ?? 0} />

            <div className="mt-10 border border-border bg-surface p-8">
              <h2 className="font-display text-xl font-bold">Enjoyed this post?</h2>
              <p className="mt-2 text-sm text-muted">Subscribe for weekly issues.</p>
              <div className="mt-4 max-w-md">
                <SubscribeForm variant="inline" />
              </div>
            </div>

            {related.length > 0 && (
              <div className="mt-12">
                <h2 className="section-title mb-6 text-xl">Related Posts</h2>
                <div className="space-y-6">
                  {related.map((p) => (
                    <PostCard key={p.slug} post={p} variant="horizontal" />
                  ))}
                </div>
              </div>
            )}
          </article>

          <Sidebar />
        </div>
      </div>
    </div>
  );
}
