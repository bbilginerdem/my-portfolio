import { getAllPosts, getPostBySlug } from "@/lib/blog";
import { type SearchTerms, tokenizeSearchText } from "@/lib/search-text";

function stripMarkdown(value: string) {
	return value
		.replace(/```[\s\S]*?```/g, (block) => block.replace(/```\w*/g, " "))
		.replace(/`([^`]+)`/g, "$1")
		.replace(/!\[[^\]]*]\([^)]*\)/g, " ")
		.replace(/\[([^\]]+)]\([^)]*\)/g, "$1")
		.replace(/<[^>]+>/g, " ")
		.replace(/[#>*_~|-]/g, " ");
}

function addLocalizedText(
	terms: SearchTerms,
	slug: string,
	value: string,
	locale: string,
	weight: number,
) {
	for (const token of new Set(tokenizeSearchText(value, locale))) {
		const postings = terms[token] ?? {};
		terms[token] = postings;
		postings[slug] = (postings[slug] ?? 0) + weight;
	}
}

export async function getSearchTerms(locale: string) {
	const posts = await getAllPosts(locale);
	const terms: SearchTerms = {};

	for (const post of posts) {
		const fullPost = await getPostBySlug(post.slug, locale);
		if (!fullPost) {
			continue;
		}

		addLocalizedText(terms, post.slug, post.title, locale, 6);
		addLocalizedText(terms, post.slug, post.tags.join(" "), locale, 5);
		addLocalizedText(terms, post.slug, post.category, locale, 4);
		addLocalizedText(terms, post.slug, post.excerpt, locale, 3);
		addLocalizedText(terms, post.slug, post.author, locale, 2);
		addLocalizedText(terms, post.slug, stripMarkdown(fullPost.content), locale, 1);
	}

	return terms;
}
