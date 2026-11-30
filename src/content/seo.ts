import { caseStudies } from "./case-studies";
import { contact } from "./site";

/** The one public origin. www and Vercel preview hosts point here through canonical tags and redirects. */
export const siteUrl = "https://maicolparkerchavez.com";

export const person = {
    name: "Maicol Parker-Chavez",
    jobTitle: "Product Manager, AI Products",
    /** From the 11.29.26 resume summary. */
    description: "Product manager for AI products. I validate what users need before engineering commits, then help teams scale what works.",
    image: "/images/maicol-workshop.jpg",
    sameAs: [contact.linkedin, "https://github.com/mparkerchavez"],
    knowsAbout: ["AI product management", "Enterprise AI adoption", "Product discovery and validation", "Prototyping", "Model Context Protocol (MCP)"],
    alumniOf: "Platt College",
};

const personId = `${siteUrl}/#person`;

export const homeJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "WebSite",
            "@id": `${siteUrl}/#website`,
            url: siteUrl,
            name: person.name,
            publisher: { "@id": personId },
        },
        {
            "@type": "ProfilePage",
            "@id": `${siteUrl}/#profile`,
            url: siteUrl,
            isPartOf: { "@id": `${siteUrl}/#website` },
            mainEntity: {
                "@type": "Person",
                "@id": personId,
                name: person.name,
                url: siteUrl,
                jobTitle: person.jobTitle,
                description: person.description,
                image: `${siteUrl}${person.image}`,
                sameAs: person.sameAs,
                knowsAbout: person.knowsAbout,
                alumniOf: { "@type": "CollegeOrUniversity", name: person.alumniOf },
            },
        },
    ],
};

export const caseStudyJsonLd = (slug: string) => {
    const study = caseStudies.find((c) => c.slug === slug);
    if (!study) return null;
    return {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: study.title,
        description: study.summary.lead,
        url: `${siteUrl}/${study.slug}`,
        mainEntityOfPage: `${siteUrl}/${study.slug}`,
        image: `${siteUrl}${study.summary.image.src}`,
        author: { "@type": "Person", "@id": personId, name: person.name, url: siteUrl },
        isPartOf: { "@id": `${siteUrl}/#website` },
    };
};
