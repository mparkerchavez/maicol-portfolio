/** @type {import('next').NextConfig} */
const nextConfig = {
    experimental: {
        optimizePackageImports: ["@untitledui/icons"],
    },
    async redirects() {
        return [
            // One public host: send www to the bare domain.
            {
                source: "/:path*",
                has: [{ type: "host", value: "www.maicolparkerchavez.com" }],
                destination: "https://maicolparkerchavez.com/:path*",
                permanent: true,
            },
            { source: "/index.html", destination: "/", permanent: true },
            { source: "/ai-enablement.html", destination: "/ai-enablement", permanent: true },
            { source: "/strategy-horizon.html", destination: "/strategy-horizon", permanent: true },
            { source: "/innovation-sprints.html", destination: "/innovation-sprints", permanent: true },
        ];
    },
};

nextConfig.rewrites = async () => [
    // Markdown twin of any page for AI tools: /ai-enablement.md, /index.md, /resume.md.
    { source: "/:slug([a-z0-9-]+).md", destination: "/md/:slug" },
];

export default nextConfig;
