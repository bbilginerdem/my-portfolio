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
			className="group relative h-full"
		>
			<a
				href={link}
				target="_blank"
				rel="noopener noreferrer"
				aria-label={t("openProject", { title })}
				className="flex h-full flex-col overflow-hidden rounded-lg border border-black/5 bg-gray-100 transition duration-300 hover:-translate-y-1 hover:shadow-lg dark:bg-white/10 dark:text-white dark:hover:bg-white/20"
			>
				<Image
					src={imageUrl}
					alt={title}
					quality={75}
					sizes="(min-width: 640px) 50vw, 100vw"
					className="aspect-[16/9] w-full object-cover object-top transition duration-500 group-hover:scale-[1.03]"
				/>
				<div className="flex flex-1 flex-col p-4 sm:p-5">
					<h3 className="text-lg font-semibold sm:text-xl">{title}</h3>
					<p className="mt-2 text-sm leading-relaxed text-gray-950 dark:text-white/90">
						{t(`${title}.description`)}
					</p>
					<ul className="mt-auto flex flex-wrap gap-2 pt-4">
						{tags.map((tag) => (
							<li
								className="rounded-full bg-black px-3 py-0.5 text-[0.7rem] tracking-wider text-white uppercase dark:text-white"
								key={tag}
							>
								{tag}
							</li>
						))}
					</ul>
				</div>
			</a>
		</motion.div>
	);
}

export default Project;
