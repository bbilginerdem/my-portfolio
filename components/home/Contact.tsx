"use client";

import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { toast } from "sonner";
import { useSectionInView } from "@/lib/hooks";

export default function Contact() {
	const { ref } = useSectionInView("Contact", 0.2);
	const [copied, setCopied] = useState(false);
	const t = useTranslations("Contact");
	const email = "bbilgin.erdem@gmail.com";

	const copyToClipboard = async () => {
		try {
			await globalThis.navigator.clipboard.writeText(email);
			setCopied(true);
			toast.success(t("copied"));
			setTimeout(() => setCopied(false), 2000);
		} catch {
			toast.error(t("copyError"));
		}
	};

	return (
		<section ref={ref} id="contact" className="page-shell section-space scroll-mt-24">
			<div className="bg-ink text-canvas relative overflow-hidden rounded-[2rem] px-6 py-10 shadow-[0_30px_90px_-45px_rgb(0_0_0_/_60%)] sm:px-10 sm:py-14 lg:px-14 lg:py-16">
				<div className="cool-rule absolute inset-x-0 top-0 h-px opacity-80" aria-hidden="true" />
				<div
					className="bg-cool-violet/15 absolute -top-24 -right-24 h-72 w-72 rounded-full blur-3xl"
					aria-hidden="true"
				/>
				<ArrowUpRight
					className="text-canvas/[0.045] absolute -right-8 -bottom-16 h-64 w-64 sm:h-80 sm:w-80"
					strokeWidth={1}
					aria-hidden="true"
				/>

				<div className="relative max-w-4xl">
					<p className="panel-eyebrow">{t("eyebrow")}</p>
					<h2 className="display-title mt-6 text-[clamp(3rem,7vw,6.5rem)] leading-[0.92]">
						{t("title")}
					</h2>
					<p className="text-panel-muted mt-7 max-w-2xl text-base leading-relaxed text-pretty sm:text-lg">
						{t("description")}
					</p>
					<p className="text-panel-subtle mt-6 text-[0.7rem] font-bold tracking-[0.14em] uppercase">
						{t("opportunities")}
					</p>

					<a
						href={`mailto:${email}?subject=${encodeURIComponent(t("emailSubject"))}`}
						className="group border-canvas/25 font-reading hover:border-panel-accent hover:text-panel-accent mt-10 inline-flex max-w-full items-center gap-3 border-b pb-2 text-2xl tracking-tight transition-colors sm:text-3xl"
					>
						<span className="break-all">{t("emailLabel")}</span>
						<ArrowUpRight
							size={22}
							aria-hidden="true"
							className="shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
						/>
					</a>

					<div className="mt-8 flex w-full flex-col gap-3 min-[420px]:w-auto min-[420px]:flex-row">
						<a
							href={`mailto:${email}?subject=${encodeURIComponent(t("emailSubject"))}`}
							className="group bg-accent-button hover:bg-accent-button-hover inline-flex min-h-13 w-full items-center justify-center gap-2.5 rounded-full px-7 py-3.5 text-sm font-bold text-white transition duration-300 hover:-translate-y-0.5 active:translate-y-0 min-[420px]:w-auto"
						>
							<Mail size={17} aria-hidden="true" />
							{t("sendEmail")}
						</a>
						<button
							type="button"
							onClick={copyToClipboard}
							className="border-canvas/20 text-canvas hover:border-cool-indigo/50 hover:bg-canvas/5 inline-flex min-h-13 w-full items-center justify-center gap-2.5 rounded-full border px-7 py-3.5 text-sm font-bold transition duration-300 hover:-translate-y-0.5 active:translate-y-0 min-[420px]:w-auto"
						>
							{copied ? (
								<Check size={17} aria-hidden="true" />
							) : (
								<Copy size={17} aria-hidden="true" />
							)}
							{t("copyAddress")}
						</button>
					</div>
				</div>

				<div className="border-canvas/15 text-panel-muted relative mt-12 flex flex-wrap items-center justify-between gap-4 border-t pt-6 text-xs">
					<p>{t("info")}</p>
					<span className="font-mono text-[0.65rem] tracking-wider uppercase">
						Ankara / 39.93° N
					</span>
				</div>
			</div>
		</section>
	);
}
