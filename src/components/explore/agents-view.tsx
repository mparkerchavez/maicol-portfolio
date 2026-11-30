import { ArrowLeft, LinkExternal01 } from "@untitledui/icons";
import { Button } from "@/components/base/buttons/button";
import { AgentMarkdown, CopyButton } from "@/components/explore/agent-tools";
import { GrainBackdrop } from "@/components/explore/grain-backdrop";
import { R5Footer, R5Header, r5Pad, r5Size } from "@/components/explore/r5-chrome";
import { portfolioCopy } from "@/content/agent-prompts";
import { caseStudyMarkdown, homeMarkdown, llmsTxt, resumeMarkdown } from "@/content/agent-text";
import { caseStudies } from "@/content/case-studies";
import { siteUrl } from "@/content/seo";
import { cx } from "@/utils/cx";

const display = "font-extrabold tracking-[-0.02em]";

type AgentFile = { title: string; path: string; note: string; body: string };

const files = (): AgentFile[] => [
    { title: "Start here", path: "/llms.txt", note: "The index an AI tool looks for first: who I am, and links to everything else.", body: llmsTxt() },
    { title: "Home page", path: "/index.md", note: "Summary, key results, experience, and about.", body: homeMarkdown() },
    ...caseStudies.map((c) => ({ title: c.title, path: `/${c.slug}.md`, note: "Case study.", body: caseStudyMarkdown(c) })),
    { title: "Resume", path: "/resume.md", note: "The resume as plain text, without the phone number.", body: resumeMarkdown() },
];

const external = { target: "_blank", rel: "noopener noreferrer" } as const;

/** "What an AI agent sees": every agent file with copy and open buttons. `home` is the site root these pages belong to. */
export const AgentsView = ({ home, fonts }: { home: string; fonts: string }) => {
    return (
        <div id="top" className={cx("ex r4 r5 ex-31 min-h-svh", fonts)}>
            <div className="r4-stack flex flex-col">
                <R5Header display={display} home={home} scrollTone strongNav mobileMenu aiLink />

                <main className="r4-stack flex flex-col">
                    <section
                        className={cx("r4-card r4-hero relative isolate flex min-h-[calc(70svh-4.75rem)] flex-col overflow-hidden", r5Pad, "md:py-16 xl:py-20")}
                    >
                        <GrainBackdrop />
                        <div>
                            <Button
                                href={home}
                                color="secondary"
                                size="md"
                                className="r5-btn font-display"
                                iconLeading={<ArrowLeft data-icon aria-hidden="true" />}
                            >
                                Back to the site
                            </Button>
                        </div>
                        <h1 className="mt-10 max-w-[80%] font-display text-[clamp(2.5rem,min(6.2vw,9svh),7rem)] leading-[0.92] max-lg:leading-[1.06] font-black tracking-[-0.025em] text-balance uppercase max-lg:max-w-none">
                            What an AI agent sees
                        </h1>
                        <div className="mt-auto flex flex-col gap-8 pt-16 lg:ml-auto lg:w-[52%]">
                            <p className={cx("r4-hero-copy text-pretty", r5Size.lede)}>
                                Every page on this site has a plain-text version for AI tools. Same words, no design. Copy any of them into the tool you use, or
                                give the tool the link.
                            </p>
                            <div className="flex flex-wrap gap-3">
                                <CopyButton source={portfolioCopy} label="Copy for AI" />
                            </div>
                        </div>
                    </section>

                    {files().map((f) => (
                        <section key={f.path} className={cx("r4-card", r5Pad)}>
                            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                                <div>
                                    <h2 className={cx("font-display", display, r5Size.medium)}>{f.title}</h2>
                                    <p className={cx("r3-muted mt-3", r5Size.body)}>
                                        <a href={f.path} className="font-mono underline underline-offset-4" {...external}>
                                            {siteUrl.replace("https://", "")}
                                            {f.path}
                                        </a>
                                        <span className="block">{f.note}</span>
                                    </p>
                                </div>
                                <div className="flex flex-wrap gap-3">
                                    <CopyButton source={{ text: f.body }} label="Copy text" />
                                    <Button
                                        href={f.path}
                                        {...external}
                                        color="secondary"
                                        size="md"
                                        className="r5-btn font-display"
                                        iconTrailing={<LinkExternal01 data-icon aria-hidden="true" />}
                                    >
                                        Open file
                                    </Button>
                                </div>
                            </div>
                            <AgentMarkdown markdown={f.body} className="mt-10 max-h-[32rem] overflow-y-auto" />
                        </section>
                    ))}
                </main>

                <R5Footer display={display} caps grain agent={{}} />
            </div>
        </div>
    );
};
