import rehypeShiki from "@shikijs/rehype";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import PostCover from "@/components/blog/PostCover";
import PostTags from "@/components/blog/PostTags";
import ShareButton from "@/components/blog/ShareButton";
import { Link } from "@/i18n/navigation";
import { type Locale, routing } from "@/i18n/routing";
import { getAllPosts, getPostBySlug, postExists } from "@/lib/blog";
import { SITE_OWNER, SITE_URL } from "@/lib/site";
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

	const post = await getPostBySlug(slug, locale);
	const t = await getTranslations("Blog");

	if (!post) {
		notFound();
	}

	return (
		<main className="relative px-5 py-12 sm:px-8 sm:py-16 lg:py-20">
			<article className="mx-auto w-full max-w-4xl">
				<div className="mx-auto mb-10 w-full max-w-3xl">
					<Link
						href="/blog"
						className="group inline-flex items-center gap-2 rounded text-sm font-medium text-gray-700 transition-colors hover:text-gray-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 dark:text-gray-300 dark:hover:text-white"
					>
						<span aria-hidden="true" className="transition-transform group-hover:-translate-x-1">
							&larr;
						</span>
						{t("backToBlogs")}
					</Link>
				</div>

				<header className="mx-auto mb-14 w-full max-w-3xl">
					<PostTags tags={post.metadata.tags} variant="header" maxVisible={5} />
					<h1 className="text-4xl leading-[1.08] font-bold tracking-[-0.035em] text-balance text-gray-950 sm:text-5xl dark:text-white">
						{post.metadata.title}
					</h1>
					<p className="mt-6 max-w-2xl text-lg leading-relaxed text-pretty text-gray-600 sm:text-xl dark:text-gray-400">
						{post.metadata.excerpt}
					</p>
					<div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-5 border-y border-black/10 py-5 text-sm dark:border-white/10">
						<div className="flex flex-col">
							<span className="text-xs font-semibold tracking-wider text-gray-500 uppercase dark:text-gray-400">
								{t("published")}
							</span>
							<time
								className="mt-1 font-medium text-gray-900 dark:text-gray-200"
								dateTime={post.metadata.publishDate}
							>
								{formatPostDate(post.metadata.publishDate, locale, {
									year: "numeric",
									month: "long",
									day: "numeric",
								})}
							</time>
						</div>
						<div className="hidden h-9 w-px bg-black/10 sm:block dark:bg-white/10" />
						<div className="flex flex-col">
							<span className="text-xs font-semibold tracking-wider text-gray-500 uppercase dark:text-gray-400">
								{t("readTime")}
							</span>
							<span className="mt-1 font-medium text-gray-900 dark:text-gray-200">
								{post.metadata.readingTime} {t("minRead")}
							</span>
						</div>
						<div className="flex items-center gap-3 sm:ml-auto">
							<div
								aria-hidden="true"
								className="bg-accent-soft text-accent flex h-9 w-9 items-center justify-center rounded-full text-xs font-bold"
							>
								BE
							</div>
							<span className="hidden font-semibold text-gray-900 sm:inline dark:text-gray-200">
								{post.metadata.author}
							</span>
						</div>
					</div>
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

				<footer className="mx-auto mt-16 flex w-full max-w-3xl flex-wrap items-center justify-between gap-6 border-t border-black/10 pt-8 dark:border-white/10">
					<PostTags tags={post.metadata.tags} variant="footer" maxVisible={5} />
					<ShareButton title={post.metadata.title} />
				</footer>
			</article>
		</main>
	);
}
