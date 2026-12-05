<script lang="ts">
	import ArrowUpRightIcon from '#lib/icons/ArrowUpRightIcon.svelte';
	import './TechHorizontalListBlock.css';
	import { reveal } from '#lib/actions/reveal.js';
	import type { Tech } from '#lib/content.js';

	let { items, onselect }: { items: Tech[]; onselect: (tech: Tech) => void } = $props();
</script>

<!-- 2 columns on mobile, 4 on sm+. Flex-wrap keeps incomplete last row centered (4 + 3). -->
<ul
	class="tech-list"
	use:reveal={{ delay: 100 }}
>
	{#each items as tech (tech.name)}
		<li class="tech-item">
			<button
				type="button"
				class="tech-btn"
				onclick={() => onselect(tech)}
				aria-haspopup="dialog"
				aria-label={`${tech.name}: детальніше`}
			>
				<!-- click affordance -->
				<ArrowUpRightIcon class="tech-btn-hint" />
				{#if tech.logo}
					<img
						src={tech.logo}
						alt=""
						class="tech-logo-img"
						loading="lazy"
						height="40"
					/>
				{:else}
					<span class="tech-logo-fallback">
						{tech.short}
					</span>
				{/if}
				<span class="tech-name">{tech.name}</span>
			</button>
		</li>
	{/each}
</ul>
