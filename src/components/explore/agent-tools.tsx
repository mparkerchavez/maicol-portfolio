"use client";

import { type ReactNode, createContext, useContext, useEffect, useRef, useState } from "react";
import { Check, Code02, Copy01 } from "@untitledui/icons";
import { Button } from "@/components/base/buttons/button";
import { cx } from "@/utils/cx";

const btn = "r5-btn font-display";

type CopySource = { text: string } | { src: string; prompt?: string };

/** Builds the clipboard text. A `src` is fetched on click so long files stay out of the page payload. */
const resolve = async (source: CopySource) => {
    if ("text" in source) return source.text;
    const body = await fetch(source.src).then((r) => {
        if (!r.ok) throw new Error(`${r.status}`);
        return r.text();
    });
    return source.prompt ? `${source.prompt}\n\n---\n\n${body}` : body;
};

const writeClipboard = async (source: CopySource) => {
    // Safari only allows clipboard writes inside the click, so hand it a promise for the text.
    if (!("text" in source) && typeof ClipboardItem !== "undefined" && navigator.clipboard?.write) {
        try {
            const blob = resolve(source).then((t) => new Blob([t], { type: "text/plain" }));
            await navigator.clipboard.write([new ClipboardItem({ "text/plain": blob })]);
            return;
        } catch {
            // Fall through to writeText for browsers without promise support in ClipboardItem.
        }
    }
    await navigator.clipboard.writeText(await resolve(source));
};

/** Copies text, or a fetched file with a prompt in front, and confirms in place. */
export const CopyButton = ({ source, label, className }: { source: CopySource; label: string; className?: string }) => {
    const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
    const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
    useEffect(() => () => clearTimeout(timer.current), []);

    const copy = async () => {
        try {
            await writeClipboard(source);
            setState("copied");
        } catch {
            setState("failed");
        }
        clearTimeout(timer.current);
        timer.current = setTimeout(() => setState("idle"), 2000);
    };

    return (
        <>
            <Button
                color="secondary"
                size="md"
                className={cx(btn, className)}
                onPress={copy}
                iconLeading={state === "copied" ? <Check data-icon aria-hidden="true" /> : <Copy01 data-icon aria-hidden="true" />}
            >
                {state === "copied" ? "Copied" : state === "failed" ? "Copy failed" : label}
            </Button>
            <span className="sr-only" aria-live="polite">
                {state === "copied" ? "Copied to clipboard" : state === "failed" ? "Could not copy" : ""}
            </span>
        </>
    );
};

/* Agent view: swaps a page's designed content for the Markdown an AI agent reads. */

const AgentViewContext = createContext<{ on: boolean; toggle: () => void }>({ on: false, toggle: () => {} });

export const AgentViewProvider = ({ children }: { children: ReactNode }) => {
    const [on, setOn] = useState(false);
    return <AgentViewContext.Provider value={{ on, toggle: () => setOn((v) => !v) }}>{children}</AgentViewContext.Provider>;
};

export const AgentViewToggle = () => {
    const { on, toggle } = useContext(AgentViewContext);
    return (
        <Button color="secondary" size="md" className={btn} aria-pressed={on} onPress={toggle} iconLeading={<Code02 data-icon aria-hidden="true" />}>
            {on ? "Back to the page" : "Agent view"}
        </Button>
    );
};

/** Shows `children` normally, or the page's Markdown when agent view is on. */
export const AgentViewSwap = ({ markdown, source, className, children }: { markdown: string; source: string; className?: string; children: ReactNode }) => {
    const { on } = useContext(AgentViewContext);
    if (!on) return <>{children}</>;
    return (
        <section className={cx("r4-card", className)} aria-label="Agent view">
            <p className="r3-muted max-w-[44rem] text-lg leading-8">
                This is the page as an AI agent reads it: the same words as plain Markdown, served at{" "}
                <a href={source} className="underline underline-offset-4" target="_blank" rel="noopener noreferrer">
                    {source.replace("https://", "")}
                </a>
                .
            </p>
            <AgentMarkdown markdown={markdown} className="mt-8" />
        </section>
    );
};

/* Light Markdown coloring: structure reads at a glance, words stay in the ink color, syntax recedes. */

const mark = "text-[color-mix(in_srgb,var(--ex-ink)_42%,transparent)]";
const accent = "text-[var(--r4-accent)]";

/** Inline: **bold**, [text](url), and bare URLs. */
const inline = (text: string, key: string): ReactNode[] =>
    text.split(/(\*\*[^*]+\*\*|!?\[[^\]]*\]\([^)]+\)|https?:\/\/\S+)/g).map((part, i) => {
        const k = `${key}-${i}`;
        const bold = part.match(/^\*\*([^*]+)\*\*$/);
        if (bold)
            return (
                <span key={k}>
                    <span className={mark}>**</span>
                    <strong className="font-semibold">{bold[1]}</strong>
                    <span className={mark}>**</span>
                </span>
            );
        const link = part.match(/^(!?)\[([^\]]*)\]\(([^)]+)\)$/);
        if (link)
            return (
                <span key={k}>
                    <span className={mark}>{link[1]}[</span>
                    <span className={accent}>{link[2]}</span>
                    <span className={mark}>]({link[3]})</span>
                </span>
            );
        if (/^https?:\/\//.test(part))
            return (
                <span key={k} className={accent}>
                    {part}
                </span>
            );
        return part;
    });

const line = (text: string, i: number): ReactNode => {
    const key = `l${i}`;
    const heading = text.match(/^(#{1,6} )(.*)$/);
    if (heading)
        return (
            <span key={key} className="font-bold">
                <span className={accent}>{heading[1]}</span>
                {inline(heading[2], key)}
            </span>
        );
    const prefix = text.match(/^(> |- |---$)(.*)$/);
    if (prefix)
        return (
            <span key={key}>
                <span className={prefix[1] === "---" ? mark : accent}>{prefix[1]}</span>
                {inline(prefix[2], key)}
            </span>
        );
    return <span key={key}>{inline(text, key)}</span>;
};

/** Markdown in a readable monospace block, with light structural coloring. */
export const AgentMarkdown = ({ markdown, className }: { markdown: string; className?: string }) => (
    <pre
        className={cx(
            "max-w-[80ch] overflow-x-auto rounded-xl bg-[color-mix(in_srgb,var(--ex-ink)_5%,transparent)] p-6 font-mono text-[0.9375rem] leading-7 break-words whitespace-pre-wrap text-[var(--ex-ink)] md:p-8",
            className,
        )}
    >
        <code>{markdown.split("\n").flatMap((l, i) => [line(l, i), "\n"])}</code>
    </pre>
);
