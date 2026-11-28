import About from "@/components/home/About";
import Blogs from "@/components/home/Blogs";
import Contact from "@/components/home/Contact";
import Intro from "@/components/home/Intro";
import Projects from "@/components/home/Projects";
import Skills from "@/components/home/Skills";
import { getAllPosts } from "@/lib/blog";
import { SITE_OWNER, SITE_URL } from "@/lib/site";

export default async function Home({ params }: Readonly<{ params: Promise<{ locale: string }> }>) {
	const { locale } = await params;
	const posts = (await getAllPosts(locale)).slice(0, 3);

	const personSchema = {
		"@context": "https://schema.org",
		"@type": "Person",
		name: SITE_OWNER,
		url: `${SITE_URL}/${locale}`,
		image: `${SITE_URL}/images/pp.jpg`,
		jobTitle: locale === "tr" ? "Frontend Geliştirici" : "Frontend Developer",
		address: {
			"@type": "PostalAddress",
			addressLocality: "Ankara",
			addressCountry: "TR",
		},
		sameAs: ["https://github.com/bbilginerdem", "https://www.linkedin.com/in/bbilginerdem/"],
		knowsAbout: ["React", "Next.js", "TypeScript", "Frontend Development", "React Native"],
	};

	return (
		<main className="relative z-10">
			<script type="application/ld+json">{JSON.stringify(personSchema)}</script>
			<Intro />
			<Projects />
			<About />
			<Skills />
			<Blogs posts={posts} />
			<Contact />
		</main>
	);
}
