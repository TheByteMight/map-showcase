<script lang="ts">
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
				<svg
					class="tech-btn-hint"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="2"
					stroke-linecap="round"
					stroke-linejoin="round"
					aria-hidden="true"
				>
					<path d="M7 17 17 7M8 7h9v9" />
				</svg>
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
