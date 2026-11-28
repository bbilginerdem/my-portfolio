"use client";

import { ChevronDown, ChevronUp } from "lucide-react";
import { useTranslations } from "next-intl";
import { type MouseEvent, useState } from "react";
import { Link } from "@/i18n/navigation";

type PostTagVariant = "card" | "header" | "footer";

interface PostTagsProps {
	tags: string[];
	variant?: PostTagVariant;
	maxVisible?: number;
}

interface ExpandButtonProps {
	isExpanded: boolean;
	onToggle: () => void;
	variant: PostTagVariant;
	label: string;
}

function ExpandButton({ isExpanded, onToggle, variant, label }: Readonly<ExpandButtonProps>) {
	const isCard = variant === "card";
	const isFooter = variant === "footer";

	let containerClasses: string;
	if (isCard) {
		containerClasses = "bg-ink/5 text-muted hover:bg-ink/10 p-1";
	} else if (isFooter) {
		containerClasses = "bg-ink/5 text-muted hover:bg-ink/10 px-2.5 py-1.5";
	} else {
		containerClasses = "bg-accent-soft text-accent hover:bg-accent/15 p-1";
	}

	const iconClasses = isCard ? "h-3 w-3" : "h-3.5 w-3.5";

	const handleClick = (e: MouseEvent) => {
		if (isCard) {
			e.preventDefault();
			e.stopPropagation();
		}
		onToggle();
	};

	return (
		<button
			type="button"
			onClick={handleClick}
			className={`inline-flex min-h-8 min-w-8 cursor-pointer items-center justify-center rounded-full transition-colors ${containerClasses}`}
			aria-label={label}
			title={label}
		>
			{isExpanded ? <ChevronUp className={iconClasses} /> : <ChevronDown className={iconClasses} />}
		</button>
	);
}

function TagLink({ tag, variant }: Readonly<{ tag: string; variant: PostTagVariant }>) {
	if (variant === "card") {
		return (
			<span className="bg-ink/5 text-muted rounded-full px-2.5 py-1 text-[0.65rem] font-medium tracking-wider uppercase">
				{tag}
			</span>
		);
	}

	if (variant === "header") {
		return (
			<Link
				href={`/blog?tag=${encodeURIComponent(tag)}`}
				className="bg-accent-soft text-accent hover:bg-accent/15 rounded-full px-3 py-1 text-[10px] font-bold tracking-widest uppercase transition-colors"
			>
				{tag}
			</Link>
		);
	}

	return (
		<Link
			href={`/blog?tag=${encodeURIComponent(tag)}`}
			className="bg-ink/5 text-muted hover:bg-ink/10 rounded-full px-4 py-2 text-xs font-semibold transition-colors"
		>
			#{tag}
		</Link>
	);
}

export default function PostTags({
	tags,
	variant = "card",
	maxVisible = 5,
}: Readonly<PostTagsProps>) {
	const [isExpanded, setIsExpanded] = useState(false);
	const t = useTranslations("Blog");

	if (!tags || tags.length === 0) {
		return null;
	}

	const hasOverflow = tags.length > maxVisible;
	const visibleTags = hasOverflow && !isExpanded ? tags.slice(0, maxVisible) : tags;

	const containerClassesMap: Record<PostTagVariant, string> = {
		card: "mt-auto flex flex-wrap items-center gap-2 pt-6",
		header: "mb-6 flex flex-wrap items-center gap-3",
		footer: "flex flex-wrap items-center gap-2",
	};

	return (
		<div className={containerClassesMap[variant]}>
			{visibleTags.map((tag) => (
				<TagLink key={tag} tag={tag} variant={variant} />
			))}
			{hasOverflow && (
				<ExpandButton
					isExpanded={isExpanded}
					onToggle={() => setIsExpanded((prev) => !prev)}
					variant={variant}
					label={t(isExpanded ? "collapseTags" : "expandTags")}
				/>
			)}
		</div>
	);
}
