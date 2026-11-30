import { llmsFullTxt } from "@/content/agent-text";

export const dynamic = "force-static";

export function GET() {
    return new Response(llmsFullTxt(), {
        headers: { "Content-Type": "text/plain; charset=utf-8", "X-Robots-Tag": "noindex" },
    });
}
