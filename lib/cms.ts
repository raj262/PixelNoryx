import type { AdGradientKey } from "@/lib/ad-gradients";
import type { AdPlacement } from "@/lib/ads";
import type { SiteBootstrap } from "@/lib/cms-types";
import { adPlacements as fallbackAds } from "@/lib/ads";
import {
  faqs as fallbackFaqs,
  footerLinks as fallbackFooterLinks,
  navLinks as fallbackNavLinks,
  newsletterIssues as fallbackPosts,
  newsletterTopics as fallbackTopics,
  siteConfig as fallbackSiteConfig,
  socialLinks as fallbackSocialLinks,
  socialStats as fallbackSocialStats,
  subscribeBenefits as fallbackSubscribeBenefits,
  testimonials as fallbackTestimonials,
  getIssueBySlug as fallbackGetIssueBySlug,
} from "@/lib/data";
import type { NewsletterIssue } from "@/lib/types";
import { enrichPostContent } from "@/lib/article-bodies";
import { applyPublishSchedule, isPostLive } from "@/lib/publish-schedule";

import { apiUrl } from "@/lib/api-config";
import { normalizeMediaUrl } from "@/lib/media";

const REVALIDATE = 60;
/** Keep short — dead Hostinger API was adding ~8s to every page. */
const TIMEOUT_MS = 900;

function isRemoteCmsEnabled() {
  if (process.env.USE_REMOTE_CMS === "true") return true;
  if (process.env.USE_REMOTE_CMS === "false") return false;
  const url = process.env.NEXT_PUBLIC_API_URL ?? "";
  // Default off for the expired admin.rajeshcodes.in host.
  if (!url || url.includes("admin.rajeshcodes.in")) return false;
  return true;
}

async function apiGet<T>(path: string): Promise<T | null> {
  if (!isRemoteCmsEnabled()) return null;
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), TIMEOUT_MS);
    const res = await fetch(apiUrl(path, { server: true }), {
      next: { revalidate: REVALIDATE },
      signal: controller.signal,
    });
    clearTimeout(timeout);
    if (!res.ok) return null;
    const json = (await res.json()) as { data: T };
    return json.data;
  } catch {
    return null;
  }
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function mapPost(raw: any): NewsletterIssue {
  const seo = raw.seo ?? {};
  const keywords = Array.isArray(seo.keywords)
    ? seo.keywords
    : typeof raw.meta_keywords === "string"
      ? raw.meta_keywords.split(",").map((k: string) => k.trim()).filter(Boolean)
      : undefined;

  return enrichPostContent({
    id: raw.id,
    issueNumber: raw.issueNumber ?? raw.issue_number,
    slug: raw.slug,
    title: raw.title,
    excerpt: raw.excerpt ?? "",
    preview: raw.preview ?? "",
    content: raw.content ?? "",
    image: normalizeMediaUrl(raw.image ?? ""),
    topic: raw.topic ?? raw.category ?? "Frontend",
    author: raw.author ?? "PixelNoryx",
    authorRole: raw.authorRole ?? raw.author_role ?? "Editor",
    date: raw.date ?? "",
    readTime: raw.readTime ?? raw.read_time ?? "5 min read",
    tags: raw.tags ?? [],
    featured: Boolean(raw.featured ?? raw.is_featured),
    free: raw.free !== false,
    sponsored: Boolean(raw.sponsored ?? raw.is_sponsored),
    commentCount: raw.commentCount ?? raw.comment_count ?? 0,
    metaTitle: raw.metaTitle ?? raw.meta_title ?? seo.title,
    metaDescription: raw.metaDescription ?? raw.meta_description ?? seo.description,
    metaKeywords: raw.metaKeywords ?? keywords,
  });
}

/** Ensure local published articles appear even when CMS API is missing them. */
export function mergeLocalPosts(apiPosts: NewsletterIssue[]): NewsletterIssue[] {
  const bySlug = new Map<string, NewsletterIssue>();

  for (const post of apiPosts) {
    bySlug.set(post.slug, post);
  }

  for (const local of fallbackPosts) {
    if (!bySlug.has(local.slug)) {
      bySlug.set(local.slug, enrichPostContent({ ...local }));
    }
  }

  return applyPublishSchedule(
    Array.from(bySlug.values()).sort(
      (a, b) => (b.issueNumber ?? 0) - (a.issueNumber ?? 0)
    )
  );
}

