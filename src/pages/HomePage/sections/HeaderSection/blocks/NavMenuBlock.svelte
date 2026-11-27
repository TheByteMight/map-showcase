<script lang="ts">
	import { NAV_LINKS } from '#lib/content.js';

	let { variant }: { variant: 'desktop' | 'mobile' } = $props();
</script>

{#if variant === 'desktop'}
	<ul class="menu menu-horizontal gap-1 px-1">
		{#each NAV_LINKS as link (link.id)}
			<li><a href={`#${link.id}`}>{link.label}</a></li>
		{/each}
	</ul>
{:else}
	<div class="dropdown dropdown-end">
		<button type="button" class="btn btn-ghost btn-square rounded-xl" aria-label="Відкрити меню">
			<svg
				class="size-5"
				viewBox="0 0 24 24"
				fill="none"
				stroke="currentColor"
				stroke-width="2"
				stroke-linecap="round"
				aria-hidden="true"
			>
				<path d="M4 6h16M4 12h16M4 18h16" />
			</svg>
		</button>
		<ul
			class="menu dropdown-content z-10 mt-3 w-56 rounded-xl border border-base-300 bg-base-100 p-2 shadow-sm"
		>
			{#each NAV_LINKS as link (link.id)}
				<li><a href={`#${link.id}`}>{link.label}</a></li>
			{/each}
		</ul>
	</div>
{/if}
