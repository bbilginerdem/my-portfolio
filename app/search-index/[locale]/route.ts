import { hasLocale } from "next-intl";
import { routing } from "@/i18n/routing";
import { getSearchTerms } from "@/lib/search";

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

	return Response.json(
		{ locale, terms: await getSearchTerms(locale) },
		{
			headers: {
				"Cache-Control": "public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800",
			},
		},
	);
}
