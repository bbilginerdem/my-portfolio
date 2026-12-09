import { SITE_OWNER, SITE_URL } from "@/lib/site";
import type { BlogMetadata } from "@/lib/types";

const PERSON_ID = `${SITE_URL}/#person`;

type BreadcrumbItem = {
	name: string;
	url: string;
};

export function createPersonSchema(locale: string) {
	return {
		"@type": "Person",
		"@id": PERSON_ID,
		name: SITE_OWNER,
		url: `${SITE_URL}/${locale}`,
		image: `${SITE_URL}/images/pp.jpg`,
		jobTitle: locale === "tr" ? "Frontend Geliştirici" : "Frontend Developer",
		address: {
			"@type": "PostalAddress",
			addressLocality: "Ankara",
			addressCountry: "TR",
		},
		sameAs: ["https://github.com/bbilginerdem", "https://www.linkedin.com/in/bbilginerdem/"],
		knowsAbout: ["React", "Next.js", "TypeScript", "Frontend Development", "React Native"],
	};
}

export function createWebsiteSchema(locale: string, title: string, description: string) {
	return {
		"@type": "WebSite",
		"@id": `${SITE_URL}/${locale}#website`,
		url: `${SITE_URL}/${locale}`,
		name: title,
		description,
		inLanguage: locale,
		publisher: { "@id": PERSON_ID },
		potentialAction: {
			"@type": "SearchAction",
			target: `${SITE_URL}/${locale}/blog?q={search_term_string}`,
			"query-input": "required name=search_term_string",
		},
	};
}

export function createBreadcrumbSchema(items: BreadcrumbItem[]) {
	return {
		"@type": "BreadcrumbList",
		itemListElement: items.map((item, index) => ({
			"@type": "ListItem",
			position: index + 1,
			name: item.name,
			item: item.url,
		})),
	};
}

export function createBlogPostingSchema(locale: string, post: BlogMetadata) {
	const url = `${SITE_URL}/${locale}/blog/${post.slug}`;

	return {
		"@type": "BlogPosting",
		"@id": `${url}#article`,
		mainEntityOfPage: url,
		url,
		headline: post.title,
		description: post.seo?.metaDescription || post.excerpt,
		image: [`${url}/opengraph-image`],
		datePublished: post.publishDate,
		dateModified: post.lastModified ?? post.publishDate,
		inLanguage: locale,
		articleSection: post.category,
		keywords: post.seo?.keywords ?? post.tags,
		author: { "@id": PERSON_ID },
		publisher: { "@id": PERSON_ID },
	};
}

export function createJsonLdGraph(nodes: unknown[]) {
	return {
		"@context": "https://schema.org",
		"@graph": nodes,
	};
}

export function serializeJsonLd(data: unknown) {
	return JSON.stringify(data).replace(/</g, "\\u003c");
}
