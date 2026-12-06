import type { NewsletterTopic } from "@/lib/types";
import { newsletterTopics } from "@/lib/data";

const TOPIC_BLURBS: Record<NewsletterTopic, string> = {
  "React.js":
    "Guides on React and modern frontend patterns — components, App Router habits, and UI that stays maintainable in production.",
  Laravel:
    "Laravel API, queue, auth, and production hardening notes for PHP teams shipping real SaaS and ecommerce backends.",
  "UI/UX":
    "Interface and conversion patterns for developer tools, magazines, and SaaS — clarity over decoration.",
  Ecommerce:
    "Multi-vendor, catalog, and checkout lessons from building and shipping storefront systems.",
  APIs:
    "REST auth, performance, and integration checklists so your JSON endpoints survive real traffic.",
  SaaS:
    "Pricing, onboarding, billing, and launch mechanics for indie and productized SaaS.",
  Startup:
    "Practical shipping advice for founders — revenue loops, focus, and systems that compound.",
  Frontend:
    "CSS architecture, design systems, and frontend craft that scales past the first landing page.",
};

export function topicToSlug(topic: string): string {
  return topic
    .trim()
    .toLowerCase()
    .replace(/\./g, "")
    .replace(/\//g, "-")
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9-]/g, "");
}

export function slugToTopic(slug: string): NewsletterTopic | null {
  const normalized = slug.trim().toLowerCase();
  for (const topic of newsletterTopics) {
    if (topicToSlug(topic) === normalized) return topic;
  }
  return null;
}

export function topicHref(topic: string): string {
  return `/topics/${topicToSlug(topic)}`;
}

export function topicBlurb(topic: NewsletterTopic): string {
  return TOPIC_BLURBS[topic];
}

export function allTopicSlugs(): string[] {
  return newsletterTopics.map(topicToSlug);
}
