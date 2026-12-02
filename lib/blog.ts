import fs from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import type { BlogMetadata } from "./types";

// Slugs come from the URL, so reject anything that could escape the blog directory.
const SAFE_SEGMENT = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

// Every path is built inline from process.cwd() and literal segments so the bundler can
// scope file tracing to content/blog instead of shipping the whole project.
function safeSlug(slug: string, locale: string) {
	const realSlug = slug.replace(/\.mdx$/, "");

	if (!SAFE_SEGMENT.test(realSlug) || !SAFE_SEGMENT.test(locale)) {
		return null;
	}

	return realSlug;
}

export async function postExists(slug: string, locale: string) {
	const realSlug = safeSlug(slug, locale);

	if (!realSlug) {
		return false;
	}

	try {
		await fs.access(path.join(process.cwd(), "content", "blog", locale, `${realSlug}.mdx`));
		return true;
	} catch {
		return false;
	}
}

export async function getPostBySlug(slug: string, locale = "en") {
	try {
		const realSlug = safeSlug(slug, locale);

		if (!realSlug) {
			return null;
		}

		const fileContent = await fs.readFile(
			path.join(process.cwd(), "content", "blog", locale, `${realSlug}.mdx`),
			"utf-8",
		);
		const { data, content } = matter(fileContent);

		return {
			metadata: {
				...data,
				slug: realSlug,
			} as BlogMetadata,
			content,
		};
	} catch {
		return null;
	}
}

export async function getAllPosts(locale = "en") {
	try {
		if (!SAFE_SEGMENT.test(locale)) {
			return [];
		}

		const localeDir = path.join(process.cwd(), "content", "blog", locale);

		try {
			await fs.access(localeDir);
		} catch {
			return [];
		}

		const files = await fs.readdir(localeDir);
		const mdxFiles = files.filter((file) => file.endsWith(".mdx"));

		const postsPromises = mdxFiles.map(async (file) => {
			const filePath = path.join(localeDir, file);
			const fileContent = await fs.readFile(filePath, "utf-8");
			const { data } = matter(fileContent);
			return {
				...data,
				slug: file.replace(/\.mdx$/, ""),
			} as BlogMetadata;
		});

		const posts = (await Promise.all(postsPromises))
			.filter((post) => post.publishDate)
			.sort((a, b) => {
				const dateA = new Date(a.publishDate).getTime();
				const dateB = new Date(b.publishDate).getTime();
				return dateB - dateA;
			});

		return posts;
	} catch {
		return [];
	}
}
