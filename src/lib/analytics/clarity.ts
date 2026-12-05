import { CLARITY_ID } from "#lib/config.js";

type ClarityFn = ((...args: unknown[]) => void) & { q?: unknown[] };

declare global {
	interface Window {
		clarity?: ClarityFn;
	}
}

/**
 * Loads the Microsoft Clarity tracker. Skipped in dev and when
 * PUBLIC_CLARITY_ID is not set (e.g. open-source forks).
 */
export function initClarity(): void {
	if (import.meta.env.DEV || !CLARITY_ID || typeof window === "undefined")
		return;
	if (document.querySelector(`script[src$="/tag/${CLARITY_ID}"]`)) return;

	// Command queue: calls made before the tag loads are replayed by Clarity.
	window.clarity =
		window.clarity ||
		((...args: unknown[]) => {
			// biome-ignore lint/style/noNonNullAssertion: assigned right above
			const fn = window.clarity!;
			fn.q = fn.q || [];
			fn.q.push(args);
		});

	const script = document.createElement("script");
	script.async = true;
	script.src = `https://www.clarity.ms/tag/${CLARITY_ID}`;
	const first = document.getElementsByTagName("script")[0];
	if (first?.parentNode) first.parentNode.insertBefore(script, first);
	else document.head.appendChild(script);
}
