<script lang="ts">
	import './ArchNodeIconBlock.css';
	import type { ArchNodeId } from '#lib/content.js';

	type IconKind = ArchNodeId | 'storage-d1' | 'storage-r2';

	let { kind, class: className = 'arch-node-icon-default' }: { kind: IconKind; class?: string } = $props();
</script>

{#if kind === 'frontend'}
	<!-- Browser / interactive map icon -->
	<svg
		class={className}
		viewBox="0 0 24 24"
		fill="none"
		stroke="currentColor"
		stroke-width="1.8"
		stroke-linecap="round"
		stroke-linejoin="round"
		aria-hidden="true"
	>
		<rect x="3" y="4" width="18" height="16" rx="2.5" />
		<path d="M3 9h18" />
		<path d="M9 14.5l2.5-2 2.5 2 3-3" />
		<circle cx="6.5" cy="6.5" r="0.6" fill="currentColor" />
		<circle cx="9.5" cy="6.5" r="0.6" fill="currentColor" />
	</svg>
{:else if kind === 'core-api'}
	<!-- Server / API layers icon -->
	<svg
		class={className}
		viewBox="0 0 24 24"
		fill="none"
		stroke="currentColor"
		stroke-width="1.8"
		stroke-linecap="round"
		stroke-linejoin="round"
		aria-hidden="true"
	>
		<rect x="3" y="4" width="18" height="6.5" rx="1.5" />
		<rect x="3" y="13.5" width="18" height="6.5" rx="1.5" />
		<circle cx="7" cy="7.25" r="0.8" fill="currentColor" />
		<circle cx="7" cy="16.75" r="0.8" fill="currentColor" />
		<path d="M11 7.25h6M11 16.75h6" />
	</svg>
{:else if kind === 'ai-worker'}
	<!-- Chat / AI sparkles icon -->
	<svg
		class={className}
		viewBox="0 0 24 24"
		fill="none"
		stroke="currentColor"
		stroke-width="1.8"
		stroke-linecap="round"
		stroke-linejoin="round"
		aria-hidden="true"
	>
		<path
			d="M12 3l1.9 4.6L18.5 9.5l-4.6 1.9L12 16l-1.9-4.6L5.5 9.5l4.6-1.9L12 3Z"
		/>
		<path d="M18.5 15.5l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8.8-2Z" />
	</svg>
{:else if kind === 'university-source'}
	<!-- External plugin / unknown source (?) icon -->
	<svg
		class={className}
		viewBox="0 0 24 24"
		fill="none"
		stroke="currentColor"
		stroke-width="1.8"
		stroke-linecap="round"
		stroke-linejoin="round"
		aria-hidden="true"
	>
		<circle cx="12" cy="12" r="9" stroke-dasharray="3 2.5" />
		<path d="M9.5 9.25a2.6 2.6 0 0 1 5.05.9c0 1.65-2.55 2.1-2.55 3.6" />
		<circle cx="12" cy="17" r="0.8" fill="currentColor" />
	</svg>
{:else if kind === 'storage-d1'}
	<!-- Database cylinder icon -->
	<svg
		class={className}
		viewBox="0 0 24 24"
		fill="none"
		stroke="currentColor"
		stroke-width="1.8"
		stroke-linecap="round"
		stroke-linejoin="round"
		aria-hidden="true"
	>
		<ellipse cx="12" cy="5.5" rx="7.5" ry="2.5" />
		<path d="M4.5 5.5v13c0 1.38 3.36 2.5 7.5 2.5s7.5-1.12 7.5-2.5v-13" />
		<path d="M4.5 12c0 1.38 3.36 2.5 7.5 2.5s7.5-1.12 7.5-2.5" />
	</svg>
{:else}
	<!-- Object storage bucket / cube icon -->
	<svg
		class={className}
		viewBox="0 0 24 24"
		fill="none"
		stroke="currentColor"
		stroke-width="1.8"
		stroke-linecap="round"
		stroke-linejoin="round"
		aria-hidden="true"
	>
		<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3Z" />
		<path d="M12 12l8-4.5M12 12v9M12 12L4 7.5" />
	</svg>
{/if}
