"use client";

import { Moon, Sun } from "lucide-react";
import { useTranslations } from "next-intl";
import { useTheme } from "@/context/ThemeContext";
import MyButton from "../ui/MyButton";

export default function ThemeSwitch() {
	const { theme, toggleTheme } = useTheme();
	const t = useTranslations("Navigation");
	const label = t(theme === "light" ? "darkTheme" : "lightTheme");

	return (
		<MyButton
			className="border-line bg-surface/90 text-ink hover:border-accent/40 hover:text-accent fixed right-5 bottom-5 z-50 grid h-11 w-11 place-items-center rounded-full border shadow-xl backdrop-blur-md transition-colors"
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
