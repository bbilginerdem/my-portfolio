import clsx from "clsx";
import Image from "next/image";
import type { ReactNode } from "react";
import type { BlogMetadata } from "@/lib/types";

type PostCoverProps = {
	post: Pick<BlogMetadata, "slug" | "title" | "category" | "image" | "imageAlt">;
	sizes: string;
	priority?: boolean;
	className?: string;
};

const INK = "#f4f0e7";
const ACCENT = "#ff7047";
const COOL = "#818cf8";

// Rounded so server and browser serialize identical SVG attributes.
const round = (value: number) => Math.round(value * 100) / 100;

// FNV-1a hash + mulberry32, so every slug gets a stable, unique composition
// that renders identically on the server and in the browser.
function createRandom(seed: string) {
	let hash = 2166136261;
	for (const char of seed) {
		hash = Math.imul(hash ^ char.charCodeAt(0), 16777619);
	}

	let state = hash >>> 0;
	return () => {
		state = (state + 0x6d2b79f5) | 0;
		let t = Math.imul(state ^ (state >>> 15), 1 | state);
		t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
		return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
	};
}

function drawRings(random: () => number) {
	const cx = round(200 + random() * 60);
	const cy = round(70 + random() * 50);
	const radii = [18, 35, 52, 69, 86, 103].slice(0, 4 + Math.floor(random() * 3));
	const accentRadius = radii.at(-2);

	return (
		<>
			{radii.map((radius) => (
				<circle
					key={radius}
					cx={cx}
					cy={cy}
					r={radius}
					fill="none"
					stroke={radius === accentRadius ? ACCENT : INK}
					strokeOpacity={radius === accentRadius ? 1 : 0.16}
					strokeWidth={radius === accentRadius ? 2 : 1}
				/>
			))}
			<circle cx={cx} cy={cy} r={7} fill={ACCENT} />
		</>
	);
}

const BAR_POSITIONS = [150, 172, 194, 216, 238, 260, 282];
const BAR_OPACITIES = [0.14, 0.2, 0.26];

function drawBars(random: () => number) {
	const highlight = BAR_POSITIONS[Math.floor(random() * BAR_POSITIONS.length)];

	return BAR_POSITIONS.map((x) => {
		const height = round(28 + random() * 92);
		const isHighlight = x === highlight;
		return (
			<rect
				key={x}
				x={x}
				y={150 - height}
				width={12}
				height={height}
				rx={2}
				fill={isHighlight ? ACCENT : INK}
				fillOpacity={isHighlight ? 1 : BAR_OPACITIES[((x - 150) / 22) % 3]}
			/>
		);
	});
}

function drawMatrix(random: () => number) {
	const dots: ReactNode[] = [];

	for (let row = 0; row < 6; row++) {
		for (let col = 0; col < 8; col++) {
			const roll = random();
			const isAccent = roll < 0.12;
			const isCool = !isAccent && roll > 0.94;
			dots.push(
				<circle
					key={`${row}-${col}`}
					cx={148 + col * 20}
					cy={34 + row * 20}
					r={isAccent || isCool ? 5 : 2.5}
					fill={isAccent ? ACCENT : isCool ? COOL : INK}
					fillOpacity={isAccent || isCool ? 1 : 0.22}
				/>,
			);
		}
	}

	return dots;
}

function drawOrbit(random: () => number) {
	const angle = random() * Math.PI * 2;
	const tilt = round(-30 + random() * 24);
	const cx = round(215 + random() * 30);
	const cy = 90;

	return (
		<>
			<g transform={`rotate(${tilt} ${cx} ${cy})`}>
				<ellipse cx={cx} cy={cy} rx={78} ry={30} fill="none" stroke={INK} strokeOpacity={0.2} />
				<circle
					cx={round(cx + Math.cos(angle) * 78)}
					cy={round(cy + Math.sin(angle) * 30)}
					r={5}
					fill={INK}
					fillOpacity={0.8}
				/>
			</g>
			<ellipse
				cx={cx}
				cy={cy}
				rx={50}
				ry={64}
				fill="none"
				stroke={COOL}
				strokeOpacity={0.5}
				transform={`rotate(${tilt + 45} ${cx} ${cy})`}
			/>
			<circle cx={cx} cy={cy} r={22} fill={ACCENT} />
		</>
	);
}

const compositions = [drawRings, drawBars, drawMatrix, drawOrbit];

function CoverArt({ seed }: Readonly<{ seed: string }>) {
	const random = createRandom(seed);
	const draw = compositions[Math.floor(random() * compositions.length)] ?? drawRings;

	return (
		<svg
			className="absolute inset-0 h-full w-full"
			viewBox="0 0 320 180"
			preserveAspectRatio="xMidYMid slice"
			aria-hidden="true"
		>
			{draw(random)}
		</svg>
	);
}

export default function PostCover({
	post,
	sizes,
	priority = false,
	className,
}: Readonly<PostCoverProps>) {
	return (
		<div
			className={clsx(
				"relative aspect-[16/9] overflow-hidden bg-[#191814] text-[#f4f0e7]",
				className,
			)}
		>
			{post.image ? (
				<Image
					src={post.image}
					alt={post.imageAlt || post.title}
					fill
					sizes={sizes}
					quality={75}
					priority={priority}
					className="object-cover"
				/>
			) : (
				<>
					<CoverArt seed={post.slug} />
					<div
						className="absolute inset-3 rounded-xl border border-white/10 sm:inset-4"
						aria-hidden="true"
					/>
					<div className="absolute bottom-6 left-6 flex items-center gap-2.5 sm:bottom-7 sm:left-7">
						<span className="h-1.5 w-6 bg-[#ff7047]" aria-hidden="true" />
						<span className="text-[0.65rem] font-bold tracking-[0.18em] text-[#f4f0e7]/75 uppercase">
							{post.category}
						</span>
					</div>
				</>
			)}
		</div>
	);
}
