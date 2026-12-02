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
import PageBackdrop from "@/components/layout/PageBackdrop";
import ThemeSwitch from "@/components/layout/ThemeSwitch";
import ActiveSectionContextProvider from "@/context/ActiveSectionContextProvider";
import ThemeContextProvider from "@/context/ThemeContext";
import { routing } from "@/i18n/routing";
import { getRecentPostsInfo } from "@/lib/content";
import { SITE_OWNER, SITE_URL } from "@/lib/site";

const dmSans = DM_Sans({
	subsets: ["latin", "latin-ext"],
	variable: "--font-dm-sans",
});

const newsreader = Newsreader({
	subsets: ["latin", "latin-ext"],
	variable: "--font-newsreader",
});

const themeScript = `(function(){try{var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark"){t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}document.documentElement.classList.toggle("dark",t==="dark")}catch(e){document.documentElement.classList.add("dark")}})()`;

export async function generateMetadata({
	params,
}: Readonly<{ params: Promise<{ locale: string }> }>): Promise<Metadata> {
	const { locale } = await params;
	const t = await getTranslations({ locale, namespace: "Metadata" });
	const title = t("title");
	const description = t("description");
	const path = `/${locale}`;

	return {
		metadataBase: new URL(SITE_URL),
		title,
		description,
		applicationName: SITE_OWNER,
		authors: [{ name: SITE_OWNER, url: SITE_URL }],
		creator: SITE_OWNER,
		alternates: {
			canonical: path,
			languages: {
				en: "/en",
				tr: "/tr",
				"x-default": "/en",
			},
		},
		openGraph: {
			type: "website",
			locale: locale === "tr" ? "tr_TR" : "en_US",
			url: path,
			siteName: SITE_OWNER,
			title,
			description,
			images: [
				{
					url: "/images/pp.jpg",
					width: 640,
					height: 640,
					alt: SITE_OWNER,
				},
			],
		},
		twitter: {
			card: "summary_large_image",
			title,
			description,
			images: ["/images/pp.jpg"],
		},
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
			suppressHydrationWarning
		>
			<head>
				<script dangerouslySetInnerHTML={{ __html: themeScript }} />
			</head>
			<body className="relative pt-24 sm:pt-28">
				<PageBackdrop />
				<NextIntlClientProvider messages={messages}>
					<ThemeContextProvider>
						<ActiveSectionContextProvider>
							<NextProgressBar />
							<Header hasNewBlogContent={hasRecent} recentPostCount={count} />
							{children}
							<Footer />
							<Toaster position="top-right" richColors closeButton />
							{process.env.VERCEL === "1" && <Analytics />}
						</ActiveSectionContextProvider>
						<div className="fixed right-5 bottom-5 z-50 hidden flex-col gap-4 lg:flex">
							<LanguageSwitch className="shadow-xl backdrop-blur-md" />
							<ThemeSwitch className="shadow-xl backdrop-blur-md" />
						</div>
					</ThemeContextProvider>
				</NextIntlClientProvider>
			</body>
		</html>
	);
}
