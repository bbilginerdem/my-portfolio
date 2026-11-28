import { getTranslations } from "next-intl/server";

export default async function Loading() {
	const t = await getTranslations("Navigation");

	return (
		<div className="bg-canvas/70 fixed inset-0 z-1000 flex items-center justify-center backdrop-blur-sm">
			<div
				className="border-line border-t-accent h-12 w-12 animate-spin rounded-full border-2"
				role="status"
				aria-label={t("loading")}
			/>
		</div>
	);
}
