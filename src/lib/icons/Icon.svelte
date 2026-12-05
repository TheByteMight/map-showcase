<script lang="ts">
	import type { Snippet } from 'svelte';
	import './Icon.css';

	let {
		class: className = 'icon-default',
		filled = false,
		strokeWidth = 2,
		children
	}: { class?: string; filled?: boolean; strokeWidth?: number; children: Snippet } = $props();
</script>

<svg
	class={className}
	viewBox="0 0 24 24"
	fill={filled ? 'currentColor' : 'none'}
	stroke={filled ? undefined : 'currentColor'}
	stroke-width={filled ? undefined : strokeWidth}
	stroke-linecap={filled ? undefined : 'round'}
	stroke-linejoin={filled ? undefined : 'round'}
	aria-hidden="true"
>
	{@render children()}
</svg>
