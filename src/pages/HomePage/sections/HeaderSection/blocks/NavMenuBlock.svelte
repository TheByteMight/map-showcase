<script lang="ts">
	import './NavMenuBlock.css';
	import { NAV_LINKS } from '#lib/content.js';

	let { variant }: { variant: 'desktop' | 'mobile' } = $props();
</script>

{#if variant === 'desktop'}
	<ul class="nav-desktop-menu">
		{#each NAV_LINKS as link (link.id)}
			<li><a href={`#${link.id}`}>{link.label}</a></li>
		{/each}
	</ul>
{:else}
	<div class="nav-dropdown">
		<button type="button" class="nav-dropdown-btn" aria-label="Відкрити меню">
			<svg
				class="nav-dropdown-icon"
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
		<ul class="nav-dropdown-menu dropdown-content">
			{#each NAV_LINKS as link (link.id)}
				<li><a href={`#${link.id}`}>{link.label}</a></li>
			{/each}
		</ul>
	</div>
{/if}
