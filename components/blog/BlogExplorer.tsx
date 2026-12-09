"use client";

import { Search, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useMemo, useState } from "react";
import BlogCard from "@/components/blog/BlogCard";
import BlogTagFilter from "@/components/blog/BlogTagFilter";
import { findSearchMatches, type SearchTerms, tokenizeSearchText } from "@/lib/search-text";
import type { BlogMetadata } from "@/lib/types";

type BlogExplorerProps = {
	posts: BlogMetadata[];
	tags: string[];
	selectedTag?: string;
	initialQuery: string;
	locale: string;
};

export default function BlogExplorer({
	posts,
	tags,
	selectedTag,
	initialQuery,
	locale,
}: Readonly<BlogExplorerProps>) {
	const t = useTranslations("Blog");
	const [query, setQuery] = useState(initialQuery);
	const [terms, setTerms] = useState<SearchTerms | null>(null);
	const [hasError, setHasError] = useState(false);

	useEffect(() => {
		const controller = new AbortController();
		setTerms(null);
		setHasError(false);

		fetch(`/search-index/${locale}`, { signal: controller.signal })
			.then((response) => {
				if (!response.ok) {
					throw new Error("Search index request failed");
				}
				return response.json() as Promise<{ terms: SearchTerms }>;
			})
			.then((data) => setTerms(data.terms))
			.catch((error: unknown) => {
				if (error instanceof DOMException && error.name === "AbortError") {
					return;
				}
				setHasError(true);
			});

		return () => controller.abort();
	}, [locale]);

	useEffect(() => {
		const url = new URL(globalThis.location.href);
		const value = query.trim();

		if (value) {
			url.searchParams.set("q", value);
		} else {
			url.searchParams.delete("q");
		}

		globalThis.history.replaceState(null, "", url);
	}, [query]);

	const taggedPosts = useMemo(
		() => (selectedTag ? posts.filter((post) => post.tags.includes(selectedTag)) : posts),
		[posts, selectedTag],
	);
	const queryTokens = useMemo(() => tokenizeSearchText(query, locale), [locale, query]);
	const isSearching = query.trim().length >= 2;
	const scores = useMemo(
		() => (terms && queryTokens.length ? findSearchMatches(terms, queryTokens) : new Map()),
		[queryTokens, terms],
	);
	const visiblePosts = useMemo(() => {
		if (!isSearching) {
			return taggedPosts;
		}

		return [...taggedPosts]
			.filter((post) => scores.has(post.slug))
			.sort((a, b) => (scores.get(b.slug) ?? 0) - (scores.get(a.slug) ?? 0));
	}, [isSearching, scores, taggedPosts]);
	const status = hasError
		? t("searchError")
		: !terms
			? t("searchLoading")
			: t("searchResults", { count: visiblePosts.length });

	return (
		<>
			<div className="mx-auto mt-10 max-w-2xl">
				<label htmlFor="blog-search" className="sr-only">
					{t("searchLabel")}
				</label>
				<div className="relative">
					<Search
						size={18}
						aria-hidden="true"
						className="text-muted pointer-events-none absolute top-1/2 left-5 -translate-y-1/2"
					/>
					<input
						id="blog-search"
						type="search"
						name="q"
						value={query}
						onChange={(event) => setQuery(event.target.value)}
						placeholder={t("searchPlaceholder")}
						autoComplete="off"
						spellCheck={false}
						aria-describedby="blog-search-status"
						className="border-line bg-surface text-ink placeholder:text-muted focus:border-cool-indigo min-h-13 w-full rounded-full border pr-14 pl-12 text-sm font-medium transition-colors"
					/>
					{query && (
						<button
							type="button"
							onClick={() => setQuery("")}
							aria-label={t("clearSearch")}
							title={t("clearSearch")}
							className="text-muted hover:text-ink absolute top-1/2 right-1 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full"
						>
							<X size={17} aria-hidden="true" />
						</button>
					)}
				</div>
				<p
					id="blog-search-status"
					role="status"
					aria-live="polite"
					aria-busy={isSearching && !terms && !hasError}
					className="text-muted mt-3 min-h-5 text-center text-xs font-medium"
				>
					{isSearching ? status : ""}
				</p>
			</div>

			<BlogTagFilter tags={tags} selectedTag={selectedTag} allLabel={t("all")} />

			{isSearching && !terms ? null : isSearching && visiblePosts.length === 0 ? (
				<p className="border-line bg-surface/70 text-muted mx-auto mt-16 max-w-xl rounded-[1.5rem] border px-6 py-10 text-center text-sm">
					{t("searchResults", { count: 0 })}
				</p>
			) : (
				<div
					id="blog-results"
					className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3"
				>
					{visiblePosts.map((post) => (
						<BlogCard key={post.slug} post={post} />
					))}
				</div>
			)}
		</>
	);
}
