import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { person } from "@/content/seo";

/** Share card for links on LinkedIn, Slack, and messaging apps. Matches the home hero: red field, white heavy caps. */
export const ogSize = { width: 1200, height: 630 };

const red = "#e02b00";
const font = (file: string) => readFile(join(process.cwd(), "src/app/fonts/og", file));

export async function ogCard({ title, stat }: { title: string; stat?: { value: string; label: string } }) {
    const [display, body] = await Promise.all([font("libre-franklin-900.woff"), font("dm-sans-500.woff")]);
    const titleSize = title.length > 40 ? 76 : 104;

    return new ImageResponse(
        <div
            style={{
                width: "100%",
                height: "100%",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                background: red,
                color: "#ffffff",
                padding: "72px 80px",
                fontFamily: "Body",
            }}
        >
            <div
                style={{
                    display: "flex",
                    fontFamily: "Display",
                    fontSize: titleSize,
                    lineHeight: 0.9,
                    letterSpacing: -2,
                    textTransform: "uppercase",
                    maxWidth: 1040,
                }}
            >
                {title}
            </div>
            <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: 48 }}>
                {stat ? (
                    <div style={{ display: "flex", flexDirection: "column", maxWidth: 680 }}>
                        <div style={{ display: "flex", fontFamily: "Display", fontSize: 64, lineHeight: 1 }}>{stat.value}</div>
                        <div style={{ display: "flex", fontSize: 26, lineHeight: 1.3, marginTop: 8 }}>{stat.label}</div>
                    </div>
                ) : (
                    <div style={{ display: "flex", fontSize: 30 }}>{person.jobTitle}</div>
                )}
                <div style={{ display: "flex", fontSize: 30, flexShrink: 0 }}>{person.name}</div>
            </div>
        </div>,
        {
            ...ogSize,
            fonts: [
                { name: "Display", data: display, weight: 900, style: "normal" },
                { name: "Body", data: body, weight: 500, style: "normal" },
            ],
        },
    );
}
