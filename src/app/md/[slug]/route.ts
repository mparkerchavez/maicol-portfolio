import { caseStudyMarkdown, homeMarkdown, resumeMarkdown } from "@/content/agent-text";
import { caseStudies } from "@/content/case-studies";

/** Markdown twins, reached through the /:slug.md rewrite in next.config.mjs. */
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
    return [{ slug: "index" }, { slug: "resume" }, ...caseStudies.map((c) => ({ slug: c.slug }))];
}

const bodyFor = (slug: string) => {
    if (slug === "index") return homeMarkdown();
    if (slug === "resume") return resumeMarkdown();
    const study = caseStudies.find((c) => c.slug === slug);
    return study ? caseStudyMarkdown(study) : null;
};

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const body = bodyFor(slug);
    if (body === null) return new Response("Not found", { status: 404 });
    return new Response(body, {
        headers: {
            "Content-Type": "text/markdown; charset=utf-8",
            // The HTML page is the version search engines should index.
            "X-Robots-Tag": "noindex",
        },
    });
}