function mapAds(raw?: Record<string, AdPlacement>): Record<string, AdPlacement> {
  if (!raw || Object.keys(raw).length === 0) {
    return { ...fallbackAds };
  }

  const mapped: Record<string, AdPlacement> = {};
  for (const [key, ad] of Object.entries(raw)) {
    mapped[key] = {
      id: ad.id ?? key,
      size: ad.size as AdPlacement["size"],
      title: ad.title,
      subtitle: ad.subtitle,
      cta: ad.cta,
      href: ad.href,
      sponsor: ad.sponsor,
      gradient: (ad.gradient ?? "brand") as AdGradientKey,
    };
  }
  return mapped;
}

export function buildFallbackBootstrap(): SiteBootstrap {
  return {
    settings: {
      name: fallbackSiteConfig.name,
      tagline: fallbackSiteConfig.tagline,
      description: fallbackSiteConfig.description,
      subscriberCount: fallbackSiteConfig.subscriberCount,
      frequency: fallbackSiteConfig.frequency,
      contactEmail: "designer.rajesh567@gmail.com",
      communitySize: "25K+",
      author: { ...fallbackSiteConfig.author },
      socialStats: [...fallbackSocialStats],
      socialLinks: [...fallbackSocialLinks],
      navLinks: [...fallbackNavLinks],
      footerLinks: { ...fallbackFooterLinks },
      subscribeBenefits: [...fallbackSubscribeBenefits],
    },
    categories: fallbackTopics.map((name) => ({
      name,
      slug: name.toLowerCase().replace(/\./g, ""),
      href: `/topics/${name
        .trim()
        .toLowerCase()
        .replace(/\./g, "")
        .replace(/\//g, "-")
        .replace(/\s+/g, "-")
        .replace(/[^a-z0-9-]/g, "")}`,
    })),
    topics: [...fallbackTopics],
    posts: mergeLocalPosts(fallbackPosts.map((post) => enrichPostContent({ ...post }))),
    faqs: [...fallbackFaqs],
    testimonials: [...fallbackTestimonials],
    ads: mapAds(undefined),
    ai: { enabled: false, configured: false, ready: false, label: "PixelNoryx AI" },
    whatsapp: {
      enabled: false,
      number: "",
      displayNumber: "",
      message: "",
      url: null,
    },
    legalPages: [
      { slug: "privacy-policy", title: "Privacy Policy", path: "/privacy-policy" },
      { slug: "disclaimer", title: "Disclaimer", path: "/disclaimer" },
      {
        slug: "terms-and-conditions",
        title: "Terms and Conditions",
        path: "/terms-and-conditions",
      },
    ],
  };
}

export async function getBootstrap(): Promise<SiteBootstrap> {
  const data = await apiGet<SiteBootstrap>("/bootstrap");
  if (!data) return buildFallbackBootstrap();

  return {
    ...data,
    posts: mergeLocalPosts((data.posts ?? []).map(mapPost)),
    settings: {
      ...data.settings,
      author: {
        ...data.settings.author,
        image: normalizeMediaUrl(data.settings.author?.image ?? ""),
      },
    },
    testimonials: (data.testimonials ?? []).map((t) => ({
      ...t,
      image: t.image ? normalizeMediaUrl(t.image) : t.image,
    })),
    ads: mapAds(data.ads),
    ai: data.ai ?? { enabled: false, configured: false, ready: false, label: "PixelNoryx AI" },
    whatsapp: data.whatsapp ?? {
      enabled: false,
      number: "",
      displayNumber: "",
      message: "",
      url: null,
    },
    legalPages: data.legalPages ?? buildFallbackBootstrap().legalPages,
  };
}

export async function getPostBySlug(slug: string): Promise<NewsletterIssue | null> {
  // Local-first: avoid waiting on dead API / cold Neon for every article view.
  const fallback = fallbackGetIssueBySlug(slug);
  if (fallback && isPostLive(fallback)) {
    return enrichPostContent({ ...fallback });
  }

  const raw = await apiGet<NewsletterIssue>(`/posts/${slug}`);
  if (raw) {
    const mapped = mapPost(raw);
    return isPostLive(mapped) ? mapped : null;
  }
  return null;
}

export async function getAllPostSlugs(): Promise<string[]> {
  const { posts } = await getBootstrap();
  return posts.map((p) => p.slug);
}

export function getSiteConfigFromBootstrap(data: SiteBootstrap) {
  const { settings } = data;
  return {
    name: settings.name,
    tagline: settings.tagline,
    description: settings.description,
    subscriberCount: settings.subscriberCount,
    frequency: settings.frequency,
    author: settings.author,
  };
}

export function getCategoryNav(data: SiteBootstrap) {
  return data.categories.map((c) => ({
    label: c.name,
    href: c.href,
  }));
}

export { fetchSeo } from "@/lib/api";
