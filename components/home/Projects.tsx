"use client";

import { useTranslations } from "next-intl";
import { projectsData } from "@/lib/data";
import { useSectionInView } from "@/lib/hooks";
import SectionHeading from "../ui/SectionHeader";
import Project from "./Project";

function Projects() {
	const { ref } = useSectionInView("Projects", 0.5);
	const t = useTranslations("Projects");

	return (
		<section ref={ref} id="projects" className="mb-20 scroll-mt-28">
			<SectionHeading mb="mb6">{t("title")}</SectionHeading>
			<div className="mx-auto grid w-full max-w-5xl gap-4 sm:grid-cols-2">
				{projectsData.map((project) => (
					<Project key={project.title} {...project} />
				))}
			</div>
		</section>
	);
}

export default Projects;
