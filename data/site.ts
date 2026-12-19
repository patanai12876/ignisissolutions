export interface SiteConfig {
  name: string;
  description: string;
  url: string;
  email?: string;
  phone?: string;
  location?: string;
  mapsUrl: string;
  socials: { label: string; url: string }[];
}

export const site: SiteConfig = {
  name: "Ignisis Solutions",
  description: "Ignisis Solutions is a Lahore-based digital agency building websites, SaaS products and digital marketing campaigns for growing businesses.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://ignisissolutions.com",
  email: "ignisissolutions@gmail.com",
  phone: "+92 302 5708769",
  location: "280 N Block, Model Town, Lahore, 54700",
  mapsUrl: "https://maps.app.goo.gl/G1v6hE6zKkyf7wTK8",
  socials: [
    { label: "LinkedIn", url: "https://www.linkedin.com/company/ignisis-solutions/" },
    { label: "Facebook", url: "https://www.facebook.com/profile.php?id=61592162813345" },
    { label: "Instagram", url: "https://instagram.com/ignisissolutions" },
  ],
};
