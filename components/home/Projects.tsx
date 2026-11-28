"use client";

import { useTranslations } from "next-intl";
import { projectsData } from "@/lib/data";
import { useSectionInView } from "@/lib/hooks";
import SectionHeading from "../ui/SectionHeader";
import Project from "./Project";

function Projects() {
	const { ref } = useSectionInView("Projects", 0.25);
	const t = useTranslations("Projects");

	return (
		<section ref={ref} id="projects" className="page-shell section-space scroll-mt-24">
			<SectionHeading
				mb="mb12"
				layout="split"
				index="01"
				eyebrow={t("eyebrow")}
				description={t("description")}
			>
				{t("title")}
			</SectionHeading>

			<div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-12">
				{projectsData.map((project, index) => (
					<Project key={project.title} index={index} {...project} />
				))}
			</div>
		</section>
	);
}

export default Projects;
