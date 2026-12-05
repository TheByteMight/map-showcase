<script lang="ts">
	import MenuIcon from '#lib/icons/MenuIcon.svelte';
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
			<MenuIcon class="nav-dropdown-icon" />
		</button>
		<ul class="nav-dropdown-menu dropdown-content">
			{#each NAV_LINKS as link (link.id)}
				<li><a href={`#${link.id}`}>{link.label}</a></li>
			{/each}
		</ul>
	</div>
{/if}
