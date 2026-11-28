"use client";

import { Languages } from "lucide-react";
import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import MyButton from "../ui/MyButton";

export default function LanguageSwitch() {
	const locale = useLocale();
	const router = useRouter();
	const pathname = usePathname();

	const switchLocale = () => {
		const nextLocale = locale === "en" ? "tr" : "en";
		router.replace(pathname, { locale: nextLocale });
	};

	return (
		<MyButton
			className="group border-line bg-surface/90 text-ink hover:border-accent/40 hover:text-accent fixed right-5 bottom-20 z-50 grid h-11 w-11 place-items-center rounded-full border shadow-xl backdrop-blur-md transition-colors"
			onClick={switchLocale}
			type="button"
			aria-label={locale === "en" ? "Translate to Turkish" : "İngilizceye çevir"}
			title={locale === "en" ? "Translate to Turkish" : "İngilizceye çevir"}
		>
			<Languages size={17} className="absolute transition-opacity group-hover:opacity-0" />
			<span className="absolute text-[0.65rem] font-bold tracking-wider uppercase opacity-0 transition-opacity group-hover:opacity-100">
				{locale}
			</span>
		</MyButton>
	);
}
