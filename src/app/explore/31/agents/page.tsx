import { DM_Sans, Libre_Franklin } from "next/font/google";
import { AgentsView } from "@/components/explore/agents-view";
import { exMetadata } from "@/components/explore/shared";
import { cx } from "@/utils/cx";

const displayFont = Libre_Franklin({ subsets: ["latin"], variable: "--font-ex31d", display: "swap" });
const bodyFont = DM_Sans({ subsets: ["latin"], variable: "--font-ex31", display: "swap" });

export const metadata = exMetadata("What an agent sees");

export default function AgentsPage() {
    return <AgentsView home="/explore/31" fonts={cx(displayFont.variable, bodyFont.variable)} />;
}
