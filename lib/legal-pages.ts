import { apiUrl } from "@/lib/api-config";

const REVALIDATE = 60;
const TIMEOUT_MS = 8000;

export type LegalPageSlug = "privacy-policy" | "disclaimer" | "terms-and-conditions";

export interface LegalPagePayload {
  slug: LegalPageSlug;
  title: string;
  path: string;
  metaDescription: string;
  content: string;
}

export interface LegalPageIndexItem {
  slug: LegalPageSlug;
  title: string;
  path: string;
}

const FALLBACK_PAGES: Record<LegalPageSlug, LegalPagePayload> = {
  "privacy-policy": {
    slug: "privacy-policy",
    title: "Privacy Policy",
    path: "/privacy-policy",
    metaDescription:
      "How PixelNoryx collects, uses, stores, and protects personal information for readers, subscribers, and advertisers.",
    content: `
<h2>Overview</h2>
<p>PixelNoryx (“we”, “us”) operates <strong>https://www.pixelnoryx.com</strong>, a developer magazine and free weekly newsletter. This Privacy Policy explains what information we collect, why we collect it, and the choices you have. Last updated: <strong>6 December 2026</strong>.</p>

<h2>Information we collect</h2>
<ul>
<li><strong>Newsletter and account details</strong> — name and email address when you subscribe, register, or comment.</li>
<li><strong>Contact messages</strong> — name, email, and message content when you use the contact form.</li>
<li><strong>Usage data</strong> — pages viewed, approximate location derived from IP, device/browser type, and referral URLs. We use analytics tools (such as Google Analytics) to understand what content helps readers.</li>
<li><strong>Advertising data</strong> — if Google AdSense or similar partners are active, they may use cookies or similar technologies to serve and measure ads. See Google’s advertising policies and ad settings for controls.</li>
</ul>

<h2>How we use information</h2>
<ul>
<li>Deliver the newsletter and transactional emails you requested.</li>
<li>Respond to support, sponsorship, and partnership inquiries.</li>
<li>Improve article quality, site performance, and navigation.</li>
<li>Detect abuse, spam, and security issues.</li>
<li>Comply with legal obligations where required.</li>
</ul>
<p>We do <strong>not</strong> sell your personal information. We do not use subscriber emails for unrelated third-party marketing lists.</p>

<h2>Cookies and similar technologies</h2>
<p>Cookies may be used for session management, preferences, analytics, and advertising. You can block cookies in your browser; some features (login, comments) may not work without them.</p>

<h2>Third-party services</h2>
<p>We may use hosting (for example Vercel), databases, email delivery, analytics, and advertising partners. Those providers process data under their own privacy policies and only as needed to run PixelNoryx.</p>

<h2>Data retention</h2>
<p>We keep account, comment, and newsletter records while your subscription or account remains active, and for a reasonable period afterward for backups, abuse prevention, and legal compliance. Contact messages are retained long enough to resolve your request.</p>

<h2>Your choices</h2>
<ul>
<li>Unsubscribe from the newsletter using the link in any issue.</li>
<li>Request access, correction, or deletion of personal data we hold about you.</li>
<li>Opt out of personalized ads via your Google Ad Settings where applicable.</li>
</ul>

<h2>Children</h2>
<p>PixelNoryx is intended for a general audience interested in software development. We do not knowingly collect personal information from children under 13.</p>

<h2>Contact</h2>
<p>Privacy questions: <a href="mailto:designer.rajesh567@gmail.com">designer.rajesh567@gmail.com</a> or use our <a href="/contact">contact page</a>.</p>
`.trim(),
  },
  disclaimer: {
    slug: "disclaimer",
    title: "Disclaimer",
    path: "/disclaimer",
    metaDescription:
      "Educational disclaimer for PixelNoryx tutorials, code samples, security notes, and newsletter recommendations.",
    content: `
<h2>Educational purpose</h2>
<p>Articles, newsletters, code snippets, checklists, and commentary on PixelNoryx are provided for <strong>educational and informational purposes</strong>. They reflect practical experience and publicly available documentation, but they are not a substitute for professional legal, security, financial, or engineering advice tailored to your situation.</p>

<h2>No warranty</h2>
<p>Content is provided “as is” without warranties of any kind. Software ecosystems change quickly. Commands, package versions, CVE details, hosting dashboards, and third-party APIs can become outdated after publication. Always verify against official documentation and your own staging environment before changing production systems.</p>

<h2>Security and operations</h2>
<p>Security write-ups (including CVE summaries) are meant to help you prioritize patching. They are not an exploit guide and not a guarantee that your stack is safe after following a checklist. You remain responsible for testing, backups, access control, and compliance in your environment.</p>

<h2>External links and products</h2>
<p>We may mention tools, hosts, or products. Mentions are not endorsements unless clearly stated. We are not responsible for third-party sites, pricing, or policies.</p>

<h2>Advertising</h2>
<p>Ads may appear on the site when an advertising partner (such as Google AdSense) is approved and enabled. Ad content is provided by third parties; PixelNoryx does not control every creative shown.</p>

<h2>Contact</h2>
<p>Questions about this disclaimer: <a href="/contact">contact us</a>.</p>
<p>Last updated: <strong>6 December 2026</strong>.</p>
`.trim(),
  },
  "terms-and-conditions": {
    slug: "terms-and-conditions",
    title: "Terms and Conditions",
    path: "/terms-and-conditions",
    metaDescription:
      "Terms for using PixelNoryx, reading articles, subscribing to the newsletter, and submitting comments or contact messages.",
    content: `
<h2>Agreement</h2>
<p>By accessing https://www.pixelnoryx.com, subscribing to the newsletter, creating an account, or submitting content (comments or contact forms), you agree to these Terms and our <a href="/privacy-policy">Privacy Policy</a>. If you do not agree, please do not use the site.</p>

<h2>What PixelNoryx provides</h2>
<p>PixelNoryx publishes developer-focused articles and a free newsletter covering React, Laravel, SaaS, APIs, UI/UX, and related shipping topics. Features may include article archives, search, comments, and optional tools. We may change, pause, or discontinue features with reasonable notice when practical.</p>

<h2>Accounts and comments</h2>
<ul>
<li>Provide accurate information when registering.</li>
<li>Do not post spam, malware links, harassment, or copyrighted material you do not have rights to share.</li>
<li>We may moderate, edit, or remove comments that violate these terms or harm other readers.</li>
</ul>

<h2>Acceptable use</h2>
<p>You may not attempt to disrupt the site, scrape in a way that degrades service, probe for vulnerabilities without permission, or use the site to distribute illegal content.</p>

<h2>Intellectual property</h2>
<p>Site design, branding, and original article text are owned by PixelNoryx or its licensors. You may quote short excerpts with attribution and a link for commentary or education. Reproducing full articles without permission is not allowed.</p>

<h2>Newsletter</h2>
<p>Subscription is free. You can unsubscribe at any time. Delivery depends on your email provider and spam filters; we are not liable for delayed or filtered mail.</p>

<h2>Limitation of liability</h2>
<p>To the fullest extent permitted by law, PixelNoryx is not liable for damages arising from use of the site, reliance on articles, downtime, or third-party services (including ads and analytics).</p>

<h2>Changes</h2>
<p>We may update these Terms. The “Last updated” date will change when we do. Continued use after updates means you accept the revised Terms.</p>

<h2>Contact</h2>
<p><a href="/contact">Contact page</a> · <a href="mailto:designer.rajesh567@gmail.com">designer.rajesh567@gmail.com</a></p>
<p>Last updated: <strong>6 December 2026</strong>.</p>
`.trim(),
  },
};

async function apiGet<T>(path: string): Promise<T | null> {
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

export function getLegalPageFallback(slug: LegalPageSlug): LegalPagePayload {
  return FALLBACK_PAGES[slug];
}

export function fetchLegalPage(slug: LegalPageSlug): Promise<LegalPagePayload | null> {
  return apiGet<LegalPagePayload>(`/legal-pages/${slug}`);
}

function isThinLegalContent(html: string | undefined | null): boolean {
  const text = (html ?? "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  return text.length < 400;
}

export async function getLegalPage(slug: LegalPageSlug): Promise<LegalPagePayload> {
  const fallback = getLegalPageFallback(slug);
  const page = await fetchLegalPage(slug);
  if (!page || isThinLegalContent(page.content)) {
    return fallback;
  }
  return {
    ...fallback,
    ...page,
    content: page.content,
  };
}

export function fetchLegalPagesIndex(): Promise<LegalPageIndexItem[] | null> {
  return apiGet<LegalPageIndexItem[]>("/legal-pages");
}
