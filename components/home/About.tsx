"use client";

import { Blocks, Globe2, MapPin, Rocket, ShieldCheck } from "lucide-react";
import { useTranslations } from "next-intl";
import { useSectionInView } from "@/lib/hooks";
import SectionHeading from "../ui/SectionHeader";

const services = [
	{ key: "product", icon: Blocks },
	{ key: "websites", icon: Globe2 },
	{ key: "mvp", icon: Rocket },
	{ key: "security", icon: ShieldCheck },
] as const;

const experiences = ["first", "fullstack", "freelance"] as const;
const proofPoints = ["years", "builds", "bilingual"] as const;

function About() {
	const { ref } = useSectionInView("About", 0.2);
	const t = useTranslations("About");

	return (
		<section ref={ref} id="about" className="page-shell section-space scroll-mt-24">
			<SectionHeading
				mb="mb12"
				layout="split"
				index="02"
				eyebrow={t("eyebrow")}
				description={t("description")}
			>
				{t("title")}
			</SectionHeading>

			<dl className="border-line mb-12 grid grid-cols-3 divide-x divide-[var(--line)] border-y py-6">
				{proofPoints.map((key) => (
					<div key={key} className="flex flex-col px-3 text-center sm:px-6">
						<dt className="text-muted order-2 mt-1 text-[0.65rem] font-bold tracking-[0.12em] uppercase sm:text-xs">
							{t(`proof.${key}.label`)}
						</dt>
						<dd className="font-reading text-ink order-1 text-2xl leading-none sm:text-3xl">
							{t(`proof.${key}.value`)}
						</dd>
					</div>
				))}
			</dl>

			<div className="grid gap-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-14">
				<div>
					<p className="text-muted mb-5 text-xs font-bold tracking-[0.16em] uppercase">
						{t("servicesLabel")}
					</p>
					<div>
						{services.map(({ key, icon: Icon }) => (
							<article
								key={key}
								className="group border-line hover:border-cool-indigo/30 flex gap-5 border-t py-6 transition-colors sm:py-7"
							>
								<span className="cool-icon grid h-12 w-12 shrink-0 place-items-center rounded-2xl transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-3">
									<Icon size={22} strokeWidth={1.8} aria-hidden="true" />
								</span>
								<div>
									<h3 className="text-lg font-bold tracking-tight sm:text-xl">
										{t(`services.${key}.title`)}
									</h3>
									<p className="text-muted mt-2 max-w-md text-sm leading-relaxed sm:text-base">
										{t(`services.${key}.description`)}
									</p>
									<p className="text-accent mt-3 text-xs leading-relaxed font-semibold">
										{t(`services.${key}.deliverables`)}
									</p>
								</div>
							</article>
						))}
					</div>
				</div>

				<aside className="bg-ink text-canvas relative overflow-hidden rounded-[2rem] p-6 shadow-[0_24px_70px_-40px_rgb(0_0_0_/_55%)] sm:p-8 lg:p-10">
					<div className="relative">
						<div className="flex items-center justify-between gap-4">
							<p className="text-panel-subtle text-xs font-bold tracking-[0.16em] uppercase">
								{t("experienceLabel")}
							</p>
							<span className="text-panel-subtle font-mono text-[0.7rem]">
								2020 — {t("present")}
							</span>
						</div>

						<ol className="mt-7">
							{experiences.map((key) => (
								<li
									key={key}
									className="border-canvas/15 grid gap-3 border-t py-6 sm:grid-cols-[7.5rem_1fr] sm:gap-5"
								>
									<time className="text-panel-accent text-xs font-bold tracking-wide">
										{t(`experiences.${key}.date`)}
									</time>
									<div>
										<h3 className="text-lg font-bold tracking-tight">
											{t(`experiences.${key}.title`)}
										</h3>
										<p className="text-panel-muted mt-1 flex items-center gap-1.5 text-xs">
											<MapPin size={12} aria-hidden="true" />
											{t(`experiences.${key}.location`)}
										</p>
										<p className="text-panel-muted mt-3 text-sm leading-relaxed">
											{t(`experiences.${key}.description`)}
										</p>
									</div>
								</li>
							))}
						</ol>
					</div>
				</aside>
			</div>
		</section>
	);
}

export default About;
