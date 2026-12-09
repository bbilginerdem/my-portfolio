import rehypeShiki from "@shikijs/rehype";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import PostCover from "@/components/blog/PostCover";
import PostTags from "@/components/blog/PostTags";
import ShareButton from "@/components/blog/ShareButton";
import JsonLd from "@/components/seo/JsonLd";
import { Link } from "@/i18n/navigation";
import { type Locale, routing } from "@/i18n/routing";
import { getAllPosts, getPostBySlug, postExists } from "@/lib/blog";
import { getFeedAlternateTypes } from "@/lib/feeds";
import { SITE_OWNER, SITE_URL } from "@/lib/site";
import {
	createBlogPostingSchema,
	createBreadcrumbSchema,
	createJsonLdGraph,
	createPersonSchema,
} from "@/lib/structured-data";
import { formatPostDate } from "@/lib/utils";

type Props = Readonly<{
	params: Promise<{ slug: string; locale: string }>;
}>;

export const dynamicParams = false;

export async function generateStaticParams() {
	const paramsPerLocale = await Promise.all(
		routing.locales.map(async (locale) =>
			(await getAllPosts(locale)).map((post) => ({ locale, slug: post.slug })),
		),
	);

	return paramsPerLocale.flat();
}

export async function generateMetadata({ params }: Props) {
	const { slug, locale } = await params;

	if (!routing.locales.includes(locale as Locale)) {
		return {
			title: "Post Not Found",
		};
	}

	const t = await getTranslations({ locale, namespace: "Blog" });
	const post = await getPostBySlug(slug, locale);

	if (!post) {
		return {
			title: t("postNotFound"),
		};
	}

	const path = `/blog/${slug}`;

	const availableLocales = await Promise.all(
		routing.locales.map(async (candidate) =>
			candidate === locale || (await postExists(slug, candidate)) ? candidate : null,
		),
	);

	const languages = Object.fromEntries(
		availableLocales
			.filter((candidate) => candidate !== null)
			.map((candidate) => [candidate, `${SITE_URL}/${candidate}${path}`]),
	);

	const description = post.metadata.seo?.metaDescription || post.metadata.excerpt;

	return {
		title: `${post.metadata.title} | ${SITE_OWNER}`,
		description,
		alternates: {
			canonical: `${SITE_URL}/${locale}${path}`,
			languages,
			types: getFeedAlternateTypes(locale),
		},
		openGraph: {
			type: "article",
			locale: locale === "tr" ? "tr_TR" : "en_US",
			url: `${SITE_URL}/${locale}${path}`,
			siteName: SITE_OWNER,
			title: post.metadata.title,
			description,
			publishedTime: post.metadata.publishDate,
			modifiedTime: post.metadata.lastModified ?? post.metadata.publishDate,
			authors: [SITE_OWNER],
		},
		twitter: {
			card: "summary_large_image",
			title: post.metadata.title,
			description,
		},
	};
}

export default async function BlogPostPage({ params }: Props) {
	const { slug, locale } = await params;

	if (!routing.locales.includes(locale as Locale)) {
		notFound();
	}

	const [post, t, breadcrumbs] = await Promise.all([
		getPostBySlug(slug, locale),
		getTranslations({ locale, namespace: "Blog" }),
		getTranslations({ locale, namespace: "Breadcrumbs" }),
	]);

	if (!post) {
		notFound();
	}

	const structuredData = createJsonLdGraph([
		createPersonSchema(locale),
		createBlogPostingSchema(locale, post.metadata),
		createBreadcrumbSchema([
			{ name: breadcrumbs("home"), url: `${SITE_URL}/${locale}` },
			{ name: breadcrumbs("blog"), url: `${SITE_URL}/${locale}/blog` },
			{ name: post.metadata.title, url: `${SITE_URL}/${locale}/blog/${slug}` },
		]),
	]);

	return (
		<main className="relative px-5 py-12 sm:px-8 sm:py-16 lg:py-20">
			<JsonLd data={structuredData} />
			<article className="mx-auto w-full max-w-4xl">
				<div className="mx-auto mb-10 w-full max-w-3xl">
					<Link
						href="/blog"
						className="group text-muted hover:text-ink inline-flex min-h-11 items-center gap-2 rounded text-sm font-medium transition-colors"
					>
						<span aria-hidden="true" className="transition-transform group-hover:-translate-x-1">
							&larr;
						</span>
						{t("backToBlogs")}
					</Link>
				</div>

				<header className="mx-auto mb-14 w-full max-w-3xl">
					<PostTags tags={post.metadata.tags} variant="header" maxVisible={5} />
					<h1 className="text-ink text-[clamp(2rem,8vw,3rem)] leading-[1.08] font-bold tracking-[-0.035em] text-balance">
						{post.metadata.title}
					</h1>
					<p className="text-muted mt-6 max-w-2xl text-lg leading-relaxed text-pretty sm:text-xl">
						{post.metadata.excerpt}
					</p>
					<dl className="border-line mt-8 grid grid-cols-2 gap-x-6 gap-y-5 border-y py-5 text-sm sm:flex sm:flex-wrap sm:items-center">
						<div className="flex flex-col">
							<dt className="text-muted text-xs font-semibold tracking-wider uppercase">
								{t("published")}
							</dt>
							<dd className="text-ink mt-1 font-medium">
								<time dateTime={post.metadata.publishDate}>
									{formatPostDate(post.metadata.publishDate, locale, {
										year: "numeric",
										month: "long",
										day: "numeric",
									})}
								</time>
							</dd>
						</div>
						<div className="bg-line hidden h-9 w-px sm:block" aria-hidden="true" />
						<div className="flex flex-col">
							<dt className="text-muted text-xs font-semibold tracking-wider uppercase">
								{t("readTime")}
							</dt>
							<dd className="text-ink mt-1 font-medium">
								{post.metadata.readingTime} {t("minRead")}
							</dd>
						</div>
						<div className="flex flex-col sm:ml-auto sm:text-right">
							<dt className="text-muted text-xs font-semibold tracking-wider uppercase">
								{t("writtenBy")}
							</dt>
							<dd className="text-ink mt-1 font-medium">{post.metadata.author}</dd>
						</div>
					</dl>
				</header>

				<PostCover
					post={post.metadata}
					sizes="(min-width: 1024px) 48rem, calc(100vw - 2.5rem)"
					priority
					className="border-line mx-auto mb-14 max-w-3xl rounded-[1.5rem] border"
				/>

				<div className="blog-content prose prose-slate dark:prose-invert prose-headings:font-sans prose-table:block prose-table:w-full prose-table:overflow-x-auto mx-auto max-w-[68ch]">
					<MDXRemote
						source={post.content}
						components={{ h1: () => null }}
						options={{
							mdxOptions: {
								remarkPlugins: [remarkGfm],
								rehypePlugins: [[rehypeShiki, { theme: "github-dark-dimmed" }]],
							},
						}}
					/>
				</div>

				<footer className="border-line mx-auto mt-16 flex w-full max-w-3xl flex-wrap items-center justify-between gap-6 border-t pt-8">
					<PostTags tags={post.metadata.tags} variant="footer" maxVisible={5} />
					<ShareButton title={post.metadata.title} />
				</footer>
			</article>
		</main>
	);
}
