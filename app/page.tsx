import { Capabilities } from "@/components/home/Capabilities";
import { FinalCta } from "@/components/home/FinalCta";
import { Faq } from "@/components/home/Faq";
import { GrowthFinder } from "@/components/home/GrowthFinder";
import { Hero } from "@/components/home/Hero";
import { Process } from "@/components/home/Process";
import { SelectedWork } from "@/components/home/SelectedWork";
import { organizationSchema, pageSeo } from "@/lib/seo";

export const metadata = pageSeo(
  "/",
  "Web Development & Digital Marketing in Lahore",
  "Ignisis Solutions is a Lahore-based digital agency for web development, SaaS development, SEO, digital marketing and social media management.",
);

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }} />
      <Hero />
      <Capabilities />
      <SelectedWork />
      <Process />
      <GrowthFinder />
      <Faq />
      <FinalCta />
    </>
  );
}
