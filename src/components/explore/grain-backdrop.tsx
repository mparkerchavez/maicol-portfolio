"use client";

import { useEffect, useState } from "react";
import { GrainGradient, type GrainGradientProps } from "@paper-design/shaders-react";

const red = "#e02b00";
const neon = "#c9ff1f";

type Look = Pick<GrainGradientProps, "colorBack" | "colors" | "shape" | "softness" | "intensity" | "noise" | "speed" | "scale" | "rotation" | "offsetX" | "offsetY">;

/**
 * Looks for the hero and footer texture, built on Paper's Grain Gradient shader.
 * Preview any of them by adding ?grain=<name> to the URL. `glow` is the default.
 *
 * - noise: the grain. 0.15 is barely there, 0.3 reads as film grain.
 * - intensity: how far the color bands warp into each other.
 * - colors: a ramp from first to last. See `glow` for how to order them.
 * - softness: how long each color blends into the next. Lower keeps the in-between orange narrow.
 */
export const grainLooks = {
    /** Red only, the first pass. */
    quiet: { colorBack: red, colors: ["#e63a0c", "#d02700", red, "#c92500"], shape: "corners", softness: 1, intensity: 0.18, noise: 0.16, speed: 0.12 },
    /**
     * Red that warms into neon at its brightest points, with grain.
     * Colors run as one ramp from first to last, so keep them in order (dark red to neon).
     * Out-of-order colors draw rings. Neon stays at full strength: faded neon over red turns mustard.
     * More red stops before the neon means less neon on screen. The shader takes 7 colors at most.
     * Each red is a slightly different shade: grain works by nudging pixels to the next color,
     * so identical reds would leave the red areas flat.
     */
    glow: {
        colorBack: red,
        colors: ["#b51f00", "#c22300", "#cf2700", "#d92900", red, "#e8350a", neon],
        shape: "corners",
        softness: 0,
        intensity: 1,
        noise: 0,
        speed: 1.2,
        scale: 1.2,
    },
    /** Slow red and neon waves, with the neon kept to thin bands. */
    wave: { colorBack: red, colors: [red, "#c92500", red, `${neon}66`], shape: "wave", softness: 0.9, intensity: 0.35, noise: 0.28, speed: 0.2, scale: 0.6, rotation: 20 },
    /** A single soft neon blob drifting under the red. */
    blob: { colorBack: red, colors: ["#c92500", `${neon}4d`, red], shape: "blob", softness: 1, intensity: 0.4, noise: 0.26, speed: 0.15, scale: 1.6 },
} satisfies Record<string, Look>;

export type GrainLook = keyof typeof grainLooks;

/**
 * A moving grain texture behind a solid color block.
 * The parent needs `relative isolate overflow-hidden`. The block's CSS background stays as the
 * fallback while WebGL loads, or when it is unavailable. Motion stops for reduced motion.
 */
export const GrainBackdrop = ({ look = "glow" }: { look?: GrainLook }) => {
    const [still, setStill] = useState(false);
    const [active, setActive] = useState<GrainLook>(look);

    useEffect(() => {
        const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
        const update = () => setStill(mq.matches);
        update();
        mq.addEventListener("change", update);
        const fromUrl = new URLSearchParams(window.location.search).get("grain");
        if (fromUrl && fromUrl in grainLooks) setActive(fromUrl as GrainLook);
        return () => mq.removeEventListener("change", update);
    }, []);

    const { speed, ...params } = grainLooks[active] as Look;

    return (
        <GrainGradient
            aria-hidden
            className="pointer-events-none absolute inset-0 -z-10"
            style={{ width: "100%", height: "100%" }}
            {...params}
            speed={still ? 0 : speed}
        />
    );
};
