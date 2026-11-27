<script lang="ts">
	import type { Tech } from '#lib/content.js';

	let { items, onselect }: { items: Tech[]; onselect: (tech: Tech) => void } = $props();
</script>

<!-- 2 columns on mobile, 4 on sm+. Flex-wrap keeps incomplete last row centered (4 + 3). -->
<ul class="flex flex-wrap justify-center gap-3">
	{#each items as tech (tech.name)}
		<li class="w-[calc(50%-0.375rem)] sm:w-[calc(25%-0.5625rem)]">
			<button
				type="button"
				class="btn relative h-auto w-full flex-col gap-3 rounded-xl border-base-300 bg-base-100 px-3 py-5 font-mono font-medium hover:border-primary"
				onclick={() => onselect(tech)}
				aria-haspopup="dialog"
				aria-label={`${tech.name}: детальніше`}
			>
				<!-- click affordance -->
				<svg
					class="absolute top-2 right-2 size-4 text-base-content/40"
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
						class="size-10 rounded-lg object-contain"
						loading="lazy"
						height="40"
					/>
				{:else}
					<span
						class="grid size-10 place-items-center rounded-lg bg-neutral text-sm text-neutral-content"
					>
						{tech.short}
					</span>
				{/if}
				<span class="text-center text-sm">{tech.name}</span>
			</button>
		</li>
	{/each}
</ul>
