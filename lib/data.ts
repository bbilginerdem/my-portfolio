import alhCover from "@/public/images/alh-cover.webp";
import itransl8Cover from "@/public/images/itransl8-cover.webp";
import kromaweftCover from "@/public/images/kromaweft-cover.webp";
import nexarbCover from "@/public/images/nexarb-cover.webp";

export const links = [
	{
		name: "Home",
		hash: "/#home",
	},
	{
		name: "Projects",
		hash: "/#projects",
	},
	{
		name: "About",
		hash: "/#about",
	},
	{
		name: "Skills",
		hash: "/#skills",
	},
	{
		name: "Blog",
		hash: "/blog",
	},
	{
		name: "Contact",
		hash: "/#contact",
	},
] as const;

export const projectsData = [
	{
		title: "NexArb",
		tags: ["Next.js", "TypeScript", "Web3", "Zustand"],
		imageUrl: nexarbCover,
		link: "https://github.com/NexArb/WebApp",
		linkType: "source",
	},
	{
		title: "ITRANSL8",
		tags: ["Next.js", "Prisma", "TypeScript"],
		imageUrl: itransl8Cover,
		link: "https://itransl8.com",
		linkType: "live",
	},
	{
		title: "Kromaweft",
		tags: ["React", "TypeScript", "OKLCH", "PWA"],
		imageUrl: kromaweftCover,
		link: "https://3d-colour-plate.vercel.app/",
		linkType: "live",
	},
	{
		title: "Ankara Lindy Hop",
		tags: ["Next.js", "GSAP", "Tailwind"],
		imageUrl: alhCover,
		link: "https://github.com/bbilginerdem/alh",
		linkType: "source",
	},
] as const;

export const skillGroups = [
	{
		key: "frontend",
		skills: ["TypeScript", "React", "Next.js", "Tailwind CSS", "Motion"],
	},
	{
		key: "mobile",
		skills: ["React Native", "Expo"],
	},
	{
		key: "backend",
		skills: ["Node.js", "Prisma", "PostgreSQL", "MongoDB", "GraphQL"],
	},
	{
		key: "extensions",
		skills: ["Chrome MV3", "WebExtensions API", "WXT"],
	},
	{
		key: "security",
		skills: ["OWASP Top 10", "CSP", "OAuth 2.0", "Threat modeling"],
	},
	{
		key: "workflow",
		skills: ["Git", "Vite", "Python", "PWA"],
	},
] as const;
