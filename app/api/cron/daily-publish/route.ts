import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { newsletterIssues } from "@/lib/data";
import {
  applyPublishSchedule,
  postDateYmd,
  todayYmd,
} from "@/lib/publish-schedule";
import { topicHref } from "@/lib/topics";
import { newsletterTopics } from "@/lib/data";

export const dynamic = "force-dynamic";

/**
 * Daily cron: promote today's scheduled post and refresh caches.
 * Vercel Cron should send Authorization: Bearer <CRON_SECRET>.
 */
export async function GET(request: Request) {
  const auth = request.headers.get("authorization") || "";
  const secret = process.env.CRON_SECRET?.trim();
  const isVercelCron = request.headers.get("x-vercel-cron") === "1";
  const authed =
    isVercelCron || (secret ? auth === `Bearer ${secret}` : false);
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const today = todayYmd();
  const live = applyPublishSchedule(newsletterIssues);
  const goingLive = newsletterIssues.filter((p) => postDateYmd(p.date) === today);

  try {
    const { prisma } = await import("@/lib/db");
    if (goingLive[0]) {
      await prisma.post.updateMany({ data: { featured: false } });
      for (const post of goingLive) {
        await prisma.post.updateMany({
          where: { slug: post.slug },
          data: {
            status: "PUBLISHED",
            featured: post.slug === goingLive[0].slug,
            publishedAt: new Date(`${today}T02:30:00.000Z`),
          },
        });
      }
    }
  } catch {
    // Neon optional — date filter still gates public pages
  }

  revalidatePath("/");
  revalidatePath("/archive");
  revalidatePath("/sitemap.xml");
  for (const topic of newsletterTopics) {
    revalidatePath(topicHref(topic));
  }
  for (const post of [...live, ...goingLive]) {
    revalidatePath(`/archive/${post.slug}`);
  }

  return NextResponse.json({
    ok: true,
    today,
    liveCount: live.length,
    goingLive: goingLive.map((p) => p.slug),
    featured: live[0]?.slug ?? null,
    checkedAt: new Date().toISOString(),
  });
}
