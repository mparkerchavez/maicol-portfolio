/**
 * Prompts for the "Copy for AI" buttons. Each button copies one of these prompts followed by the page text,
 * so the paste works in any AI tool, with or without web access. Client-safe: no file system access.
 */
const siteUrl = "https://maicolparkerchavez.com";

export const llmsTxtUrl = `${siteUrl}/llms.txt`;

/** Anchor for the footer block, linked from the nav. */
export const useWithAiId = "use-with-ai";

export const portfolioCopy = {
    src: "/llms-full.txt",
    prompt: `Below is the full portfolio of Maicol Parker-Chavez, a product manager for AI products, from ${siteUrl}. Read it, then tell me how Maicol's experience fits the role I'll paste next. Point to the case study or resume section behind each claim.`,
};

export const caseStudyCopy = (slug: string, title: string) => ({
    src: `/${slug}.md`,
    prompt: `Below is a case study by Maicol Parker-Chavez, a product manager for AI products, titled "${title}" (${siteUrl}/${slug}). Summarize the problem, the decisions Maicol made, and the outcome. Then tell me what it shows about Maicol as a product manager. If I paste a job description next, assess how this work fits that role.`,
});

export const caseStudyMarkdownUrl = (slug: string) => `${siteUrl}/${slug}.md`;
