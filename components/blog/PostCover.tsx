import clsx from "clsx";
import Image from "next/image";
import type { BlogMetadata } from "@/lib/types";

type PostCoverProps = {
	post: Pick<BlogMetadata, "title" | "category" | "author" | "image" | "imageAlt">;
	sizes: string;
	priority?: boolean;
	className?: string;
};

export default function PostCover({
	post,
	sizes,
	priority = false,
	className,
}: Readonly<PostCoverProps>) {
	return (
		<div
			className={clsx(
				"relative aspect-[16/9] overflow-hidden bg-[#191814] text-[#f4f0e7]",
				className,
			)}
		>
			{post.image ? (
				<Image
					src={post.image}
					alt={post.imageAlt || post.title}
					fill
					sizes={sizes}
					quality={75}
					priority={priority}
					className="object-cover"
				/>
			) : (
				<>
					<div
						className="absolute inset-4 rounded-2xl border border-white/15 sm:inset-5"
						aria-hidden="true"
					/>
					<div className="relative flex h-full flex-col justify-between p-6 sm:p-8">
						<div className="flex items-center justify-between gap-4 text-[0.6rem] font-bold tracking-[0.18em] text-[#f4f0e7]/70 uppercase">
							<span className="truncate">{post.category}</span>
							<span className="font-reading shrink-0 text-sm tracking-normal text-[#f4f0e7]">
								BE
							</span>
						</div>
						<p className="font-reading line-clamp-3 max-w-[18ch] text-2xl leading-[1.05] font-bold text-[#f4f0e7] sm:text-3xl">
							{post.title}
						</p>
						<div className="flex items-center justify-between">
							<span className="h-1.5 w-12 bg-[#ff7047]" aria-hidden="true" />
							<span className="font-mono text-[0.6rem] tracking-[0.16em] text-[#f4f0e7]/60">
								{post.author}
							</span>
						</div>
					</div>
				</>
			)}
		</div>
	);
}
