import Header from "@/components/layout/Header";
import NextProgressBar from "@/components/ui/NextProgressBar";

import "@/app/globals.css";

import { Analytics } from "@vercel/analytics/next";
import { DM_Sans, Newsreader } from "next/font/google";
import { notFound } from "next/navigation";
import type { Metadata } from "next/types";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations } from "next-intl/server";
import { Toaster } from "sonner";
import Footer from "@/components/layout/Footer";
import LanguageSwitch from "@/components/layout/LanguageSwitch";
import ThemeSwitch from "@/components/layout/ThemeSwitch";
import ActiveSectionContextProvider from "@/context/ActiveSectionContextProvider";
import ThemeContextProvider from "@/context/ThemeContext";
import { routing } from "@/i18n/routing";
import { getRecentPostsInfo } from "@/lib/content";
import { SITE_URL } from "@/lib/site";

const dmSans = DM_Sans({
	subsets: ["latin", "latin-ext"],
	variable: "--font-dm-sans",
});

const newsreader = Newsreader({
	subsets: ["latin", "latin-ext"],
	variable: "--font-newsreader",
});

export async function generateMetadata({
	params,
}: Readonly<{ params: Promise<{ locale: string }> }>): Promise<Metadata> {
	const { locale } = await params;
	const t = await getTranslations({ locale, namespace: "Metadata" });

	return {
		metadataBase: new URL(SITE_URL),
		title: t("title"),
		description: t("description"),
	};
}

export function generateStaticParams() {
	return routing.locales.map((locale) => ({ locale }));
}

export default async function RootLayout({
	children,
	params,
}: Readonly<{
	children: React.ReactNode;
	params: Promise<{ locale: string }>;
}>) {
	const { locale } = await params;

	if (!hasLocale(routing.locales, locale)) {
		notFound();
	}

	const { hasRecent, count } = await getRecentPostsInfo();
	const messages = await getMessages();

	return (
		<html
			lang={locale}
			className={`${dmSans.variable} ${newsreader.variable} scroll-smooth!`}
			data-scroll-behavior="smooth"
		>
			<body className="relative bg-gray-50 pt-28 font-sans text-gray-950 sm:pt-36 dark:bg-gray-900 dark:text-gray-50/90">
				<div className="absolute -top-24 right-44 -z-10 h-125 w-125 rounded-full bg-[#fbe2e3] blur-[10rem] sm:w-275 dark:bg-[#946263]" />
				<div className="absolute -top-4 -left-140 -z-10 h-200 w-125 rounded-full bg-[#dbd7fb] blur-[10rem] sm:w-275 md:-left-132 lg:-left-112 xl:-left-60 2xl:-left-20 dark:bg-[#676394]" />
				<NextIntlClientProvider messages={messages}>
					<ThemeContextProvider>
						<ActiveSectionContextProvider>
							<NextProgressBar />
							<Header hasNewBlogContent={hasRecent} recentPostCount={count} />
							{children}
							<Footer />
							<Toaster position="top-right" richColors closeButton />
							<Analytics />
						</ActiveSectionContextProvider>
						<ThemeSwitch />
						<LanguageSwitch />
					</ThemeContextProvider>
				</NextIntlClientProvider>
			</body>
		</html>
	);
}
