import { ArrowUp, ArrowUpRight } from "lucide-react";
import { useTranslations } from "next-intl";
import type { ReactNode } from "react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/Icons";
import { Link } from "@/i18n/navigation";
import { SITE_OWNER } from "@/lib/site";

const formatSemibold = (chunks: ReactNode) => <span className="font-semibold">{chunks}</span>;

function Footer() {
	const t = useTranslations("Footer");
	const intro = useTranslations("Intro");

	return (
		<footer className="page-shell border-line relative z-10 border-t py-10 sm:py-12">
			<div className="flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
				<div>
					<Link
						href="/#home"
						className="inline-flex items-center gap-3 transition-opacity hover:opacity-70"
					>
						<span className="bg-ink font-reading text-canvas grid h-9 w-9 place-items-center rounded-lg text-sm font-bold">
							BE
						</span>
						<span className="text-sm font-bold tracking-tight">{SITE_OWNER}</span>
					</Link>
					<small className="text-muted mt-4 block text-xs">{t("rights")}</small>
				</div>

				<div className="flex flex-wrap items-center gap-3">
					<a
						href="https://github.com/bbilginerdem"
						target="_blank"
						rel="noreferrer"
						aria-label={intro("githubLabel")}
						title={intro("githubLabel")}
						className="border-line text-muted hover:border-accent/40 hover:text-accent grid h-10 w-10 place-items-center rounded-full border transition-colors"
					>
						<GitHubIcon size={17} />
					</a>
					<a
						href="https://www.linkedin.com/in/bbilginerdem/"
						target="_blank"
						rel="noreferrer"
						aria-label={intro("linkedinLabel")}
						title={intro("linkedinLabel")}
						className="border-line text-muted hover:border-accent/40 hover:text-accent grid h-10 w-10 place-items-center rounded-full border transition-colors"
					>
						<LinkedInIcon size={17} />
					</a>
					<a
						href="#home"
						className="group border-line text-ink hover:border-accent/40 hover:text-accent ml-1 inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-xs font-bold transition-colors"
					>
						{t("backToTop")}
						<ArrowUp
							size={14}
							aria-hidden="true"
							className="transition-transform group-hover:-translate-y-0.5"
						/>
					</a>
				</div>
			</div>

			<div className="border-line text-muted mt-8 flex flex-col gap-3 border-t pt-6 text-xs sm:flex-row sm:items-center sm:justify-between">
				<p>
					{t.rich("aboutStr", {
						b: formatSemibold,
					})}
				</p>
				<Link
					href="/#contact"
					className="group text-ink hover:text-accent inline-flex items-center gap-1.5 font-semibold transition-colors"
				>
					{intro("contactBtn")}
					<ArrowUpRight
						size={14}
						aria-hidden="true"
						className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
					/>
				</Link>
			</div>
		</footer>
	);
}

export default Footer;
