"use client";

import { useTranslations } from "next-intl";
import { useCallback, useState } from "react";
import { toast } from "sonner";

type ShareButtonProps = {
	title?: string;
	onShareSuccess?: () => void;
	onShareError?: (error: Error) => void;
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
const showManualCopyDialog = (url: string, labels: ManualCopyLabels, onDismiss: () => void) => {
	const dialog = document.createElement("div");
	dialog.setAttribute("role", "dialog");
	dialog.setAttribute("aria-modal", "true");
	dialog.setAttribute("aria-labelledby", "share-dialog-title");
	dialog.className = "fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4";
	dialog.innerHTML = `
    <div class="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-md w-full p-6">
      <h2 id="share-dialog-title" class="text-lg font-semibold mb-3 text-gray-900 dark:text-white"></h2>
      <p id="share-dialog-body" class="text-sm text-gray-600 dark:text-gray-300 mb-4"></p>
      <div class="relative mb-4">
        <code id="share-url-text" class="block w-full p-3 bg-gray-100 dark:bg-gray-700 rounded text-sm break-all pr-16 text-gray-800 dark:text-gray-200"></code>
        <button
          id="manual-copy-btn"
          class="absolute right-2 top-2 py-1 px-2 text-xs font-medium text-blue-600 hover:text-blue-800 dark:text-blue-400"
        ></button>
      </div>
      <button id="close-dialog-btn"
        class="w-full py-2 px-4 bg-blue-600 hover:bg-blue-700 text-white rounded font-medium transition"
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
		onDismiss();
	});

	dialog.addEventListener("click", (e) => {
		if (e.target === dialog) {
			dialog.remove();
			onDismiss();
		}
	});

	const handleEscape = (e: KeyboardEvent) => {
		if (e.key === "Escape") {
			dialog.remove();
			document.removeEventListener("keydown", handleEscape);
			onDismiss();
		}
	};
	document.addEventListener("keydown", handleEscape);

	document.body.appendChild(dialog);
	closeButton?.focus();
};

export default function ShareButton({
	title,
	onShareSuccess,
	onShareError,
}: Readonly<ShareButtonProps>) {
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
			showManualCopyDialog(url, labels, () => {
				onShareError?.(new Error("User prompted to copy manually"));
			});
			toast.info(t("errorFallback"), { duration: 5000 });
		};

		try {
			if (navigator.share) {
				await navigator.share({ title: shareTitle, url });
				onShareSuccess?.();
				toast.success(t("successShared"));
				return;
			}
		} catch (error) {
			if (isAbortError(error)) {
				setIsSharing(false);
				return;
			}
			onShareError?.(error as Error);
		}

		try {
			if (navigator.clipboard && window.isSecureContext) {
				await navigator.clipboard.writeText(url);
				toast.success(t("successCopied"));
				onShareSuccess?.();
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
	}, [isSharing, title, t, onShareSuccess, onShareError]);

	const ariaLabel = title ? t("ariaLabel", { title }) : t("ariaLabelFallback");

	return (
		<button
			type="button"
			onClick={handleShare}
			disabled={isSharing}
			aria-label={ariaLabel}
			aria-busy={isSharing}
			className="text-sm font-bold text-blue-600 transition hover:underline disabled:cursor-not-allowed disabled:opacity-50 dark:text-blue-400 dark:focus:ring-offset-gray-900"
		>
			<span className="sr-only" aria-live="polite">
				{isSharing ? t("inProgress") : ""}
			</span>

			<span aria-hidden="true">{isSharing ? t("sharing") : t("button")}</span>
		</button>
	);
}
