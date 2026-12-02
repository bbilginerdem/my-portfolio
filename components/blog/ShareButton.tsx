"use client";

import { useTranslations } from "next-intl";
import { useCallback, useState } from "react";
import { toast } from "sonner";

type ShareButtonProps = {
	title?: string;
};

type ManualCopyLabels = {
	title: string;
	body: string;
	copy: string;
	copyAria: string;
	close: string;
	copied: string;
};

const isAbortError = (error: unknown): error is DOMException => {
	return error instanceof DOMException && error.name === "AbortError";
};

// Markup is static; every dynamic string (including the URL) is assigned via
// textContent so a crafted address can never inject nodes into the dialog.
const showManualCopyDialog = (url: string, labels: ManualCopyLabels) => {
	const dialog = document.createElement("div");
	dialog.setAttribute("role", "dialog");
	dialog.setAttribute("aria-modal", "true");
	dialog.setAttribute("aria-labelledby", "share-dialog-title");
	dialog.className = "fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4";
	dialog.innerHTML = `
    <div class="w-full max-w-md rounded-2xl border border-line bg-surface p-6 shadow-xl">
      <h2 id="share-dialog-title" class="mb-3 text-lg font-semibold text-ink"></h2>
      <p id="share-dialog-body" class="mb-4 text-sm text-muted"></p>
      <div class="relative mb-4">
        <code id="share-url-text" class="block w-full break-all rounded-lg bg-canvas p-3 pr-16 text-sm text-ink"></code>
        <button
          id="manual-copy-btn"
          class="absolute top-2 right-2 px-2 py-1 text-xs font-bold text-accent hover:text-accent-strong"
        ></button>
      </div>
      <button id="close-dialog-btn"
        class="w-full rounded-full bg-accent-button px-4 py-2.5 font-bold text-white transition hover:bg-accent-button-hover"
      ></button>
    </div>
  `;

	const closeButton = dialog.querySelector<HTMLElement>("#close-dialog-btn");
	const copyButton = dialog.querySelector<HTMLElement>("#manual-copy-btn");
	const urlText = dialog.querySelector<HTMLElement>("#share-url-text");

	const setText = (selector: string, value: string) => {
		const node = dialog.querySelector(selector);
		if (node) node.textContent = value;
	};

	setText("#share-dialog-title", labels.title);
	setText("#share-dialog-body", labels.body);
	setText("#manual-copy-btn", labels.copy);
	setText("#close-dialog-btn", labels.close);
	copyButton?.setAttribute("aria-label", labels.copyAria);
	if (urlText) urlText.textContent = url;

	copyButton?.addEventListener("click", async () => {
		try {
			if (navigator.clipboard) {
				await navigator.clipboard.writeText(url);
				toast.success(labels.copied);
			} else if (urlText) {
				const range = document.createRange();
				range.selectNode(urlText);
				window.getSelection()?.removeAllRanges();
				window.getSelection()?.addRange(range);
			}
		} catch (error) {
			if (process.env.NODE_ENV === "development") {
				console.warn("Manual copy interaction failed:", error);
			}
		}
	});

	closeButton?.addEventListener("click", () => {
		dialog.remove();
	});

	dialog.addEventListener("click", (e) => {
		if (e.target === dialog) {
			dialog.remove();
		}
	});

	const handleEscape = (e: KeyboardEvent) => {
		if (e.key === "Escape") {
			dialog.remove();
			document.removeEventListener("keydown", handleEscape);
		}
	};
	document.addEventListener("keydown", handleEscape);

	document.body.appendChild(dialog);
	closeButton?.focus();
};

export default function ShareButton({ title }: Readonly<ShareButtonProps>) {
	const t = useTranslations("Share");
	const [isSharing, setIsSharing] = useState(false);

	const handleShare = useCallback(async () => {
		if (isSharing) return;
		setIsSharing(true);

		const url = window.location.href;
		const shareTitle = title || t("defaultTitle");
		const labels: ManualCopyLabels = {
			title: t("manualTitle"),
			body: t("manualBody"),
			copy: t("manualCopy"),
			copyAria: t("manualCopyAria"),
			close: t("manualClose"),
			copied: t("successCopied"),
		};

		const promptManualCopy = () => {
			showManualCopyDialog(url, labels);
			toast.info(t("errorFallback"), { duration: 5000 });
		};

		try {
			if (navigator.share) {
				await navigator.share({ title: shareTitle, url });
				toast.success(t("successShared"));
				return;
			}
		} catch (error) {
			if (isAbortError(error)) {
				setIsSharing(false);
				return;
			}
		}

		try {
			if (navigator.clipboard && window.isSecureContext) {
				await navigator.clipboard.writeText(url);
				toast.success(t("successCopied"));
				return;
			}

			promptManualCopy();
		} catch (error) {
			if (process.env.NODE_ENV === "development") {
				console.warn("Clipboard API failed, executing manual fallback:", error);
			}

			promptManualCopy();
		} finally {
			setIsSharing(false);
		}
	}, [isSharing, title, t]);

	const ariaLabel = title ? t("ariaLabel", { title }) : t("ariaLabelFallback");

	return (
		<button
			type="button"
			onClick={handleShare}
			disabled={isSharing}
			aria-label={ariaLabel}
			aria-busy={isSharing}
			className="text-accent hover:text-accent-strong min-h-11 text-sm font-bold transition hover:underline disabled:cursor-not-allowed disabled:opacity-50"
		>
			<span className="sr-only" aria-live="polite">
				{isSharing ? t("inProgress") : ""}
			</span>

			<span aria-hidden="true">{isSharing ? t("sharing") : t("button")}</span>
		</button>
	);
}
