"use client";

import { Code2, Database, Puzzle, ShieldCheck, Smartphone, Wrench } from "lucide-react";
import { useTranslations } from "next-intl";
import { skillGroups } from "@/lib/data";
import { useSectionInView } from "@/lib/hooks";
import SectionHeading from "../ui/SectionHeader";

const groupIcons = {
	frontend: Code2,
	mobile: Smartphone,
	backend: Database,
	extensions: Puzzle,
	security: ShieldCheck,
	workflow: Wrench,
};

function Skills() {
	const { ref } = useSectionInView("Skills", 0.2);
	const t = useTranslations("Skills");

	return (
		<section ref={ref} id="skills" className="page-shell section-space scroll-mt-24">
			<SectionHeading
				mb="mb12"
				layout="split"
				index="03"
				eyebrow={t("eyebrow")}
				description={t("description")}
			>
				{t("title")}
			</SectionHeading>

			<div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
				{skillGroups.map((group, index) => {
					const Icon = groupIcons[group.key];
					return (
						<article
							key={group.key}
							className="cool-card group border-line hover:border-cool-indigo/40 rounded-[1.5rem] border p-6 backdrop-blur-sm transition duration-300 hover:-translate-y-1 sm:p-7"
						>
							<div className="flex items-center justify-between">
								<span className="cool-icon grid h-11 w-11 place-items-center rounded-xl">
									<Icon size={21} strokeWidth={1.8} aria-hidden="true" />
								</span>
								<span className="text-muted font-mono text-[0.7rem]" aria-hidden="true">
									0{index + 1}
								</span>
							</div>
							<h3 className="group-hover:text-cool-indigo mt-6 text-lg font-bold tracking-tight transition-colors">
								{t(`groups.${group.key}`)}
							</h3>
							<ul className="border-line mt-5 space-y-3 border-t pt-5">
								{group.skills.map((skill) => (
									<li key={skill} className="text-muted flex items-center gap-2.5 text-sm">
										<span className="cool-dot h-1.5 w-1.5 rounded-full" aria-hidden="true" />
										{skill}
									</li>
								))}
							</ul>
						</article>
					);
				})}
			</div>
		</section>
	);
}

export default Skills;
