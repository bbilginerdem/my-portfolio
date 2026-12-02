"use client";

import { Moon, Sun } from "lucide-react";
import { useTranslations } from "next-intl";
import { useTheme } from "@/context/ThemeContext";
import { cn } from "@/lib/utils";
import MyButton from "../ui/MyButton";

export default function ThemeSwitch({ className }: Readonly<{ className?: string }>) {
	const { theme, toggleTheme } = useTheme();
	const t = useTranslations("Navigation");
	const label = t(theme === "light" ? "darkTheme" : "lightTheme");

	return (
		<MyButton
			className={cn(
				"border-line bg-surface/90 text-ink hover:border-accent/40 hover:text-accent grid h-11 w-11 place-items-center rounded-full border transition-colors",
				className,
			)}
			onClick={toggleTheme}
			type="button"
			aria-label={label}
			title={label}
		>
			<Moon size={18} aria-hidden="true" className="dark:hidden" />
			<Sun size={18} aria-hidden="true" className="hidden dark:block" />
		</MyButton>
	);
}
