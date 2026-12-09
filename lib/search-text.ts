export type SearchTerms = Record<string, Record<string, number>>;

function getSearchLocale(locale: string) {
	return locale === "tr" ? "tr-TR" : "en-US";
}

export function normalizeSearchText(value: string, locale: string) {
	return value
		.toLocaleLowerCase(getSearchLocale(locale))
		.normalize("NFKD")
		.replace(/[\u0300-\u036f]/g, "")
		.replace(/ı/g, "i");
}

export function tokenizeSearchText(value: string, locale: string) {
	return (
		normalizeSearchText(value, locale)
			.match(/[\p{L}\p{N}]+/gu)
			?.filter(Boolean) ?? []
	);
}

export function findSearchMatches(terms: SearchTerms, queryTokens: string[]) {
	const matches = new Map<string, { matches: number; score: number }>();

	for (const token of queryTokens) {
		const tokenScores = new Map<string, number>();

		for (const [term, postings] of Object.entries(terms)) {
			if (!term.startsWith(token)) {
				continue;
			}

			for (const [slug, weight] of Object.entries(postings)) {
				tokenScores.set(slug, (tokenScores.get(slug) ?? 0) + weight);
			}
		}

		for (const [slug, score] of tokenScores) {
			const current = matches.get(slug) ?? { matches: 0, score: 0 };
			current.matches += 1;
			current.score += score;
			matches.set(slug, current);
		}
	}

	return new Map(
		[...matches]
			.filter(([, value]) => value.matches === queryTokens.length)
			.map(([slug, value]) => [slug, value.score]),
	);
}
