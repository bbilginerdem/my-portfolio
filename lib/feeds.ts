import { getTranslations } from "next-intl/server";
import { getAllPosts } from "@/lib/blog";
import { SITE_OWNER, SITE_URL } from "@/lib/site";

const FEED_CACHE_CONTROL = "public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800";

type FeedPost = Awaited<ReturnType<typeof getAllPosts>>[number];

function escapeXml(value: string) {
	return value
		.replace(/&/g, "&amp;")
		.replace(/</g, "&lt;")
		.replace(/>/g, "&gt;")
		.replace(/"/g, "&quot;")
		.replace(/'/g, "&apos;");
}

function getPostUrl(locale: string, slug: string) {
	return `${SITE_URL}/${locale}/blog/${slug}`;
}

function getPostImageUrl(locale: string, slug: string) {
	return `${getPostUrl(locale, slug)}/opengraph-image`;
}

function getUpdatedDate(posts: FeedPost[]) {
	const latest = posts[0];
	return new Date(latest?.lastModified ?? latest?.publishDate ?? 0).toISOString();
}

function getFeedUrl(locale: string, format: "rss.xml" | "atom.xml" | "feed.json") {
	return `${SITE_URL}/feeds/${locale}/${format}`;
}

function createFeedResponse(body: string, contentType: string) {
	return new Response(body, {
		headers: {
			"Cache-Control": FEED_CACHE_CONTROL,
			"Content-Type": contentType,
		},
	});
}

export function getFeedAlternateTypes(locale: string) {
	return {
		"application/rss+xml": `/feeds/${locale}/rss.xml`,
		"application/atom+xml": `/feeds/${locale}/atom.xml`,
		"application/feed+json": `/feeds/${locale}/feed.json`,
	};
}

export async function createRssFeed(locale: string) {
	const [posts, t] = await Promise.all([
		getAllPosts(locale),
		getTranslations({ locale, namespace: "Blog" }),
	]);
	const feedUrl = getFeedUrl(locale, "rss.xml");
	const homeUrl = `${SITE_URL}/${locale}/blog`;
	const items = posts
		.map((post) => {
			const url = getPostUrl(locale, post.slug);
			return `
		<item>
			<title>${escapeXml(post.title)}</title>
			<link>${url}</link>
			<guid isPermaLink="true">${url}</guid>
			<description>${escapeXml(post.excerpt)}</description>
			<pubDate>${new Date(post.publishDate).toUTCString()}</pubDate>
			<dc:creator>${escapeXml(post.author)}</dc:creator>
			${post.tags.map((tag) => `<category>${escapeXml(tag)}</category>`).join("")}
		</item>`;
		})
		.join("");

	return createFeedResponse(
		`<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/">
	<channel>
		<title>${escapeXml(t("title"))}</title>
		<link>${homeUrl}</link>
		<description>${escapeXml(t("description"))}</description>
		<language>${locale}</language>
		<lastBuildDate>${new Date(getUpdatedDate(posts)).toUTCString()}</lastBuildDate>
		<atom:link href="${feedUrl}" rel="self" type="application/rss+xml" />${items}
	</channel>
</rss>`,
		"application/rss+xml; charset=utf-8",
	);
}

export async function createAtomFeed(locale: string) {
	const [posts, t] = await Promise.all([
		getAllPosts(locale),
		getTranslations({ locale, namespace: "Blog" }),
	]);
	const feedUrl = getFeedUrl(locale, "atom.xml");
	const homeUrl = `${SITE_URL}/${locale}/blog`;
	const entries = posts
		.map((post) => {
			const url = getPostUrl(locale, post.slug);
			return `
	<entry>
		<id>${url}</id>
		<title>${escapeXml(post.title)}</title>
		<link href="${url}" rel="alternate" type="text/html" />
		<published>${new Date(post.publishDate).toISOString()}</published>
		<updated>${new Date(post.lastModified ?? post.publishDate).toISOString()}</updated>
		<summary>${escapeXml(post.excerpt)}</summary>
		<author><name>${escapeXml(post.author)}</name></author>
		${post.tags.map((tag) => `<category term="${escapeXml(tag)}" />`).join("")}
	</entry>`;
		})
		.join("");

	return createFeedResponse(
		`<?xml version="1.0" encoding="UTF-8"?>
<feed xmlns="http://www.w3.org/2005/Atom" xml:lang="${locale}">
	<id>${feedUrl}</id>
	<title>${escapeXml(t("title"))}</title>
	<subtitle>${escapeXml(t("description"))}</subtitle>
	<updated>${getUpdatedDate(posts)}</updated>
	<link href="${feedUrl}" rel="self" type="application/atom+xml" />
	<link href="${homeUrl}" rel="alternate" type="text/html" />
	<author><name>${escapeXml(SITE_OWNER)}</name></author>${entries}
</feed>`,
		"application/atom+xml; charset=utf-8",
	);
}

export async function createJsonFeed(locale: string) {
	const [posts, t] = await Promise.all([
		getAllPosts(locale),
		getTranslations({ locale, namespace: "Blog" }),
	]);

	return createFeedResponse(
		JSON.stringify({
			version: "https://jsonfeed.org/version/1.1",
			title: t("title"),
			home_page_url: `${SITE_URL}/${locale}/blog`,
			feed_url: getFeedUrl(locale, "feed.json"),
			description: t("description"),
			language: locale,
			authors: [{ name: SITE_OWNER, url: `${SITE_URL}/${locale}` }],
			items: posts.map((post) => {
				const url = getPostUrl(locale, post.slug);
				return {
					id: url,
					url,
					title: post.title,
					summary: post.excerpt,
					content_text: post.excerpt,
					image: getPostImageUrl(locale, post.slug),
					date_published: new Date(post.publishDate).toISOString(),
					date_modified: new Date(post.lastModified ?? post.publishDate).toISOString(),
					authors: [{ name: post.author }],
					tags: post.tags,
				};
			}),
		}),
		"application/feed+json; charset=utf-8",
	);
}
