import type { Metadata } from "next";
import { DM_Sans, Libre_Franklin } from "next/font/google";
import { RoundFive } from "@/components/explore/round5";
import { JsonLd } from "@/components/seo/json-ld";
import { homeJsonLd } from "@/content/seo";
import { cx } from "@/utils/cx";

const displayFont = Libre_Franklin({ subsets: ["latin"], variable: "--font-ex31d", display: "swap" });
const bodyFont = DM_Sans({ subsets: ["latin"], variable: "--font-ex31", display: "swap" });

export const metadata: Metadata = {
    alternates: { canonical: "/", types: { "text/markdown": "/index.md" } },
};

export default function HomePage() {
    return (
        <>
            <JsonLd data={homeJsonLd} />
            <RoundFive
                n={31}
                fonts={cx(displayFont.variable, bodyFont.variable)}
                display="font-extrabold tracking-[-0.02em]"
                grid="offset"
                lead="top"
                rows="three"
                casesFirst
                inlineStat
                titleFirst
                unifiedType
                heroVh={90}
                scrollTone
                grain
                agentFooter={{ viewHref: "/agents" }}
                hideBar
                leadAspect="lg:aspect-[21/10]"
                mobileMenu
                heroCaps="max-w-[80%] max-lg:max-w-none font-black tracking-[-0.025em] leading-[0.88] max-lg:leading-[0.98] text-[clamp(2.75rem,min(8.2vw,11svh),9rem)]"
                tone={{ preset: "newspaper" }}
                capsClose
                casePath=""
            />
        </>
    );
}
