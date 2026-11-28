import { Briefcase, Code, GraduationCap } from "lucide-react";
import React from "react";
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
		name: "Skills",
		hash: "/#skills",
	},
	{
		name: "Contact",
		hash: "/#contact",
	},
	{
		name: "Blog",
		hash: "/blog",
	},
] as const;

export const experiencesData = [
	{
		title: "Front-end Developer",
		location: "Ankara, TR",
		description:
			"I graduated after 6 months of studying, HTML, CSS and JS. I immediately found a job as a front-end developer.",
		icon: React.createElement(GraduationCap),
		date: "2020",
	},
	{
		title: "Front-End Developer",
		location: "Ankara, TR & Denver, USA",
		description:
			"I worked as a front-end developer for 6-9 months in 3 jobs and 1 year in another job. I also upskilled to the full stack.",
		icon: React.createElement(Briefcase),
		date: "2021 - 2023",
	},
	{
		title: "Freelance",
		location: "",
		description:
			"I'm now a frontend and mobile developer working as a freelancer. My stack includes React, Next.js, TypeScript, Tailwind, Prisma and MongoDB. I'm open to full-time opportunities.",
		icon: React.createElement(Code),
		date: "2023 - present",
	},
] as const;

export const projectsData = [
	{
		title: "NexArb",
		description:
			"An open-source Solana trading platform where I work on the frontend. I build wallet-connected offer flows and responsive dashboard screens that let users create, accept, reject, and reply to transactions without handling raw blockchain details.",
		tags: ["React", "Next.js", "MongoDB", "Tailwind", "Web 3", "Zustand"],
		imageUrl: nextArbImg,
		link: "https://github.com/NexArb/WebApp",
	},
	{
		title: "ITRANSL8",
		description:
			"An AI translation and dubbing workspace. I built the landing page, authentication flow, and MVP dashboard with project creation, language selection, video uploads, advanced settings, and generation status handling.",
		tags: ["Prisma", "TypeScript", "Next.js", "Tailwind", "Shadcn"],
		imageUrl: itransl8Img,
		link: "https://itransl8.com",
	},
	{
		title: "Kromaweft",
		description:
			"A browser-based OKLCH colour plate studio for designers. I built interactive 2D and 3D colour controls, draggable symmetry anchors, editable palette roles, live UI previews, local saving, shareable plates, and PNG/SVG export.",
		tags: ["React", "Vite", "TypeScript", "OKLCH", "PWA"],
		imageUrl: kromaweftImg,
		link: "https://3d-colour-plate.vercel.app/",
	},
	{
		title: "Ankara Lindy Hop",
		description:
			"The official website for Ankara Lindy Hop, a community sharing swing culture since 2018. I built a responsive Next.js experience with GSAP animations, events, blog articles, community guidelines, contact flows, and SEO support.",
		tags: ["Next.js", "React", "TypeScript", "Tailwind", "GSAP"],
		imageUrl: alhImg,
		link: "https://github.com/bbilginerdem/alh",
	},
] as const;

export const skillsData = [
	"HTML",
	"CSS",
	"JavaScript",
	"TypeScript",
	"React",
	"Next.js",
	"Git",
	"Tailwind",
	"Prisma",
	"MongoDB",
	"Redux",
	"Zustand",
	"GraphQL",
	"Express",
	"PostgreSQL",
	"Python",
	"Framer Motion",
	"Web3",
] as const;
