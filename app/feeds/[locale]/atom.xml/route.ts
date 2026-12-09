import { hasLocale } from "next-intl";
import { routing } from "@/i18n/routing";
import { createAtomFeed } from "@/lib/feeds";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
	return routing.locales.map((locale) => ({ locale }));
}

export async function GET(
	_request: Request,
	{ params }: Readonly<{ params: Promise<{ locale: string }> }>,
) {
	const { locale } = await params;

	if (!hasLocale(routing.locales, locale)) {
		return new Response("Not Found", { status: 404 });
	}

	return createAtomFeed(locale);
}
