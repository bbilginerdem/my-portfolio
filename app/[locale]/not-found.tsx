"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

export default function NotFound() {
	const t = useTranslations("NotFound");

	return (
		<main className="page-shell flex min-h-[60vh] flex-col items-center justify-center py-20">
			<div className="not-found-enter text-center">
				<h1 className="display-title text-ink/10 text-9xl font-bold">404</h1>
				<div className="-mt-8">
					<h2 className="display-title text-4xl sm:text-5xl">{t("title")}</h2>
					<p className="text-muted mt-4">{t("description")}</p>
					<Link
						href="/"
						className="group bg-accent-button hover:bg-accent-button-hover mt-10 inline-flex items-center gap-2 rounded-full px-7 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5"
					>
						{t("backHome")}
					</Link>
				</div>
			</div>
		</main>
	);
}
