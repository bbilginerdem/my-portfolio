"use client";

import { Languages } from "lucide-react";
import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import MyButton from "../ui/MyButton";

export default function LanguageSwitch({ className }: Readonly<{ className?: string }>) {
	const locale = useLocale();
	const router = useRouter();
	const pathname = usePathname();
	const label = locale === "en" ? "Translate to Turkish" : "İngilizceye çevir";

	const switchLocale = () => {
		router.replace(pathname, { locale: locale === "en" ? "tr" : "en" });
	};

	return (
		<MyButton
			className={cn(
				"group border-line bg-surface/90 text-ink hover:border-accent/40 hover:text-accent relative grid h-11 w-11 place-items-center rounded-full border transition-colors",
				className,
			)}
			onClick={switchLocale}
			type="button"
			aria-label={label}
			title={label}
		>
			<Languages
				size={17}
				aria-hidden="true"
				className="absolute transition-opacity group-hover:opacity-0"
			/>
			<span className="absolute text-[0.65rem] font-bold tracking-wider uppercase opacity-0 transition-opacity group-hover:opacity-100">
				{locale}
			</span>
		</MyButton>
	);
}
