"use client";

import { clsx } from "clsx";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { useActiveSectionContext } from "@/context/ActiveSectionContextProvider";
import { Link } from "@/i18n/navigation";
import { links } from "@/lib/data";
import { SITE_OWNER } from "@/lib/site";

type HeaderProps = {
	hasNewBlogContent?: boolean;
	recentPostCount?: number;
};

const navLinks = links.filter((link) => link.name !== "Home" && link.name !== "Contact");

export default function Header({
	hasNewBlogContent = false,
	recentPostCount = 0,
}: Readonly<HeaderProps>) {
	const { activeSection, setActiveSection, setTimeOfLastClick } = useActiveSectionContext();
	const t = useTranslations("Navigation");
	const intro = useTranslations("Intro");
	const [isOpen, setIsOpen] = useState(false);
	const reduceMotion = useReducedMotion();
	const newContentLabel = t("newPosts", { count: recentPostCount });

	useEffect(() => {
		const handleKeyDown = (event: KeyboardEvent) => {
			if (event.key === "Escape") {
				setIsOpen(false);
			}
		};

		globalThis.addEventListener("keydown", handleKeyDown);
		return () => globalThis.removeEventListener("keydown", handleKeyDown);
	}, []);

	const handleNavigation = (name: (typeof links)[number]["name"]) => {
		setActiveSection(name);
		setTimeOfLastClick(Date.now());
		setIsOpen(false);
	};

	const renderNewPostBadge = () =>
		hasNewBlogContent ? (
			<output
				className="ml-1.5 flex h-2 w-2 items-center justify-center"
				aria-label={newContentLabel}
			>
				<span className="bg-accent absolute inline-flex h-2 w-2 animate-ping rounded-full opacity-60" />
				<span className="bg-accent relative inline-flex h-2 w-2 rounded-full" />
			</output>
		) : null;

	return (
		<header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-5">
			<div className="page-shell border-line bg-canvas/85 relative flex h-16 items-center justify-between rounded-2xl border px-4 shadow-[0_10px_40px_-24px_rgb(0_0_0_/_35%)] backdrop-blur-xl sm:h-[4.5rem] sm:rounded-full sm:px-5">
				<Link
					href="/#home"
					onClick={() => handleNavigation("Home")}
					className="group flex items-center gap-3"
					aria-label={SITE_OWNER}
				>
					<span className="bg-ink font-reading text-canvas grid h-10 w-10 place-items-center rounded-xl text-lg font-bold transition-transform duration-300 group-hover:-rotate-3">
						BE
					</span>
					<span className="hidden leading-tight sm:block">
						<span className="block text-sm font-bold tracking-tight">Bilgin Erdem</span>
						<span className="text-muted mt-0.5 block text-[0.65rem] font-medium">
							{intro("role")}
						</span>
					</span>
				</Link>

				<nav className="hidden lg:block" aria-label={t("mainNavigation")}>
					<ul className="flex items-center gap-1">
						{navLinks.map((link) => (
							<li key={link.name}>
								<Link
									href={link.hash}
									onClick={() => handleNavigation(link.name)}
									aria-current={activeSection === link.name ? "location" : undefined}
									className={clsx(
										"flex items-center rounded-full px-3.5 py-2 text-xs font-semibold transition-colors xl:px-4",
										activeSection === link.name
											? "bg-ink text-canvas"
											: "text-muted hover:bg-surface hover:text-ink",
										link.name === "Blog" && activeSection !== "Blog" && "hover:text-accent",
									)}
								>
									{t(link.name as "Projects" | "About" | "Skills" | "Blog")}
									{link.name === "Blog" && renderNewPostBadge()}
								</Link>
							</li>
						))}
					</ul>
				</nav>

				<Link
					href="/#contact"
					onClick={() => handleNavigation("Contact")}
					className="group bg-accent-button hover:bg-accent-button-hover hidden items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold text-white transition-colors lg:inline-flex"
				>
					{t("hireMe")}
					<ArrowUpRight
						size={15}
						aria-hidden="true"
						className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
					/>
				</Link>

				<button
					type="button"
					className="border-line bg-surface text-ink hover:border-accent/40 hover:text-accent grid h-10 w-10 place-items-center rounded-full border transition-colors lg:hidden"
					onClick={() => setIsOpen((open) => !open)}
					aria-label={t("toggleMenu")}
					aria-expanded={isOpen}
					aria-controls="mobile-navigation"
				>
					{isOpen ? <X size={20} /> : <Menu size={20} />}
				</button>
			</div>

			<AnimatePresence>
				{isOpen && (
					<motion.nav
						id="mobile-navigation"
						aria-label={t("mainNavigation")}
						initial={reduceMotion ? false : { opacity: 0, y: -12 }}
						animate={{ opacity: 1, y: 0 }}
						exit={{ opacity: 0, y: -8 }}
						transition={{ duration: 0.2 }}
						className="page-shell border-line bg-surface/95 absolute top-[4.75rem] rounded-2xl border p-3 shadow-2xl backdrop-blur-xl lg:hidden"
					>
						<ul className="flex flex-col">
							{navLinks.map((link, index) => (
								<li key={link.name}>
									<Link
										href={link.hash}
										onClick={() => handleNavigation(link.name)}
										aria-current={activeSection === link.name ? "location" : undefined}
										className={clsx(
											"flex items-center justify-between rounded-xl px-4 py-3.5 text-sm font-semibold transition-colors",
											activeSection === link.name
												? "bg-ink text-canvas"
												: "text-muted hover:bg-canvas hover:text-ink",
										)}
									>
										<span className="flex items-center">
											<span className="mr-3 font-mono text-[0.65rem] opacity-45">0{index + 1}</span>
											{t(link.name as "Projects" | "About" | "Skills" | "Blog")}
											{link.name === "Blog" && renderNewPostBadge()}
										</span>
										<ArrowUpRight size={16} aria-hidden="true" />
									</Link>
								</li>
							))}
						</ul>
						<Link
							href="/#contact"
							onClick={() => handleNavigation("Contact")}
							className="bg-accent-button mt-2 flex items-center justify-center gap-2 rounded-xl px-4 py-3.5 text-sm font-bold text-white"
						>
							{t("hireMe")}
							<ArrowUpRight size={16} aria-hidden="true" />
						</Link>
					</motion.nav>
				)}
			</AnimatePresence>
		</header>
	);
}
