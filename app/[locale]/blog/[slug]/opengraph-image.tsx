import { notFound } from "next/navigation";
import { ImageResponse } from "next/og";
import { type Locale, routing } from "@/i18n/routing";
import { getPostBySlug } from "@/lib/blog";
import { SITE_OWNER } from "@/lib/site";

export const alt = "Blog post preview";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

type Props = Readonly<{
	params: Promise<{ slug: string; locale: string }>;
}>;

export default async function OpenGraphImage({ params }: Props) {
	const { slug, locale } = await params;

	if (!routing.locales.includes(locale as Locale)) {
		notFound();
	}

	const post = await getPostBySlug(slug, locale);
	if (!post) {
		notFound();
	}

	const { metadata } = post;
	const isTurkish = locale === "tr";
	const title = metadata.title.length > 104 ? `${metadata.title.slice(0, 101)}…` : metadata.title;

	return new ImageResponse(
		<div
			style={{
				width: "100%",
				height: "100%",
				display: "flex",
				flexDirection: "column",
				justifyContent: "space-between",
				backgroundColor: "#191814",
				color: "#f4f0e7",
				padding: "64px 72px",
				fontFamily: "sans-serif",
			}}
		>
			<div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
				<div style={{ display: "flex", alignItems: "center", gap: 18 }}>
					<div
						style={{
							display: "flex",
							alignItems: "center",
							justifyContent: "center",
							width: 58,
							height: 58,
							borderRadius: 14,
							backgroundColor: "#f4f0e7",
							color: "#191814",
							fontSize: 24,
							fontWeight: 700,
						}}
					>
						BE
					</div>
					<div style={{ display: "flex", fontSize: 24, fontWeight: 600 }}>{SITE_OWNER}</div>
				</div>
				<div
					style={{
						display: "flex",
						border: "1px solid #4a473f",
						borderRadius: 999,
						padding: "10px 18px",
						color: "#ff7047",
						fontSize: 18,
						fontWeight: 700,
						letterSpacing: 2,
					}}
				>
					{isTurkish ? "TR" : "EN"}
				</div>
			</div>

			<div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
				<div
					style={{
						display: "flex",
						color: "#ff7047",
						fontSize: 20,
						fontWeight: 700,
						letterSpacing: 3,
						textTransform: "uppercase",
					}}
				>
					{metadata.category}
				</div>
				<div
					style={{
						display: "flex",
						flexWrap: "wrap",
						maxWidth: 1030,
						fontSize: title.length > 72 ? 54 : 66,
						fontWeight: 700,
						lineHeight: 1.08,
						letterSpacing: -2,
					}}
				>
					{title}
				</div>
			</div>

			<div
				style={{
					display: "flex",
					alignItems: "center",
					justifyContent: "space-between",
					borderTop: "1px solid #3a3832",
					paddingTop: 24,
				}}
			>
				<div style={{ display: "flex", color: "#aaa398", fontSize: 22 }}>
					{isTurkish ? "Saha notları" : "Field notes"}
				</div>
				<div style={{ display: "flex", width: 88, height: 8, backgroundColor: "#ff7047" }} />
			</div>
		</div>,
		size,
	);
}
