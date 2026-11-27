import type { Action } from "svelte/action";

export type RevealOptions = {
	/** Stagger delay in milliseconds (e.g. 75, 100, 150, 200, 225, 300). */
	delay?: number;
	/** IntersectionObserver visibility threshold (default: 0.15). */
	threshold?: number;
};

/**
 * Lightweight IntersectionObserver scroll-reveal action (triggers once).
 * Pairs with the `.reveal-on-scroll` CSS classes and respects `prefers-reduced-motion`.
 */
export const reveal: Action<HTMLElement, RevealOptions | undefined> = (
	node,
	options = {},
) => {
	const delay = options?.delay ?? 0;
	const threshold = options?.threshold ?? 0.15;

	node.classList.add("reveal-on-scroll");
	if (delay > 0) {
		node.style.transitionDelay = `${delay}ms`;
	}

	const prefersReducedMotion =
		typeof window !== "undefined" &&
		window.matchMedia("(prefers-reduced-motion: reduce)").matches;

	if (prefersReducedMotion || typeof IntersectionObserver === "undefined") {
		node.dataset.revealed = "true";
		return {};
	}

	const observer = new IntersectionObserver(
		(entries) => {
			for (const entry of entries) {
				if (entry.isIntersecting) {
					node.dataset.revealed = "true";
					observer.unobserve(node);
				}
			}
		},
		{ threshold },
	);

	observer.observe(node);

	return {
		destroy() {
			observer.disconnect();
		},
	};
};
