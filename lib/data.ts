import alhImg from "@/public/images/alh.webp";
import itransl8Img from "@/public/images/itransl8.png";
import kromaweftImg from "@/public/images/kromaweft.webp";
import nextArbImg from "@/public/images/nexarb.png";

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
		imageUrl: nextArbImg,
		imageClassName: "object-top",
		frameClassName: "bg-[#241442]",
		link: "https://github.com/NexArb/WebApp",
		linkType: "source",
	},
	{
		title: "ITRANSL8",
		tags: ["Next.js", "Prisma", "TypeScript"],
		imageUrl: itransl8Img,
		imageClassName: "object-left-top",
		frameClassName: "bg-[#e8edf7]",
		link: "https://itransl8.com",
		linkType: "live",
	},
	{
		title: "Kromaweft",
		tags: ["React", "TypeScript", "OKLCH", "PWA"],
		imageUrl: kromaweftImg,
		imageClassName: "object-top",
		frameClassName: "bg-[#111114]",
		link: "https://3d-colour-plate.vercel.app/",
		linkType: "live",
	},
	{
		title: "Ankara Lindy Hop",
		tags: ["Next.js", "GSAP", "Tailwind"],
		imageUrl: alhImg,
		imageClassName: "object-contain p-10 sm:p-14",
		frameClassName: "bg-[#1b1710]",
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
		key: "workflow",
		skills: ["Git", "Vite", "Python", "PWA"],
	},
] as const;
