"use client";

import type React from "react";
import {
	createContext,
	useCallback,
	useContext,
	useEffect,
	useMemo,
	useSyncExternalStore,
} from "react";

type Theme = "light" | "dark";

type ThemeContextProviderProps = {
	children: React.ReactNode;
};

type ThemeContextType = {
	theme: Theme;
	toggleTheme: () => void;
};

const THEME_EVENT = "portfolio-theme-change";
const ThemeContext = createContext<ThemeContextType | null>(null);

function getThemeSnapshot(): Theme {
	return document.documentElement.classList.contains("dark") ? "dark" : "light";
}

function getServerThemeSnapshot(): Theme {
	return "dark";
}

function subscribeToTheme(onStoreChange: () => void) {
	globalThis.addEventListener(THEME_EVENT, onStoreChange);
	return () => globalThis.removeEventListener(THEME_EVENT, onStoreChange);
}

function applyTheme(theme: Theme) {
	document.documentElement.classList.toggle("dark", theme === "dark");
	globalThis.dispatchEvent(new Event(THEME_EVENT));
}

function getStoredTheme() {
	try {
		return globalThis.localStorage.getItem("theme");
	} catch {
		return null;
	}
}

function storeTheme(theme: Theme) {
	try {
		globalThis.localStorage.setItem("theme", theme);
	} catch {
		return;
	}
}

export default function ThemeContextProvider({ children }: Readonly<ThemeContextProviderProps>) {
	const theme = useSyncExternalStore(subscribeToTheme, getThemeSnapshot, getServerThemeSnapshot);

	useEffect(() => {
		const mediaQuery = globalThis.matchMedia("(prefers-color-scheme: dark)");

		const handleChange = (event: MediaQueryListEvent) => {
			if (!getStoredTheme()) {
				applyTheme(event.matches ? "dark" : "light");
			}
		};

		mediaQuery.addEventListener("change", handleChange);
		return () => mediaQuery.removeEventListener("change", handleChange);
	}, []);

	const toggleTheme = useCallback(() => {
		const nextTheme = getThemeSnapshot() === "light" ? "dark" : "light";
		storeTheme(nextTheme);
		applyTheme(nextTheme);
	}, []);

	const value = useMemo(
		() => ({
			theme,
			toggleTheme,
		}),
		[theme, toggleTheme],
	);

	return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
	const context = useContext(ThemeContext);

	if (context === null) {
		throw new Error("useTheme must be used within a ThemeContextProvider");
	}

	return context;
}
