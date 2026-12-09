import { getTranslations } from "next-intl/server";
import About from "@/components/home/About";
import Blogs from "@/components/home/Blogs";
import Contact from "@/components/home/Contact";
import Intro from "@/components/home/Intro";
import Projects from "@/components/home/Projects";
import Skills from "@/components/home/Skills";
import JsonLd from "@/components/seo/JsonLd";
import { getAllPosts } from "@/lib/blog";
import { createJsonLdGraph, createPersonSchema, createWebsiteSchema } from "@/lib/structured-data";

export default async function Home({ params }: Readonly<{ params: Promise<{ locale: string }> }>) {
	const { locale } = await params;
	const [allPosts, t] = await Promise.all([
		getAllPosts(locale),
		getTranslations({ locale, namespace: "Metadata" }),
	]);
	const posts = allPosts.slice(0, 3);
	const structuredData = createJsonLdGraph([
		createPersonSchema(locale),
		createWebsiteSchema(locale, t("title"), t("description")),
	]);

	return (
		<main className="relative z-10">
			<JsonLd data={structuredData} />
			<Intro />
			<Projects />
			<About />
			<Skills />
			<Blogs posts={posts} />
			<Contact />
		</main>
	);
}
