/**
 * Plain-text versions of the site for AI tools: llms.txt, llms-full.txt, and a Markdown
 * twin of every page. Built from the same content files as the pages, so they never drift.
 */
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { type Block, type CaseStudy, caseStudies } from "./case-studies";
import { person, siteUrl } from "./seo";
import { about, building, contact, experience, hero } from "./site";

const plainLabel = (label: string) => label.replace(/^\d+\s*·\s*/, "");
const abs = (path: string) => (path.startsWith("http") ? path : `${siteUrl}${path}`);
const join2 = (parts: string[]) => parts.filter(Boolean).join("\n\n") + "\n";

/** The resume as served at /resume.md. Keep in sync with Maicol_Parker-Chavez_Resume_11.29.26.md (phone omitted). */
export const resumeMarkdown = () => readFileSync(join(process.cwd(), "src/content/resume.md"), "utf8");

const blockMarkdown = (block: Block): string => {
    switch (block.type) {
        case "p":
            return block.text;
        case "h3":
            return `### ${block.text}`;
        case "ul":
            return block.items.map((i) => `- ${i}`).join("\n");
        case "callout":
            return `**${block.title}**\n\n${block.items.map((i) => `- ${i}`).join("\n")}`;
        case "image":
            return `![${block.alt}](${abs(block.src)})`;
        case "item":
            return [`### ${block.title}`, ...block.text].join("\n\n");
    }
};

/** Links back to the rest of the portfolio, so a single copied case study is never a dead end. */
const moreFrom = (study: CaseStudy) => [
    `## More from ${person.name}`,
    [
        `- Portfolio: ${siteUrl}`,
        ...caseStudies.filter((c) => c.slug !== study.slug).map((c) => `- Case study: [${c.title}](${siteUrl}/${c.slug}.md)`),
        `- Full portfolio as text, including the resume: ${siteUrl}/llms-full.txt`,
    ].join("\n"),
];

/** `related: false` leaves out the closing links, for llms-full.txt where everything is already present. */
export const caseStudyMarkdown = (study: CaseStudy, { related = true }: { related?: boolean } = {}) =>
    join2([
        `# ${study.title}`,
        `> ${study.summary.lead}`,
        `A case study by ${person.name}, ${person.jobTitle}. Web version: ${siteUrl}/${study.slug}`,
        study.intro,
        "## Key results",
        study.metrics.map((m) => `- **${m.value}**: ${m.label}`).join("\n"),
        "## My role",
        `Title: ${study.role.official}\nFunction: ${study.role.func}`,
        study.role.bullets.map((b) => `- ${b}`).join("\n"),
        `**Collaborators:** ${study.collaborators.join(", ")}`,
        `**Methods:** ${study.methods.join(", ")}`,
        ...study.sections.flatMap((s) => [`## ${plainLabel(s.label)}: ${s.title}`, ...s.blocks.map(blockMarkdown)]),
        ...(related ? moreFrom(study) : []),
    ]);

const contactLines = () =>
    [
        `- Email: ${contact.email}`,
        `- LinkedIn: ${contact.linkedin}`,
        ...person.sameAs.filter((u) => u !== contact.linkedin).map((u) => `- GitHub: ${u}`),
        `- Resume: ${siteUrl}/resume.md (Markdown), ${abs(contact.resume)} (PDF)`,
    ].join("\n");

const projectLines = () => building.projects.map((p) => `- [${p.name}](${p.links[0].href}) (${p.status.toLowerCase()}): ${p.what}`).join("\n");

const experienceLines = () => experience.items.map((e) => `- ${e.years}, ${e.company}, ${e.role}: ${e.scope}`).join("\n");

/** The home page as Markdown, served at /index.md. */
export const homeMarkdown = () =>
    join2([
        `# ${person.name}`,
        `> ${person.jobTitle}. ${hero.headline}`,
        hero.supporting,
        "## Key results",
        hero.stats.map((s) => `- **${s.value}**: ${s.label}`).join("\n"),
        "## Case studies",
        caseStudies.map((c) => `- [${c.title}](${siteUrl}/${c.slug}.md): ${c.summary.lead}`).join("\n"),
        "## Products in development",
        building.intro,
        projectLines(),
        `## ${experience.heading}`,
        experienceLines(),
        "## About",
        ...about.paragraphs,
        `${about.dubplate.before}${about.dubplate.name} (${about.dubplate.href})${about.dubplate.after}`,
        "## Contact",
        contactLines(),
    ]);

/** /llms.txt, following the llmstxt.org format: title, summary, then link lists. */
export const llmsTxt = () =>
    join2([
        `# ${person.name}`,
        `> ${person.description} Open to full-time product manager roles on AI products.`,
        hero.supporting,
        "Every page on this site has a Markdown version: add .md to the URL. The Markdown links below point to those versions.",
        "## Case studies",
        caseStudies.map((c) => `- [${c.title}](${siteUrl}/${c.slug}.md): ${c.summary.lead}`).join("\n"),
        "## Products in development",
        projectLines(),
        "## Resume and contact",
        contactLines(),
        "## Optional",
        [
            `- [Home page](${siteUrl}/index.md): summary, key results, experience, and about`,
            `- [Full site text](${siteUrl}/llms-full.txt): every page and the resume in one file`,
        ].join("\n"),
    ]);

/** /llms-full.txt: the whole site plus the resume in one file. */
export const llmsFullTxt = () => [homeMarkdown(), ...caseStudies.map((c) => caseStudyMarkdown(c, { related: false })), resumeMarkdown()].join("\n---\n\n");
