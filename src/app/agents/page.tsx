import type { Metadata } from "next";
import { DM_Sans, Libre_Franklin } from "next/font/google";
import { AgentsView } from "@/components/explore/agents-view";
import { cx } from "@/utils/cx";

const displayFont = Libre_Franklin({ subsets: ["latin"], variable: "--font-ex31d", display: "swap" });
const bodyFont = DM_Sans({ subsets: ["latin"], variable: "--font-ex31", display: "swap" });

/** A showcase of the agent files. Kept out of search results because its text duplicates the real pages. */
export const metadata: Metadata = {
    title: "What an AI agent sees | Maicol Parker-Chavez",
    description: "Every page on this site as the plain text AI tools read, ready to copy into any AI tool.",
    robots: { index: false, follow: true },
};

export default function AgentsPage() {
    return <AgentsView home="/" fonts={cx(displayFont.variable, bodyFont.variable)} />;
}
