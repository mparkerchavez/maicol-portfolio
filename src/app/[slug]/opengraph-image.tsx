import { ogCard, ogSize } from "@/components/seo/og-card";
import { caseStudies, getCaseStudy } from "@/content/case-studies";
import { person } from "@/content/seo";

export const alt = `Case study by ${person.name}`;
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
    return caseStudies.map((c) => ({ slug: c.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const study = getCaseStudy(slug);
    return ogCard({ title: study?.title ?? person.name, stat: study?.summary.stat });
}
