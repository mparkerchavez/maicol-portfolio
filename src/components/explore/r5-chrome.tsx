import { Button } from "@/components/base/buttons/button";
import { CopyButton } from "@/components/explore/agent-tools";
import { GrainBackdrop } from "@/components/explore/grain-backdrop";
import { R5HeaderTone } from "@/components/explore/r5-header-tone";
import { R5MobileMenu } from "@/components/explore/r5-mobile-menu";
import { mail } from "@/components/explore/round2";
import { llmsTxtUrl, portfolioCopy, useWithAiId } from "@/content/agent-prompts";
import { contact } from "@/content/site";
import { cx } from "@/utils/cx";

export const r5Size = {
    large: "text-[clamp(2.25rem,4.4vw,4.5rem)] leading-[1.02]",
    medium: "text-[clamp(1.75rem,2.5vw,2.5rem)] leading-[1.1]",
    title: "text-xl leading-7 md:text-2xl md:leading-8",
    body: "text-lg leading-8",
    /** Opens a section, in the body face. Used by the direction 31 case pages. */
    lede: "text-xl leading-8 md:text-[1.625rem] md:leading-10",
    /** Opens a card or block, in the body face. Used by the direction 31 case pages. */
    deck: "text-xl leading-8 md:text-2xl md:leading-9",
};

/** The "use with AI" blocks: two sizes only, a bold title and one body size. */
export const r5AiType = { title: "text-lg leading-7", body: "text-md leading-6" };

/** Proof lines: body face at regular weight, with an inline figure a step heavier. */
export const r5Proof = "font-normal text-pretty [&_.r3-fig]:font-semibold";

export const r5Pad = "px-6 py-14 md:px-14 md:py-20 xl:px-20 xl:py-24";

/**
 * Sticky nav: square top corners, rounded bottom corners, a line underneath. `home` prefixes the section links.
 * `scrollTone` switches the nav to the hero colors between the hero and the footer.
 * `strongNav` sets the Work and About links semibold, so they hold up in white on the accent color.
 * `mobileMenu` moves the links and the Get in touch button into a Menu panel below 768px, where they do not fit.
 */
export const R5Header = ({
    display,
    home,
    scrollTone,
    strongNav,
    mobileMenu,
    aiLink,
}: {
    display: string;
    home: string;
    scrollTone?: boolean;
    strongNav?: boolean;
    mobileMenu?: boolean;
    /** Adds "Read with AI", which jumps to the footer block on the same page. */
    aiLink?: boolean;
}) => (
    <div className="r5-headwrap sticky top-0 z-30">
        {scrollTone && <R5HeaderTone />}
        <header className="r4-card r5-head">
            <div className="flex h-16 items-center justify-between gap-4 px-6 md:h-18 md:px-14 xl:px-20">
                <a href={home || "#top"} className={cx("rounded-md font-display text-md outline-focus-ring focus-visible:outline-2 md:text-lg", display)}>
                    Maicol Parker-Chavez
                </a>
                <div className="flex items-center gap-7">
                    <nav aria-label="Main" className="hidden items-center gap-7 md:flex">
                        {[
                            { label: "Work", href: `${home}#work` },
                            { label: "About", href: `${home}#about` },
                            ...(aiLink ? [{ label: "Read with AI", href: `#${useWithAiId}` }] : []),
                        ].map((link) => (
                            <a
                                key={link.label}
                                href={link.href}
                                className={cx(
                                    "r4-nav rounded-sm font-display text-md outline-focus-ring transition duration-100 ease-linear focus-visible:outline-2",
                                    strongNav ? "font-semibold" : "font-medium",
                                )}
                            >
                                {link.label}
                            </a>
                        ))}
                    </nav>
                    <Button href={mail} size="md" className={cx("r3-btn font-display", mobileMenu && "max-md:hidden")}>
                        Get in touch
                    </Button>
                    {mobileMenu && <R5MobileMenu home={home} display={display} mail={mail} aiHref={aiLink ? `#${useWithAiId}` : undefined} />}
                </div>
            </div>
        </header>
    </div>
);

/** Full-height close: the heading sits directly on top of the three links. */
/** The llms.txt address as a link, for the "point your AI tool at" line. */
export const LlmsTxtLink = () => (
    <a href="/llms.txt" className="underline underline-offset-4">
        {llmsTxtUrl.replace("https://", "")}
    </a>
);

/**
 * `agent` adds a line for people using AI tools: copy the llms.txt link, open the portfolio in Claude or ChatGPT,
 * and an optional link to the page that shows what an agent sees.
 */
export const R5Footer = ({ display, caps, grain, agent }: { display: string; caps?: boolean; grain?: boolean; agent?: { viewHref?: string } }) => (
    <footer
        id="contact"
        className={cx(
            "r4-card r4-close",
            grain && "relative isolate overflow-hidden",
            "flex min-h-[calc(100svh-4.5rem)] flex-col justify-end",
            r5Pad,
            "md:py-14 xl:py-16",
        )}
    >
        {grain && <GrainBackdrop />}
        <h2 className={cx("font-display", display, r5Size.medium)}>Get in touch</h2>
        <ul className={cx("mt-4 flex flex-col font-display text-[clamp(3.25rem,11.5vw,11rem)] leading-[1.04]", display, caps && "uppercase")}>
            {[
                { label: "Email", href: mail },
                { label: "Resume", href: contact.resume, blank: true },
                { label: "LinkedIn", href: contact.linkedin, blank: true },
            ].map((l) => (
                <li key={l.label}>
                    <a
                        href={l.href}
                        {...(l.blank ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        className="r3-biglink rounded-sm outline-focus-ring focus-visible:outline-2"
                    >
                        {l.label}
                    </a>
                </li>
            ))}
        </ul>
        {agent && (
            <div id={useWithAiId} className="mt-12 flex scroll-mt-28 flex-col gap-5 md:mt-16">
                <div>
                    <p className={cx("font-display", display, r5AiType.title)}>Using an AI tool?</p>
                    <p className={cx("mt-2 max-w-[40rem] text-pretty", r5AiType.body)}>Copies the full portfolio and a prompt, ready for any AI tool.</p>
                    <p className={cx("mt-1 max-w-[40rem] text-pretty", r5AiType.body)}>
                        Or point your AI tool at <LlmsTxtLink /> to read the whole site.
                    </p>
                </div>
                <div className="flex flex-wrap gap-3">
                    <CopyButton source={portfolioCopy} label="Copy for AI" />
                    {agent.viewHref && (
                        <Button href={agent.viewHref} color="secondary" size="md" className="r5-btn font-display">
                            See what an agent sees
                        </Button>
                    )}
                </div>
            </div>
        )}
        <p className="mt-12 font-display text-md font-medium md:mt-16">© 2026 Maicol Parker-Chavez</p>
    </footer>
);
