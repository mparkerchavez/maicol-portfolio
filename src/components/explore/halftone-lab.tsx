"use client";

import { useState } from "react";
import { Halftone, type NewspaperSettings, newspaperDefaults } from "@/components/explore/halftone";
import { cx } from "@/utils/cx";

const images = [
    { src: "/images/uc1-image-1.png", label: "AI Enablement 1" },
    { src: "/images/uc1-image-2.png", label: "AI Enablement 2" },
    { src: "/images/uc2-image-1.png", label: "Tech Trends 1" },
    { src: "/images/uc2-image-2.png", label: "Tech Trends 2" },
    { src: "/images/uc3-image-1.png", label: "Sprints 1" },
    { src: "/images/uc3-image-2.png", label: "Sprints 2" },
];

type NumberKey = { [K in keyof NewspaperSettings]: NewspaperSettings[K] extends number ? K : never }[keyof NewspaperSettings];
type ColorKey = "colorBack" | "colorC" | "colorM" | "colorY" | "colorK";

const sliders: { group: string; items: { key: NumberKey; label: string; min: number; max: number; step: number }[] }[] = [
    {
        group: "Dots",
        items: [
            { key: "cellPx", label: "Dot pitch, large images (px)", min: 1, max: 12, step: 0.25 },
            { key: "smallCellPx", label: "Dot pitch, small images (px)", min: 1, max: 12, step: 0.25 },
            { key: "contrast", label: "Contrast", min: 0, max: 2, step: 0.05 },
            { key: "softness", label: "Softness", min: 0, max: 1, step: 0.05 },
            { key: "gridNoise", label: "Grid noise", min: 0, max: 1, step: 0.05 },
        ],
    },
    {
        group: "Detail mix (grayscale lines over the dots)",
        items: [
            { key: "detail", label: "Detail, large images", min: 0, max: 1, step: 0.05 },
            { key: "smallDetail", label: "Detail, small images", min: 0, max: 1, step: 0.05 },
        ],
    },
    {
        group: "Grain",
        items: [
            { key: "grainOverlay", label: "Grain overlay", min: 0, max: 1, step: 0.01 },
            { key: "grainMixer", label: "Grain mixer", min: 0, max: 1, step: 0.01 },
            { key: "grainSize", label: "Grain size", min: 0, max: 1, step: 0.01 },
        ],
    },
    {
        group: "Gain (per channel)",
        items: [
            { key: "gainC", label: "Gain C", min: -1, max: 1, step: 0.01 },
            { key: "gainM", label: "Gain M", min: -1, max: 1, step: 0.01 },
            { key: "gainY", label: "Gain Y", min: -1, max: 1, step: 0.01 },
            { key: "gainK", label: "Gain K", min: -1, max: 1, step: 0.01 },
        ],
    },
    {
        group: "Flood (per channel)",
        items: [
            { key: "floodC", label: "Flood C", min: 0, max: 1, step: 0.01 },
            { key: "floodM", label: "Flood M", min: 0, max: 1, step: 0.01 },
            { key: "floodY", label: "Flood Y", min: 0, max: 1, step: 0.01 },
            { key: "floodK", label: "Flood K", min: 0, max: 1, step: 0.01 },
        ],
    },
];

const colors: { key: ColorKey; label: string }[] = [
    { key: "colorBack", label: "Paper" },
    { key: "colorC", label: "Ink C" },
    { key: "colorM", label: "Ink M" },
    { key: "colorY", label: "Ink Y" },
    { key: "colorK", label: "Ink K" },
];

const types: NewspaperSettings["type"][] = ["dots", "ink", "sharp"];

/** Each preview matches a real slot on /explore/31. */
const previews = [
    { label: "Lead image (21:10, full width)", className: "w-full lg:aspect-[21/10]" },
    { label: "Case card (about 440px)", className: "w-[440px] max-w-full" },
    { label: "Phone (about 340px)", className: "w-[340px] max-w-full" },
];

