"use client";

import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";

import type { projectsData } from "@/lib/data";

type ProjectProps = (typeof projectsData)[number] & {
	index: number;
};

function Project({ title, tags, imageUrl, link, linkType, index }: ProjectProps) {
	const t = useTranslations("Projects");
	const isWide = index === 0 || index === 3;
	const linkLabel = t(linkType === "source" ? "sourceCode" : "liveProject");

	return (
		<article className={isWide ? "lg:col-span-7" : "lg:col-span-5"}>
			<a
				href={link}
				target="_blank"
				rel="noopener noreferrer"
				className="group border-line bg-surface hover:border-cool-indigo/40 flex h-full flex-col overflow-hidden rounded-[1.75rem] border transition duration-500 hover:-translate-y-1 hover:shadow-[0_24px_60px_-30px_color-mix(in_srgb,var(--cool-indigo)_28%,transparent)]"
			>
				<div className="cool-rule h-px w-full opacity-70" aria-hidden="true" />
				<div className="bg-surface relative aspect-[16/10] overflow-hidden">
					<Image
						src={imageUrl}
						alt={t("projectImageAlt", { title })}
						quality={75}
						sizes={
							isWide
								? "(min-width: 1024px) 58vw, (min-width: 640px) 90vw, calc(100vw - 2.5rem)"
								: "(min-width: 1024px) 42vw, (min-width: 640px) 90vw, calc(100vw - 2.5rem)"
						}
						className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.035]"
					/>
					<span className="absolute top-4 left-4 rounded-full border border-white/25 bg-black/55 px-3 py-1.5 text-[0.65rem] font-bold tracking-[0.12em] text-white uppercase backdrop-blur-md sm:top-5 sm:left-5">
						{t(`${title}.category`)}
					</span>
					<span className="bg-canvas text-ink group-hover:bg-accent-button absolute top-4 right-4 grid h-10 w-10 place-items-center rounded-full transition duration-300 group-hover:rotate-6 group-hover:text-white sm:top-5 sm:right-5">
						<ArrowUpRight size={19} aria-hidden="true" />
					</span>
				</div>

				<div className="flex flex-1 flex-col p-6 sm:p-8">
					<div className="flex items-start justify-between gap-4">
						<h3 className="display-title text-3xl leading-none sm:text-4xl">{title}</h3>
						<span className="text-muted pt-1 font-mono text-[0.7rem]" aria-hidden="true">
							0{index + 1}
						</span>
					</div>
					<p className="text-muted mt-4 text-sm leading-relaxed sm:text-base">
						{t(`${title}.description`)}
					</p>
					<div className="border-accent/30 bg-accent-soft/40 mt-5 border-l-2 px-4 py-3">
						<p className="text-accent text-[0.65rem] font-bold tracking-[0.14em] uppercase">
							{t("outcomeLabel")}
						</p>
						<p className="text-ink mt-1 text-sm leading-relaxed font-semibold">
							{t(`${title}.outcome`)}
						</p>
					</div>

					<div className="border-line mt-6 flex flex-wrap items-end justify-between gap-4 border-t pt-5">
						<ul className="text-muted flex flex-wrap gap-x-3 gap-y-2 text-[0.65rem] font-bold tracking-[0.08em] uppercase">
							{tags.map((tag) => (
								<li key={tag}>{tag}</li>
							))}
						</ul>
						<span className="text-ink group-hover:text-cool-indigo inline-flex shrink-0 items-center gap-1.5 text-xs font-bold transition-colors">
							{linkLabel}
							<ArrowUpRight size={14} aria-hidden="true" />
						</span>
					</div>
				</div>
			</a>
		</article>
	);
}

export default Project;
