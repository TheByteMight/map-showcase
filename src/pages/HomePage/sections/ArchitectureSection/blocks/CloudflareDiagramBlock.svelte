<script lang="ts">
	import { ARCH_NODES } from '#lib/content.js';
</script>

<!-- Three Cloudflare nodes. Vertical stack on mobile, horizontal row on lg+. -->
<div class="flex flex-col items-stretch lg:flex-row">
	{#each ARCH_NODES as node, i (node.title)}
		<article class="card flex-1 border border-base-300 bg-base-100">
			<div class="card-body gap-3">
				<span class="badge badge-neutral font-mono">{node.platform}</span>
				<h3 class="card-title text-xl">{node.title}</h3>
				<p class="leading-relaxed text-base-content/70">{node.text}</p>
				<ul class="mt-auto flex flex-wrap gap-2 pt-2">
					{#each node.tags as tag (tag)}
						<li class="badge badge-outline font-mono text-xs">{tag}</li>
					{/each}
				</ul>
			</div>
		</article>

		{#if i < ARCH_NODES.length - 1}
			<div class="flex items-center justify-center text-primary" aria-hidden="true">
				<!-- vertical connector (mobile) -->
				<svg class="h-12 w-8 lg:hidden" viewBox="0 0 32 48" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
					<path d="M16 0v40" stroke-dasharray="4 4" />
					<path d="M9 34l7 8 7-8" />
					<circle cx="16" cy="4" r="3" fill="currentColor" />
				</svg>
				<!-- horizontal connector (desktop) -->
				<svg class="hidden h-8 w-14 lg:block" viewBox="0 0 56 32" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
					<path d="M0 16h48" stroke-dasharray="4 4" />
					<path d="M42 9l8 7-8 7" />
					<circle cx="4" cy="16" r="3" fill="currentColor" />
				</svg>
			</div>
		{/if}
	{/each}
</div>
