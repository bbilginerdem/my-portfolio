import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
	return twMerge(clsx(inputs));
}

// Pinned to UTC so a post shows the same day on the build server and in the browser.
export function formatPostDate(
	publishDate: string,
	locale: string,
	options: Intl.DateTimeFormatOptions,
) {
	return new Date(publishDate).toLocaleDateString(locale === "tr" ? "tr-TR" : "en-US", {
		...options,
		timeZone: "UTC",
	});
}

export function isNewContent(dateString: string | Date): boolean {
	try {
		const date = new Date(dateString);

		if (Number.isNaN(date.getTime())) {
			return false;
		}

		const now = new Date();
		const sevenDaysInMs = 7 * 24 * 60 * 60 * 1000;
		const timeDiff = now.getTime() - date.getTime();

		return timeDiff >= 0 && timeDiff <= sevenDaysInMs;
	} catch {
		return false;
	}
}
