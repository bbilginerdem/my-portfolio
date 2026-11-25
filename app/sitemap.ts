import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { getAllPosts } from "@/lib/blog";
import { SITE_URL } from "@/lib/site";

function alternates(path: string, locales: readonly string[]) {
	return {
		languages: Object.fromEntries(
			locales.map((locale) => [locale, `${SITE_URL}/${locale}${path}`]),
		),
	};
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
	const { locales } = routing;

	const postsByLocale = new Map<string, Awaited<ReturnType<typeof getAllPosts>>>(
		await Promise.all(locales.map(async (locale) => [locale, await getAllPosts(locale)] as const)),
	);

	const localesForPost = (slug: string) =>
		locales.filter((locale) => postsByLocale.get(locale)?.some((post) => post.slug === slug));

	const staticPaths = [
		{ path: "", priority: 1 },
		{ path: "/blog", priority: 0.8 },
	];

	const staticEntries: MetadataRoute.Sitemap = staticPaths.flatMap(({ path, priority }) =>
		locales.map((locale) => ({
			url: `${SITE_URL}/${locale}${path}`,
			lastModified: new Date(),
			changeFrequency: "weekly" as const,
			priority,
			alternates: alternates(path, locales),
		})),
	);

	const postEntries: MetadataRoute.Sitemap = locales.flatMap((locale) =>
		(postsByLocale.get(locale) ?? []).map((post) => ({
			url: `${SITE_URL}/${locale}/blog/${post.slug}`,
			lastModified: new Date(post.lastModified ?? post.publishDate),
			changeFrequency: "monthly" as const,
			priority: 0.7,
			alternates: alternates(`/blog/${post.slug}`, localesForPost(post.slug)),
		})),
	);

	return [...staticEntries, ...postEntries];
}
