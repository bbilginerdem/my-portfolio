import Blogs from "@/components/home/Blogs";
import Contact from "@/components/home/Contact";
import Intro from "@/components/home/Intro";
import Projects from "@/components/home/Projects";
import Skills from "@/components/home/Skills";
import SectionDivider from "@/components/ui/SectionDivider";
import { getAllPosts } from "@/lib/blog";

export default async function Home({ params }: Readonly<{ params: Promise<{ locale: string }> }>) {
	const { locale } = await params;
	const posts = (await getAllPosts(locale)).slice(0, 3);

	return (
		<main className="relative flex flex-col items-center px-4">
			<Intro />
			<SectionDivider />
			<Projects />
			<Skills />
			<Blogs posts={posts} />
			<Contact />
		</main>
	);
}
