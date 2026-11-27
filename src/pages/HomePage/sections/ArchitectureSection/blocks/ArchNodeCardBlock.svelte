<script lang="ts">
	import type { ArchNode } from '#lib/content.js';
	import ArchNodeIconBlock from './ArchNodeIconBlock.svelte';

	let { node, onselect }: { node: ArchNode; onselect: (node: ArchNode) => void } = $props();
</script>

<button
	type="button"
	class="group relative flex w-full cursor-pointer flex-col items-start gap-2.5 rounded-xl border p-4 text-left transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-primary hover:shadow-sm active:scale-[0.98] motion-reduce:transform-none motion-reduce:transition-none {node.external
		? 'border-dashed border-zinc-400 bg-base-200/50'
		: 'border-base-300 bg-base-100'}"
	onclick={() => onselect(node)}
	aria-haspopup="dialog"
	aria-label={`${node.title}: переглянути деталі`}
>
	<div class="flex w-full items-start justify-between gap-2">
		<span
			class="grid size-9 shrink-0 place-items-center rounded-lg {node.external
				? 'border border-dashed border-zinc-400 bg-base-100 text-base-content/70'
				: 'bg-base-200 text-base-content group-hover:bg-primary/10 group-hover:text-primary'} transition-colors"
		>
			<ArchNodeIconBlock kind={node.id} class="size-5" />
		</span>
		<!-- Click affordance -->
		<svg
			class="size-4 shrink-0 text-base-content/40 transition-colors group-hover:text-primary"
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
	</div>

	<span class="font-display text-sm leading-snug font-bold sm:text-base">{node.title}</span>

	<span
		class="badge badge-sm rounded-md font-mono text-[11px] {node.external
			? 'badge-outline border-zinc-400 text-base-content/75'
			: 'badge-neutral'}"
	>
		{node.platform}
	</span>
</button>