export const HalftoneLab = () => {
    const [saved, setSettings] = useState<NewspaperSettings>(newspaperDefaults);
    // Fill any setting missing from saved state (for example after a hot reload adds a new control), so every input stays controlled.
    const settings: NewspaperSettings = { ...newspaperDefaults, ...saved };
    const [src, setSrc] = useState(images[0].src);
    const [copied, setCopied] = useState(false);

    const set = <K extends keyof NewspaperSettings>(key: K, value: NewspaperSettings[K]) => {
        setSettings((s) => ({ ...newspaperDefaults, ...s, [key]: value }));
        setCopied(false);
    };

    const output = `export const newspaperDefaults: NewspaperSettings = ${JSON.stringify(settings, null, 4).replace(/"(\w+)":/g, "$1:")};`;

    const copy = async () => {
        try {
            await navigator.clipboard.writeText(output);
            setCopied(true);
        } catch {
            setCopied(false);
        }
    };

    return (
        <div className="min-h-svh bg-secondary text-primary">
            <div className="grid gap-8 p-4 md:p-8 lg:grid-cols-[22rem_minmax(0,1fr)]">
                <aside className="flex flex-col gap-6 self-start rounded-xl bg-primary p-5 ring-1 ring-secondary lg:sticky lg:top-8 lg:max-h-[calc(100svh-4rem)] lg:overflow-y-auto">
                    <div>
                        <h1 className="text-lg font-semibold">Halftone lab</h1>
                        <p className="mt-1 text-sm text-tertiary">
                            Tunes the newspaper look used on /explore/31. Copy the result into <code>newspaperDefaults</code> in halftone.tsx.
                        </p>
                    </div>

                    <fieldset className="flex flex-col gap-2">
                        <legend className="mb-2 text-sm font-semibold text-secondary">Dot shape</legend>
                        <div className="flex gap-2">
                            {types.map((t) => (
                                <button
                                    key={t}
                                    type="button"
                                    onClick={() => set("type", t)}
                                    aria-pressed={settings.type === t}
                                    className={cx(
                                        "flex-1 rounded-md px-3 py-1.5 text-sm font-medium ring-1 ring-primary outline-focus-ring transition duration-100 ease-linear focus-visible:outline-2",
                                        settings.type === t ? "bg-primary-solid text-white" : "bg-primary text-secondary hover:bg-primary_hover",
                                    )}
                                >
                                    {t}
                                </button>
                            ))}
                        </div>
                    </fieldset>

                    <fieldset className="flex flex-col gap-2">
                        <legend className="mb-2 text-sm font-semibold text-secondary">Rendering</legend>
                        {(
                            [
                                { key: "mipmaps", label: "Mipmaps", hint: "Smooths the art's own texture before screening" },
                                { key: "kOnly", label: "K only", hint: "One 45° screen instead of four" },
                            ] as const
                        ).map((t) => (
                            <label key={t.key} className="flex items-start gap-2 text-sm">
                                <input
                                    type="checkbox"
                                    checked={settings[t.key]}
                                    onChange={(e) => set(t.key, e.target.checked)}
                                    className="mt-0.5 size-4 accent-[#e02b00]"
                                />
                                <span>
                                    <span className="font-medium text-primary">{t.label}</span>
                                    <span className="block text-tertiary">{t.hint}</span>
                                </span>
                            </label>
                        ))}
                    </fieldset>

                    {sliders.map((g) => (
                        <fieldset key={g.group} className="flex flex-col gap-3">
                            <legend className="mb-1 text-sm font-semibold text-secondary">{g.group}</legend>
                            {g.items.map((s) => (
                                <label key={s.key} className="flex flex-col gap-1 text-sm">
                                    <span className="flex justify-between text-tertiary">
                                        {s.label}
                                        <span className="text-primary tabular-nums">{settings[s.key]}</span>
                                    </span>
                                    <input
                                        type="range"
                                        min={s.min}
                                        max={s.max}
                                        step={s.step}
                                        value={settings[s.key]}
                                        onChange={(e) => set(s.key, Number(e.target.value))}
                                        className="w-full accent-[#e02b00]"
                                    />
                                </label>
                            ))}
                        </fieldset>
                    ))}

                    <fieldset className="flex flex-col gap-3">
                        <legend className="mb-1 text-sm font-semibold text-secondary">Colors</legend>
                        <div className="grid grid-cols-5 gap-2">
                            {colors.map((c) => (
                                <label key={c.key} className="flex flex-col items-center gap-1 text-xs text-tertiary">
                                    <input
                                        type="color"
                                        value={settings[c.key]}
                                        onChange={(e) => set(c.key, e.target.value)}
                                        className="h-9 w-full cursor-pointer rounded-md bg-primary ring-1 ring-primary"
                                    />
                                    {c.label}
                                </label>
                            ))}
                        </div>
                    </fieldset>

                    <div className="flex gap-2">
                        <button
                            type="button"
                            onClick={copy}
                            className="flex-1 rounded-md bg-primary-solid px-3 py-2 text-sm font-semibold text-white outline-focus-ring transition duration-100 ease-linear focus-visible:outline-2"
                        >
                            {copied ? "Copied" : "Copy settings"}
                        </button>
                        <button
                            type="button"
                            onClick={() => setSettings(newspaperDefaults)}
                            className="rounded-md px-3 py-2 text-sm font-semibold text-secondary ring-1 ring-primary outline-focus-ring transition duration-100 ease-linear hover:bg-primary_hover focus-visible:outline-2"
                        >
                            Reset
                        </button>
                    </div>
                    <pre className="overflow-x-auto rounded-md bg-secondary p-3 text-xs text-secondary">{output}</pre>
                </aside>

                <main className="flex min-w-0 flex-col gap-8">
                    <div className="flex flex-wrap gap-2">
                        {images.map((img) => (
                            <button
                                key={img.src}
                                type="button"
                                onClick={() => setSrc(img.src)}
                                aria-pressed={src === img.src}
                                className={cx(
                                    "rounded-md px-3 py-1.5 text-sm font-medium ring-1 ring-primary outline-focus-ring transition duration-100 ease-linear focus-visible:outline-2",
                                    src === img.src ? "bg-primary-solid text-white" : "bg-primary text-secondary hover:bg-primary_hover",
                                )}
                            >
                                {img.label}
                            </button>
                        ))}
                    </div>
                    {previews.map((p) => (
                        <section key={p.label} className="flex flex-col gap-2">
                            <h2 className="text-sm font-semibold text-secondary">{p.label}</h2>
                            <Halftone src={src} alt="" tone={{ preset: "newspaper", settings }} className={p.className} />
                        </section>
                    ))}
                </main>
            </div>
        </div>
    );
};
