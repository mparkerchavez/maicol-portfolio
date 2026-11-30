"use client";

import { useEffect, useId, useRef, useState } from "react";
import { cx } from "@/utils/cx";

/**
 * Below 768px the nav links and the Get in touch button do not fit next to the name,
 * so they move into a panel that drops down under the sticky nav.
 * The panel carries the `r5-head` class, so it follows the nav's scroll tone.
 */
export const R5MobileMenu = ({ home, display, mail, aiHref }: { home: string; display: string; mail: string; aiHref?: string }) => {
    const [open, setOpen] = useState(false);
    const panelId = useId();
    const rootRef = useRef<HTMLDivElement>(null);
    const buttonRef = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        if (!open) return;
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") {
                setOpen(false);
                buttonRef.current?.focus();
            }
        };
        const onPointer = (e: PointerEvent) => {
            if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
        };
        // Close if the window grows past the breakpoint, where the full nav takes over.
        const wide = window.matchMedia("(min-width: 768px)");
        const onWide = () => wide.matches && setOpen(false);
        document.addEventListener("keydown", onKey);
        document.addEventListener("pointerdown", onPointer);
        wide.addEventListener("change", onWide);
        return () => {
            document.removeEventListener("keydown", onKey);
            document.removeEventListener("pointerdown", onPointer);
            wide.removeEventListener("change", onWide);
        };
    }, [open]);

    const links = [
        { label: "Work", href: `${home}#work` },
        { label: "About", href: `${home}#about` },
        ...(aiHref ? [{ label: "Read with AI", href: aiHref }] : []),
        { label: "Get in touch", href: mail },
    ];

    return (
        <div ref={rootRef} className="md:hidden">
            <button
                ref={buttonRef}
                type="button"
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => setOpen((o) => !o)}
                className="r3-btn rounded-md px-3.5 py-2.5 font-display text-sm font-semibold shadow-xs outline-focus-ring transition duration-100 ease-linear focus-visible:outline-2 focus-visible:outline-offset-2"
            >
                {open ? "Close" : "Menu"}
            </button>
            <div id={panelId} hidden={!open} className="absolute inset-x-0 top-full bg-[var(--r4-gap)] pb-[var(--r4-line,2px)]">
                <nav aria-label="Main" className="r4-card r5-head px-6 pt-4 pb-8">
                    <ul className="flex flex-col">
                        {links.map((link) => (
                            <li key={link.label}>
                                <a
                                    href={link.href}
                                    onClick={() => setOpen(false)}
                                    className={cx(
                                        "r3-biglink block rounded-sm py-2 font-display text-[2rem] leading-tight outline-focus-ring focus-visible:outline-2",
                                        display,
                                    )}
                                >
                                    {link.label}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>
            </div>
        </div>
    );
};
