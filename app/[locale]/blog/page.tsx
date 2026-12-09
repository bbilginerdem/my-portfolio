import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
import BlogExplorer from "@/components/blog/BlogExplorer";
import JsonLd from "@/components/seo/JsonLd";
import SectionHeader from "@/components/ui/SectionHeader";
import { routing } from "@/i18n/routing";
import { getAllPosts } from "@/lib/blog";
import { getFeedAlternateTypes } from "@/lib/feeds";
import { SITE_OWNER, SITE_URL } from "@/lib/site";
import { createBreadcrumbSchema, createJsonLdGraph } from "@/lib/structured-data";

type Props = {
	params: Promise<{ locale: string }>;
	searchParams?: Promise<{ [key: string]: string | string[] | undefined }>;
};

export async function generateMetadata(props: Props) {
	const { locale } = await props.params;
	const t = await getTranslations({ locale, namespace: "Blog" });
	const title = `${t("title")} | ${SITE_OWNER}`;
	const description = t("description");
	const path = `/${locale}/blog`;

	return {
		title,
		description,
		alternates: {
			canonical: path,
			languages: {
				en: "/en/blog",
				tr: "/tr/blog",
				"x-default": "/en/blog",
			},
			types: getFeedAlternateTypes(locale),
		},
		openGraph: {
			type: "website",
			locale: locale === "tr" ? "tr_TR" : "en_US",
			url: path,
			siteName: SITE_OWNER,
			title,
			description,
		},
		twitter: {
			card: "summary_large_image",
			title,
			description,
		},
	};
}

export default async function BlogPage(props: Readonly<Props>) {
	const { locale } = await props.params;

	if (!hasLocale(routing.locales, locale)) {
		notFound();
	}

	const [t, breadcrumbs, allPosts, searchParams] = await Promise.all([
		getTranslations({ locale, namespace: "Blog" }),
		getTranslations({ locale, namespace: "Breadcrumbs" }),
		getAllPosts(locale),
		props.searchParams,
	]);
	const tag = typeof searchParams?.tag === "string" ? searchParams.tag : undefined;
	const initialQuery = typeof searchParams?.q === "string" ? searchParams.q : "";
	const allTags = Array.from(new Set(allPosts.flatMap((post) => post.tags)));
	const structuredData = createJsonLdGraph([
		createBreadcrumbSchema([
			{ name: breadcrumbs("home"), url: `${SITE_URL}/${locale}` },
			{ name: breadcrumbs("blog"), url: `${SITE_URL}/${locale}/blog` },
		]),
	]);
	const feeds = [
		{
			href: `/feeds/${locale}/rss.xml`,
			label: t("rss"),
			ariaLabel: t("rssLabel"),
			type: "application/rss+xml",
		},
		{
			href: `/feeds/${locale}/atom.xml`,
			label: t("atom"),
			ariaLabel: t("atomLabel"),
			type: "application/atom+xml",
		},
		{
			href: `/feeds/${locale}/feed.json`,
			label: t("jsonFeed"),
			ariaLabel: t("jsonFeedLabel"),
			type: "application/feed+json",
		},
	];

	return (
		<main className="page-shell section-space relative pb-40">
			<JsonLd data={structuredData} />
			<section className="relative w-full max-w-5xl scroll-mt-28">
				<div className="text-center">
					<SectionHeader mb="mb8">{t("title")}</SectionHeader>
					<p className="text-muted mx-auto mt-5 max-w-2xl">{t("description")}</p>
					<nav aria-label={t("subscribe")} className="mt-6 flex flex-wrap justify-center gap-2">
						{feeds.map((feed) => (
							<a
								key={feed.href}
								href={feed.href}
								type={feed.type}
								aria-label={feed.ariaLabel}
								className="border-line bg-surface/60 text-muted hover:border-cool-indigo/40 hover:text-cool-indigo inline-flex min-h-11 items-center rounded-full border px-4 py-2 text-xs font-bold transition-colors"
							>
								{feed.label}
							</a>
						))}
					</nav>
				</div>

				<BlogExplorer
					posts={allPosts}
					tags={allTags}
					selectedTag={tag}
					initialQuery={initialQuery}
					locale={locale}
				/>
			</section>
		</main>
	);
}
