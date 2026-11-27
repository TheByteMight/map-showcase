<script lang="ts">
	import type { Tech } from '#lib/content.js';

	let { items, onselect }: { items: Tech[]; onselect: (tech: Tech) => void } = $props();
</script>

<!-- Mobile: horizontal scroll with snap. sm+: wrapping flex. -->
<ul class="-mx-4 flex snap-x gap-3 overflow-x-auto px-4 pb-2 sm:mx-0 sm:flex-wrap sm:justify-center sm:overflow-visible sm:px-0 max-sm:[&>li:first-child]:ml-auto max-sm:[&>li:last-child]:mr-auto">
	{#each items as tech (tech.name)}
		<li class="shrink-0 snap-start">
			<button
				type="button"
				class="btn h-auto flex-nowrap gap-3 border-base-300 bg-base-100 px-4 py-3 font-mono font-medium hover:border-primary"
				onclick={() => onselect(tech)}
				aria-haspopup="dialog"
			>
				{#if tech.logo}
					<img
						src={tech.logo}
						alt=""
						class="size-9 rounded-field object-contain"
						loading="lazy"
												height="36"
					/>
				{:else}
					<span class="grid size-9 place-items-center rounded-field bg-neutral text-sm text-neutral-content">
						{tech.short}
					</span>
				{/if}
				{tech.name}
			</button>
		</li>
	{/each}
</ul>
