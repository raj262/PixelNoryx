import type { Metadata } from "next";
import AboutSection from "@/components/sections/AboutSection";
import AboutEditorial from "@/components/sections/AboutEditorial";
import { fetchSeo } from "@/lib/cms";
import { buildSiteMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const seo = await fetchSeo();

  return buildSiteMetadata(seo, {
    title: "About",
    description:
      "Meet Rajesh Verma and PixelNoryx — editorial mission, topics we cover, and how we publish practical React, Laravel, and SaaS guides every week.",
    path: "/about",
  });
}

export default function AboutPage() {
  return (
    <div className="pb-8 pt-4">
      <AboutSection />
      <AboutEditorial />
    </div>
  );
}
