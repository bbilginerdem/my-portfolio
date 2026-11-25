"use client";

import { motion } from "motion/react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

export default function NotFound() {
	const t = useTranslations("NotFound");

	return (
		<main className="flex h-[60vh] flex-col items-center justify-center px-4">
			<motion.div
				initial={{ opacity: 0, y: 20 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.5 }}
				className="text-center"
			>
				<h1 className="text-9xl font-bold text-gray-200 dark:text-gray-800">404</h1>
				<div className="-mt-8">
					<h2 className="text-3xl font-bold">{t("title")}</h2>
					<p className="mt-4 text-gray-600 dark:text-gray-400">{t("description")}</p>
					<Link
						href="/"
						className="group mt-10 inline-flex items-center gap-2 rounded-full bg-gray-900 px-7 py-3 text-white transition outline-none hover:scale-110 hover:bg-gray-950 active:scale-105 dark:bg-white/10"
					>
						{t("backHome")}
					</Link>
				</div>
			</motion.div>
		</main>
	);
}
