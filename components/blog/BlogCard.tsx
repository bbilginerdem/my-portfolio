"use client";

import { useLocale, useTranslations } from "next-intl";
import PostCover from "@/components/blog/PostCover";
import PostTags from "@/components/blog/PostTags";
import { Link } from "@/i18n/navigation";
import type { BlogMetadata } from "@/lib/types";
import { formatPostDate } from "@/lib/utils";

type BlogCardProps = {
	post: BlogMetadata;
};

export default function BlogCard({ post }: Readonly<BlogCardProps>) {
	const locale = useLocale();
	const t = useTranslations("Blog");

	return (
		<Link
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
				<p className="text-muted mt-3 line-clamp-3 text-sm leading-relaxed">{post.excerpt}</p>
				<PostTags tags={post.tags} variant="card" maxVisible={post.tags.length} />
			</div>
		</Link>
	);
}
