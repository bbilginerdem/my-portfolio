import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
import BlogTagFilter from "@/components/blog/BlogTagFilter";
import PostCover from "@/components/blog/PostCover";
import PostTags from "@/components/blog/PostTags";
import SectionHeader from "@/components/ui/SectionHeader";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { getAllPosts } from "@/lib/blog";
import { SITE_OWNER } from "@/lib/site";
import { formatPostDate } from "@/lib/utils";

type Props = {
	params: Promise<{ locale: string }>;
	searchParams?: Promise<{ [key: string]: string | string[] | undefined }>;
};

export async function generateMetadata(props: Props) {
	const { locale } = await props.params;
	const t = await getTranslations({ locale, namespace: "Blog" });
	return {
		title: `${t("title")} | ${SITE_OWNER}`,
		description: t("description"),
	};
}

export default async function BlogPage(props: Readonly<Props>) {
	const { locale } = await props.params;

	if (!hasLocale(routing.locales, locale)) {
		notFound();
	}

	const t = await getTranslations("Blog");

	const searchParams = await props.searchParams;
	const tag = typeof searchParams?.tag === "string" ? searchParams.tag : undefined;

	const allPosts = await getAllPosts(locale);
	const posts = tag ? allPosts.filter((p) => p.tags.includes(tag)) : allPosts;
	const allTags = Array.from(new Set(allPosts.flatMap((p) => p.tags)));

	return (
		<main className="page-shell section-space relative pb-40">
			<section className="relative w-full max-w-5xl scroll-mt-28">
				<div className="text-center">
					<SectionHeader mb="mb8">{t("title")}</SectionHeader>
					<p className="text-muted mx-auto mt-5 max-w-2xl">{t("description")}</p>
				</div>

				<BlogTagFilter tags={allTags} selectedTag={tag} allLabel={t("all")} />

				<div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
					{posts.map((post) => (
						<Link
							key={post.slug}
							href={`/blog/${post.slug}`}
							className="group border-line bg-surface/70 hover:border-accent/35 hover:bg-surface flex flex-col overflow-hidden rounded-[1.5rem] border transition-all hover:-translate-y-1 hover:shadow-md"
						>
							<PostCover
								post={post}
								sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, calc(100vw - 2.5rem)"
							/>
							<div className="flex flex-1 flex-col p-6 sm:p-8">
								<div className="text-muted flex items-center gap-3 text-xs">
									<time dateTime={post.publishDate}>
										{formatPostDate(post.publishDate, locale, {
											month: "short",
											day: "numeric",
											year: "numeric",
										})}
									</time>
									<span>&bull;</span>
									<span>
										{post.readingTime} {t("minRead")}
									</span>
								</div>
								<h3 className="display-title group-hover:text-accent mt-4 text-2xl leading-tight transition-colors">
									{post.title}
								</h3>
								<p className="text-muted mt-3 line-clamp-3 text-sm leading-relaxed">
									{post.excerpt}
								</p>
								<PostTags tags={post.tags} variant="card" maxVisible={post.tags.length} />
							</div>
						</Link>
					))}
				</div>
			</section>
		</main>
	);
}
