"use client";

import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Command,
  Mail,
} from "lucide-react";
import AnimateIn from "@/components/ui/AnimateIn";
import DynamicIcon from "@/components/ui/IconMap";
import SubscribeForm from "@/components/newsletter/SubscribeForm";
import {
  useAi,
  useSiteConfig,
  useSiteData,
} from "@/components/providers/SiteDataProvider";
import {
  editorHighlights,
  platformFeatures,
  readerJourney,
  type ReaderJourneyFeature,
} from "@/lib/features";
import { cn } from "@/lib/utils";

function ProductStage({ accent }: { accent: ReaderJourneyFeature["accent"] }) {
  if (accent === "explore") {
    return (
      <div className="space-y-2" aria-hidden>
        {["React.js", "Laravel", "SaaS", "UI/UX", "APIs"].map((topic, i) => (
          <div
            key={topic}
            className={cn(
              "flex items-center justify-between px-4 py-3 text-sm",
              i === 0
                ? "bg-primary font-semibold text-white"
                : "bg-white/[0.04] text-white/60"
            )}
            style={{ marginLeft: i * 6 }}
          >
            <span>{topic}</span>
            <span className="text-[10px] uppercase tracking-[0.18em] opacity-60">
              {i === 0 ? "Reading" : "Topic"}
            </span>
          </div>
        ))}
      </div>
    );
  }

  if (accent === "search") {
    return (
      <div aria-hidden>
        <div className="flex items-center gap-3 border border-white/12 bg-black/35 px-4 py-3.5">
          <DynamicIcon name="Search" className="h-4 w-4 text-white/40" />
          <span className="flex-1 text-sm text-white/35">
            Search React · Laravel · SaaS…
          </span>
          <span className="hidden items-center gap-1 border border-white/12 px-2 py-1 text-[10px] font-semibold uppercase tracking-wide text-white/50 sm:inline-flex">
            <Command className="h-3 w-3" /> K
          </span>
        </div>
        <div className="mt-3 divide-y divide-white/8 border border-white/10">
          {[
            "React Server Components & Data Fetching",
            "Laravel Queues in Production",
            "SaaS Pricing Pages That Convert",
          ].map((hit, i) => (
            <div
              key={hit}
              className={cn(
                "px-4 py-3 text-sm",
                i === 0 ? "bg-primary/20 text-white" : "text-white/55"
              )}
            >
              {hit}
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4" aria-hidden>
      <div className="border border-white/12 bg-white/[0.04] p-4">
        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary">
          Issue ready
        </p>
        <p className="mt-2 font-display text-lg font-bold text-white">
          Share with your team
        </p>
        <p className="mt-1 text-sm text-white/45">
          Native share · copy link · social titles
        </p>
      </div>
      <div className="flex flex-wrap gap-2">
        {["Copy link", "Share", "X", "LinkedIn"].map((action, i) => (
          <span
            key={action}
            className={cn(
              "px-3.5 py-2 text-[11px] font-bold uppercase tracking-[0.12em]",
              i === 1
                ? "bg-primary text-white"
                : "border border-white/15 text-white/65"
            )}
          >
            {action}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function FeaturesPageContent() {
  const siteConfig = useSiteConfig();
  const { settings } = useSiteData();
  const ai = useAi();
  const benefits = settings.subscribeBenefits;

  const visiblePlatform = platformFeatures
    .map((f) => (f.icon === "Sparkles" && !ai.enabled ? null : f))
    .filter(Boolean) as typeof platformFeatures;

  return (
    <div className="bg-[#0B0B0C] text-white">
      {/* ─── HERO: one composition, brand-first, full-bleed visual ─── */}
      <section className="relative min-h-[88vh] overflow-hidden">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_90%_70%_at_80%_20%,rgba(230,57,70,0.35),transparent_55%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_10%_90%,rgba(255,255,255,0.06),transparent_50%)]" />
          <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-[0.07]" />
        </div>

        {/* Edge-to-edge product plane behind copy */}
        <div
          className="pointer-events-none absolute inset-y-0 right-0 hidden w-[58%] lg:block"
          aria-hidden
        >
          <div className="absolute inset-6 overflow-hidden border border-white/10 bg-white/[0.03] shadow-card-hover">
            <div className="flex items-center gap-2 border-b border-white/10 px-5 py-3">
              <span className="h-2.5 w-2.5 rounded-full bg-primary" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
              <span className="ml-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/35">
                pixelnoryx.com/archive
              </span>
            </div>
            <div className="space-y-4 p-6">
              <div className="h-40 w-full bg-gradient-to-br from-primary/40 via-primary/10 to-transparent" />
              <div className="h-3 w-24 bg-primary/70" />
              <div className="h-6 w-[80%] max-w-md bg-white/20" />
              <div className="h-6 w-[55%] max-w-sm bg-white/10" />
              <div className="mt-6 grid grid-cols-2 gap-3">
                <div className="h-28 border border-white/10 bg-white/[0.04]" />
                <div className="h-28 border border-white/10 bg-white/[0.04]" />
              </div>
            </div>
          </div>
          <div className="absolute inset-y-0 left-0 w-40 bg-gradient-to-r from-[#0B0B0C] to-transparent" />
        </div>

        <div className="magazine-container relative flex min-h-[88vh] flex-col justify-center py-20 lg:py-28">
          <AnimateIn className="max-w-xl">
            <p className="font-display text-[clamp(3.5rem,11vw,7rem)] font-bold leading-[0.82] tracking-[-0.05em]">
              Pixel
              <span className="text-primary">Noryx</span>
            </p>
            <h1 className="mt-8 font-display text-2xl font-bold leading-tight tracking-tight text-white sm:text-3xl">
              The developer magazine stack — inbox to archive.
            </h1>
            <p className="mt-5 max-w-md text-base leading-relaxed text-white/55 sm:text-lg">
              {siteConfig.description}
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link
                href="/#subscribe"
                className="inline-flex items-center justify-center gap-2 bg-primary px-8 py-3.5 text-sm font-bold uppercase tracking-wider text-white transition-all duration-300 hover:bg-primary-hover hover:shadow-glow"
              >
                <Mail className="h-4 w-4" />
                Subscribe free
              </Link>
              <Link
                href="/archive"
                className="inline-flex items-center justify-center gap-2 border border-white/20 px-8 py-3.5 text-sm font-bold uppercase tracking-wider text-white transition-colors duration-300 hover:border-white hover:bg-white/5"
              >
                Open archive
              </Link>
            </div>
          </AnimateIn>

          <AnimateIn delay={0.15} className="mt-16 lg:hidden">
            <div className="overflow-hidden border border-white/10 bg-white/[0.03]">
              <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
                <span className="h-2 w-2 rounded-full bg-primary" />
                <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-white/35">
                  Archive preview
                </span>
              </div>
              <div className="space-y-3 p-4">
                <div className="h-28 bg-gradient-to-br from-primary/35 to-transparent" />
                <div className="h-3 w-20 bg-primary/60" />
                <div className="h-4 w-3/4 bg-white/15" />
              </div>
            </div>
          </AnimateIn>
        </div>

        <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent" />
      </section>

      {/* ─── SIGNAL STRIP ─── */}
      <section className="border-b border-white/10">
        <div className="magazine-container grid sm:grid-cols-3">
          {[
            { label: "Subscribers", value: siteConfig.subscriberCount },
            { label: "Cadence", value: siteConfig.frequency },
            { label: "Community", value: settings.communitySize },
          ].map((item, i) => (
            <AnimateIn
              key={item.label}
              delay={i * 0.05}
              className="border-b border-white/10 px-2 py-8 last:border-b-0 sm:border-b-0 sm:border-r sm:border-white/10 sm:px-8 sm:last:border-r-0"
            >
              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-white/35">
                {item.label}
              </p>
              <p className="mt-2 font-display text-2xl font-bold tracking-tight text-white">
                {item.value}
              </p>
            </AnimateIn>
          ))}
        </div>
      </section>

      {/* ─── NEWSLETTER BENEFITS — typographic list ─── */}
      <section className="relative py-20 sm:py-28">
        <div className="pointer-events-none absolute right-0 top-20 font-display text-[12rem] font-bold leading-none text-white/[0.03] select-none sm:text-[16rem]">
          01
        </div>
        <div className="magazine-container relative">
          <AnimateIn>
            <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-primary">
              Newsletter
            </p>
            <h2 className="mt-3 max-w-2xl font-display text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              Built for busy developers
            </h2>
            <p className="mt-4 max-w-xl text-white/50 leading-relaxed">
              No noise. No engagement bait. Just practical tech you can use on
              Monday.
            </p>
          </AnimateIn>

          <ol className="mt-14">
            {benefits.map((item, index) => (
              <AnimateIn key={item.title} delay={index * 0.06}>
                <li className="group grid gap-4 border-t border-white/10 py-8 last:border-b sm:grid-cols-12 sm:items-center sm:gap-8 sm:py-10">
                  <div className="flex items-center gap-4 sm:col-span-1">
                    <span className="font-display text-sm font-bold text-primary">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <div className="flex items-center gap-4 sm:col-span-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center bg-primary/15 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                      <DynamicIcon name={item.icon} className="h-5 w-5" />
                    </span>
                    <h3 className="font-display text-xl font-bold tracking-tight sm:text-2xl">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-sm leading-relaxed text-white/50 sm:col-span-7 sm:text-base">
                    {item.description}
                  </p>
                </li>
              </AnimateIn>
            ))}
          </ol>
        </div>
      </section>

      {/* ─── READER JOURNEY — full-width dark stages ─── */}
      <section className="border-y border-white/10 bg-[#080808] py-20 sm:py-28">
        <div className="magazine-container">
          <AnimateIn>
            <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-primary">
              Reader experience
            </p>
            <h2 className="mt-3 max-w-2xl font-display text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              Explore. Search. Share.
            </h2>
            <p className="mt-4 max-w-xl text-white/50 leading-relaxed">
              Three moves that make the magazine feel fast.
            </p>
          </AnimateIn>

          <div className="mt-16 space-y-5">
            {readerJourney.map((feature, index) => {
              const stage = (
                <div
                  className={cn(
                    "group grid overflow-hidden border border-white/10 lg:grid-cols-2",
                    "transition-colors duration-500 hover:border-primary/35"
                  )}
                >
                  <div
                    className={cn(
                      "relative flex flex-col justify-center p-7 sm:p-10 lg:p-12",
                      index % 2 === 1 && "lg:order-2"
                    )}
                  >
                    <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-white/35">
                      {feature.eyebrow}
                    </p>
                    <h3 className="mt-4 font-display text-3xl font-bold tracking-tight sm:text-4xl">
                      {feature.title}
                    </h3>
                    <p className="mt-4 max-w-md text-sm leading-relaxed text-white/55 sm:text-base">
                      {feature.description}
                    </p>
                    <ul className="mt-6 space-y-2.5">
                      {feature.points.map((point) => (
                        <li
                          key={point}
                          className="flex items-center gap-2.5 text-sm text-white/70"
                        >
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" />
                          {point}
                        </li>
                      ))}
                    </ul>
                    {feature.cta ? (
                      <span className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-primary">
                        {feature.cta}
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </span>
                    ) : null}
                  </div>

                  <div
                    className={cn(
                      "relative border-t border-white/10 bg-gradient-to-br p-7 sm:p-10 lg:border-l lg:border-t-0 lg:p-12",
                      index % 2 === 1 && "lg:order-1 lg:border-l-0 lg:border-r",
                      feature.accent === "explore" &&
                        "from-[#1a0f12] to-[#2a1218]",
                      feature.accent === "search" &&
                        "from-[#0d121c] to-[#151d2c]",
                      feature.accent === "share" &&
                        "from-[#0c1618] to-[#123038]"
                    )}
                  >
                    <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-primary/20 blur-3xl transition-opacity group-hover:opacity-100" />
                    <div className="relative">
                      <ProductStage accent={feature.accent} />
                    </div>
                  </div>
                </div>
              );

              return (
                <AnimateIn key={feature.title} delay={index * 0.07}>
                  {feature.href ? (
                    <Link href={feature.href} className="block">
                      {stage}
                    </Link>
                  ) : (
                    stage
                  )}
                </AnimateIn>
              );
            })}
          </div>

          {visiblePlatform.length > 0 ? (
            <div className="mt-5 grid divide-y divide-white/10 border border-white/10 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              {visiblePlatform.map((item, index) => {
                const body = (
                  <>
                    <span className="flex h-10 w-10 items-center justify-center bg-primary/15 text-primary">
                      <DynamicIcon name={item.icon} className="h-5 w-5" />
                    </span>
                    <h3 className="mt-5 font-display text-lg font-bold">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/45">
                      {item.description}
                    </p>
                    {item.href ? (
                      <span className="mt-5 inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wide text-primary">
                        Learn more
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                      </span>
                    ) : null}
                  </>
                );
                const cell =
                  "group block h-full bg-[#0B0B0C] p-6 transition-colors hover:bg-white/[0.03] sm:p-8";

                return (
                  <AnimateIn key={item.title} delay={0.1 + index * 0.04}>
                    {item.href ? (
                      <Link href={item.href} className={cell}>
                        {body}
                      </Link>
                    ) : (
                      <div className={cell}>{body}</div>
                    )}
                  </AnimateIn>
                );
              })}
            </div>
          ) : null}
        </div>
      </section>

      {/* ─── PLATFORM ─── */}
      <section className="relative py-20 sm:py-28">
        <div className="pointer-events-none absolute left-0 top-16 font-display text-[12rem] font-bold leading-none text-white/[0.03] select-none sm:text-[16rem]">
          02
        </div>
        <div className="magazine-container relative">
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-12">
            <AnimateIn className="lg:col-span-5">
              <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-primary">
                Platform
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
                Powered by a real CMS
              </h2>
              <p className="mt-5 text-white/50 leading-relaxed">
                PixelNoryx pairs a Next.js magazine frontend with a built-in
                /admin on Neon — posts, SEO, users, and media in one place.
              </p>

              {/* Faux admin window */}
              <div className="mt-10 overflow-hidden border border-white/10 bg-white/[0.03]">
                <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
                  <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-white/35">
                    /admin
                  </span>
                  <span className="bg-primary/20 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-primary">
                    Live
                  </span>
                </div>
                <div className="space-y-2 p-4" aria-hidden>
                  {["Posts", "SEO", "Users", "Media"].map((row, i) => (
                    <div
                      key={row}
                      className={cn(
                        "flex items-center justify-between px-3 py-2.5 text-sm",
                        i === 0
                          ? "bg-primary text-white"
                          : "bg-white/[0.04] text-white/55"
                      )}
                    >
                      <span>{row}</span>
                      <span className="text-[10px] uppercase tracking-wider opacity-60">
                        Manage
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <Link
                href="/archive"
                className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-primary transition-colors hover:text-white"
              >
                See it live in the archive
                <ArrowRight className="h-4 w-4" />
              </Link>
            </AnimateIn>

            <div className="lg:col-span-7">
              {editorHighlights.map((item, index) => (
                <AnimateIn key={item.title} delay={index * 0.05}>
                  <div className="group flex gap-5 border-t border-white/10 py-7 last:border-b sm:gap-7 sm:py-8">
                    <span className="mt-1 font-display text-3xl font-bold tabular-nums text-white/10 transition-colors group-hover:text-primary/40">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-3">
                        <span className="flex h-9 w-9 items-center justify-center bg-white/5 text-primary">
                          <DynamicIcon name={item.icon} className="h-4 w-4" />
                        </span>
                        <h3 className="font-display text-lg font-bold sm:text-xl">
                          {item.title}
                        </h3>
                      </div>
                      <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/45 sm:text-base">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </AnimateIn>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── CTA — full-bleed ─── */}
      <section className="relative overflow-hidden border-t border-white/10">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_120%,rgba(230,57,70,0.45),transparent_60%)]" />
        <div className="pointer-events-none absolute inset-0 bg-[url('/grid.svg')] opacity-[0.05]" />

        <div className="magazine-container relative py-20 sm:py-28">
          <AnimateIn>
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-primary">
                Get started
              </p>
              <h2 className="mt-4 font-display text-3xl font-bold tracking-tight sm:text-5xl">
                Join {siteConfig.subscriberCount} developers
              </h2>
              <p className="mx-auto mt-4 max-w-md text-white/50 leading-relaxed">
                Free weekly issues — unsubscribe anytime. No credit card
                required.
              </p>
            </div>
          </AnimateIn>

          <AnimateIn delay={0.1}>
            <div className="mx-auto mt-10 max-w-lg border border-white/12 bg-white/[0.04] p-5 backdrop-blur-sm sm:p-7">
              <SubscribeForm variant="inline" />
            </div>
          </AnimateIn>
        </div>
      </section>
    </div>
  );
}
