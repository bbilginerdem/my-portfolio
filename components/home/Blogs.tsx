"use client";

import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import PostCover from "@/components/blog/PostCover";
import PostTags from "@/components/blog/PostTags";
import { Link } from "@/i18n/navigation";
import { useSectionInView } from "@/lib/hooks";
import type { BlogMetadata } from "@/lib/types";
import { formatPostDate } from "@/lib/utils";
import SectionHeader from "../ui/SectionHeader";

interface BlogsProps {
	posts: BlogMetadata[];
}

export default function Blogs({ posts }: Readonly<BlogsProps>) {
	const { ref } = useSectionInView("Blog", 0.2);
	const t = useTranslations("Blog");
	const locale = useLocale();

	return (
		<section ref={ref} id="blog" className="page-shell section-space scroll-mt-24">
			<SectionHeader
				mb="mb12"
				layout="split"
				index="04"
				eyebrow={t("eyebrow")}
				description={t("latestDescription")}
			>
				{t("latestTitle")}
			</SectionHeader>

			<div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
				{posts.map((post) => (
					<Link
						key={post.slug}
						href={`/blog/${post.slug}`}
						className="cool-card group border-line hover:border-cool-indigo/40 flex h-full flex-col overflow-hidden rounded-[1.5rem] border backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_-32px_rgb(0_0_0_/_40%)]"
					>
						<PostCover
							post={post}
							sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, calc(100vw - 2.5rem)"
						/>
						<div className="flex flex-1 flex-col p-6 sm:p-7">
							<div className="text-muted flex items-center justify-between gap-3 text-[0.7rem] font-medium">
								<time dateTime={post.publishDate}>
									{formatPostDate(post.publishDate, locale, {
										month: "short",
										day: "numeric",
										year: "numeric",
									})}
								</time>
								<span className="cool-dot h-1 w-1 rounded-full" aria-hidden="true" />
								<span>
									{post.readingTime} {t("minRead")}
								</span>
							</div>
							<h3 className="display-title group-hover:text-cool-indigo mt-7 text-[1.8rem] leading-[1.08] transition-colors">
								{post.title}
							</h3>
							<p className="text-muted mt-4 line-clamp-3 text-sm leading-relaxed">{post.excerpt}</p>
							<PostTags tags={post.tags} variant="card" maxVisible={post.tags.length} />
							<span className="text-ink group-hover:text-cool-indigo mt-6 inline-flex items-center gap-2 text-xs font-bold transition-colors">
								{t("latest")}
								<ArrowUpRight
									size={15}
									aria-hidden="true"
									className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
								/>
							</span>
						</div>
					</Link>
				))}
			</div>

			<div className="mt-10 flex justify-center">
				<Link
					href="/blog"
					className="group border-line bg-surface/60 text-ink hover:border-cool-indigo/40 hover:bg-surface hover:text-cool-indigo inline-flex items-center gap-3 rounded-full border px-6 py-3 text-sm font-bold backdrop-blur-sm transition duration-300 hover:-translate-y-0.5"
				>
					{t("viewAll")}
					<ArrowRight
						size={17}
						aria-hidden="true"
						className="transition-transform group-hover:translate-x-1"
					/>
				</Link>
			</div>
		</section>
	);
}
