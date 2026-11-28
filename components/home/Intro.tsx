"use client";

import { ArrowDown, ArrowRight, ArrowUpRight, Asterisk, MapPin } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useActiveSectionContext } from "@/context/ActiveSectionContextProvider";
import { Link } from "@/i18n/navigation";
import { useSectionInView } from "@/lib/hooks";
import profilePic from "@/public/images/pp.jpg";
import { GitHubIcon, LinkedInIcon } from "../ui/Icons";

function Intro() {
	const { ref } = useSectionInView("Home", 0.3);
	const { setActiveSection, setTimeOfLastClick } = useActiveSectionContext();
	const t = useTranslations("Intro");
	const reduceMotion = useReducedMotion();

	const handleContactClick = () => {
		setActiveSection("Contact");
		setTimeOfLastClick(Date.now());
	};

	return (
		<section
			ref={ref}
			id="home"
			className="page-shell relative flex min-h-[calc(100svh-7rem)] flex-col justify-center pt-10 pb-16 sm:pt-14 lg:pt-16"
		>
			<div className="flex flex-wrap items-center justify-between gap-4">
				<div className="border-line bg-surface/80 text-ink inline-flex items-center gap-2.5 rounded-full border px-3.5 py-2 text-xs font-semibold shadow-sm backdrop-blur-sm">
					<span className="relative flex h-2 w-2" aria-hidden="true">
						<span className="bg-success absolute inline-flex h-full w-full rounded-full opacity-30" />
						<span className="bg-success relative inline-flex h-2 w-2 rounded-full" />
					</span>
					{t("availability")}
				</div>
				<p className="text-muted hidden items-center gap-2 text-xs font-medium tracking-wide sm:flex">
					<MapPin size={14} aria-hidden="true" />
					{t("location")}
				</p>
			</div>

			<div className="mt-12 grid items-center gap-14 lg:mt-14 lg:grid-cols-[minmax(0,1.2fr)_minmax(20rem,0.65fr)] lg:gap-16">
				<motion.div
					initial={reduceMotion ? false : { opacity: 0, y: 24 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
				>
					<p className="eyebrow">{t("role")}</p>
					<h1 className="display-title mt-6 max-w-4xl text-[clamp(3.25rem,6.2vw,5.8rem)] leading-[0.92]">
						<span className="block">{t("headlineLead")}</span>
						<span className="gradient-text mt-2 block italic">{t("headlineAccent")}</span>
					</h1>
					<p className="text-muted mt-7 max-w-2xl text-base leading-relaxed text-pretty sm:text-lg">
						{t("description")}
					</p>

					<div className="mt-9 flex flex-col gap-3 min-[420px]:flex-row sm:mt-10">
						<Link
							href="/#contact"
							onClick={handleContactClick}
							className="group bg-accent-button hover:bg-accent-button-hover inline-flex min-h-13 items-center justify-center gap-3 rounded-full px-7 py-3.5 text-sm font-bold text-white transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_30px_-12px_var(--accent)] active:translate-y-0"
						>
							{t("contactBtn")}
							<ArrowUpRight
								size={18}
								aria-hidden="true"
								className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
							/>
						</Link>
						<a
							href="#projects"
							className="group border-line bg-surface/60 text-ink hover:border-cool-indigo/40 hover:bg-surface hover:text-cool-indigo inline-flex min-h-13 items-center justify-center gap-3 rounded-full border px-7 py-3.5 text-sm font-bold backdrop-blur-sm transition duration-300 hover:-translate-y-0.5 active:translate-y-0"
						>
							{t("workBtn")}
							<ArrowDown
								size={18}
								aria-hidden="true"
								className="transition-transform group-hover:translate-y-0.5"
							/>
						</a>
					</div>

					<div className="mt-8 flex items-center gap-5">
						<span className="bg-line h-px w-8" aria-hidden="true" />
						<a
							href="https://www.linkedin.com/in/bbilginerdem/"
							target="_blank"
							rel="noreferrer"
							aria-label={t("linkedinLabel")}
							title={t("linkedinLabel")}
							className="text-muted hover:text-accent transition-colors"
						>
							<LinkedInIcon size={20} />
						</a>
						<a
							href="https://github.com/bbilginerdem"
							target="_blank"
							rel="noreferrer"
							aria-label={t("githubLabel")}
							title={t("githubLabel")}
							className="text-muted hover:text-accent transition-colors"
						>
							<GitHubIcon size={20} />
						</a>
					</div>
				</motion.div>

				<motion.div
					initial={reduceMotion ? false : { opacity: 0, scale: 0.96, y: 24 }}
					animate={{ opacity: 1, scale: 1, y: 0 }}
					transition={{ duration: 0.75, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
					className="relative mx-auto w-full max-w-[25rem] lg:mx-0 lg:ml-auto"
				>
					<div className="portrait-aura absolute -inset-6 rounded-[2.75rem]" aria-hidden="true" />
					<div
						className="border-accent/35 absolute -inset-3 rotate-2 rounded-[2.25rem] border"
						aria-hidden="true"
					/>
					<div className="bg-accent-soft relative overflow-hidden rounded-[2rem] shadow-[0_30px_80px_-35px_rgb(0_0_0_/_45%)]">
						<Image
							src={profilePic}
							alt={t("portraitAlt")}
							quality={95}
							priority
							width={640}
							height={800}
							sizes="(min-width: 1024px) 25rem, (min-width: 640px) 22rem, calc(100vw - 4rem)"
							className="aspect-[4/5] w-full object-cover object-center"
						/>
						<div className="absolute inset-x-0 bottom-0 h-32 bg-linear-to-t from-black/35 to-transparent" />
					</div>

					<div className="border-line bg-surface/95 absolute -bottom-6 -left-3 flex items-center gap-3 rounded-2xl border p-4 shadow-xl backdrop-blur-md sm:-left-6 sm:p-5">
						<span className="cool-icon grid h-11 w-11 place-items-center rounded-xl">
							<Asterisk size={22} aria-hidden="true" />
						</span>
						<span>
							<strong className="font-reading block text-2xl leading-none tracking-tight">
								{t("experience")}
							</strong>
							<span className="text-muted mt-1 block text-xs font-medium">
								{t("experienceLabel")}
							</span>
						</span>
					</div>
				</motion.div>
			</div>

			<div className="border-line mt-16 flex flex-wrap items-center justify-between gap-5 border-t pt-6 sm:mt-20">
				<p className="text-muted text-[0.7rem] font-bold tracking-[0.16em] uppercase">
					React <span className="text-cool-indigo mx-2">/</span> Next.js{" "}
					<span className="text-cool-indigo mx-2">/</span> TypeScript{" "}
					<span className="text-cool-indigo mx-2">/</span> React Native
				</p>
				<a
					href="#projects"
					className="group text-muted hover:text-ink hidden items-center gap-2 text-xs font-semibold transition-colors sm:flex"
				>
					{t("scroll")}
					<ArrowRight
						size={15}
						aria-hidden="true"
						className="transition-transform group-hover:translate-x-1"
					/>
				</a>
			</div>
		</section>
	);
}

export default Intro;
