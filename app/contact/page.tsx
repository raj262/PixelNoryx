import type { Metadata } from "next";
import ContactSection from "@/components/sections/ContactSection";
import ContactFaq from "@/components/sections/ContactFaq";
import { fetchSeo } from "@/lib/cms";
import { buildSiteMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const seo = await fetchSeo();

  return buildSiteMetadata(seo, {
    title: "Contact",
    description:
      "Contact PixelNoryx for sponsorships, guest posts, corrections, or support. Response times, FAQ, and how to reach the editor.",
    path: "/contact",
  });
}

export default function ContactPage() {
  return (
    <div className="pb-8 pt-4">
      <ContactSection />
      <ContactFaq />
    </div>
  );
}
