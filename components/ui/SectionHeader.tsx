import type { ReactNode } from "react";

type SectionHeadingProps = {
	mb?: keyof MbVariable;
	children: ReactNode;
	index?: string;
	eyebrow?: string;
	description?: string;
	layout?: "center" | "split";
};

interface MbVariable {
	mb12: string;
	mb10: string;
	mb8: string;
	mb6: string;
	mb4: string;
}

export default function SectionHeading({
	mb = "mb8",
	children,
	index,
	eyebrow,
	description,
	layout = "center",
}: Readonly<SectionHeadingProps>) {
	const mbVariants: MbVariable = {
		mb12: "mb-12",
		mb10: "mb-10",
		mb8: "mb-8",
		mb6: "mb-6",
		mb4: "mb-4",
	};
	const isSplit = layout === "split";

	return (
		<header className={`${mbVariants[mb]} ${isSplit ? "text-left" : "text-center"}`}>
			{(index || eyebrow) && (
				<div
					className={`mb-6 flex items-center gap-3 ${isSplit ? "justify-start" : "justify-center"}`}
				>
					{index && <span className="text-muted font-mono text-[0.7rem]">{index}</span>}
					{index && eyebrow && <span className="cool-rule h-px w-8" aria-hidden="true" />}
					{eyebrow && <p className="eyebrow">{eyebrow}</p>}
				</div>
			)}

			<div
				className={
					isSplit
						? "grid gap-5 lg:grid-cols-[minmax(0,1.2fr)_minmax(16rem,0.65fr)] lg:items-end lg:gap-12"
						: undefined
				}
			>
				<h2
					className={`display-title text-4xl leading-[1.02] text-balance sm:text-5xl ${
						isSplit ? "lg:text-6xl" : "font-medium"
					}`}
				>
					{children}
				</h2>
				{description && (
					<p
						className={`text-muted mt-5 max-w-xl text-base leading-relaxed text-pretty sm:text-lg ${
							isSplit ? "lg:mt-0" : "mx-auto"
						}`}
					>
						{description}
					</p>
				)}
			</div>
		</header>
	);
}
