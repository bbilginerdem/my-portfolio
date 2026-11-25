"use client";

import { motion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useRef } from "react";

import type { projectsData } from "@/lib/data";

type ProjectProps = (typeof projectsData)[number];

function Project({ title, tags, imageUrl, link }: ProjectProps) {
	const t = useTranslations("Projects");
	const ref = useRef<HTMLDivElement>(null);
	const { scrollYProgress } = useScroll({
		target: ref,
		offset: ["0 1", "1 1"],
	});

	const scaleProgress = useTransform(scrollYProgress, [0, 1], [0.8, 1]);
	const opacityProgress = useTransform(scrollYProgress, [0, 1], [0.6, 1]);

	return (
		<motion.div
			ref={ref}
			style={{ scale: scaleProgress, opacity: opacityProgress }}
			className="group relative mb-3 last:mb-0 sm:mb-8"
		>
			<a
				href={link}
				target="_blank"
				rel="noopener noreferrer"
				aria-label={t("openProject", { title })}
				className="relative block max-w-2xl overflow-hidden rounded-lg border border-black/5 bg-gray-100 transition hover:bg-gray-200 sm:h-80 sm:pr-8 sm:group-even:pl-8 dark:bg-white/10 dark:text-white dark:hover:bg-white/20"
			>
				<div className="flex h-full flex-col px-5 py-4 pb-7 sm:max-w-[50%] sm:pt-10 sm:pr-2 sm:pl-10 sm:group-even:ml-72">
					<h3 className="text-lg font-semibold sm:text-xl">{title}</h3>
					<p className="mt-2 leading-relaxed text-gray-800 dark:text-white/90">
						{t(`${title}.description`)}
					</p>
					<ul className="mt-4 flex flex-wrap gap-2 sm:mt-auto">
						{tags.map((tag) => (
							<li
								className="rounded-full bg-black/80 px-3 py-1 text-[0.7rem] tracking-wider text-white uppercase dark:text-white/80"
								key={tag}
							>
								{tag}
							</li>
						))}
					</ul>
				</div>
				<Image
					src={imageUrl}
					alt={title}
					quality={95}
					className="absolute top-8 -right-40 hidden w-113 rounded-t-lg shadow-2xl transition group-even:right-[initial] group-even:-left-40 group-hover:-translate-x-3 group-hover:translate-y-3 group-hover:scale-[1.04] group-hover:-rotate-2 group-even:group-hover:translate-x-3 group-even:group-hover:translate-y-3 group-even:group-hover:rotate-2 sm:block"
				/>
			</a>
		</motion.div>
	);
}

export default Project;
