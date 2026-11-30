import { ogCard, ogSize } from "@/components/seo/og-card";
import { person } from "@/content/seo";
import { hero } from "@/content/site";

export const alt = `${person.name}, ${person.jobTitle}: ${hero.headline}`;
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
    return ogCard({ title: hero.headline });
}
