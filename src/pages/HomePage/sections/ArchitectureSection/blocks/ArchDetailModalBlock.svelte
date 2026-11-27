<script lang="ts">
	import type { ArchNode } from '#lib/content.js';
	import ArchNodeIconBlock from './ArchNodeIconBlock.svelte';

	let { node, onclose }: { node: ArchNode | null; onclose: () => void } = $props();

	let dialog: HTMLDialogElement | undefined = $state();

	$effect(() => {
		if (!dialog) return;
		if (node && !dialog.open) dialog.showModal();
		else if (!node && dialog.open) dialog.close();
	});
</script>

<dialog bind:this={dialog} class="modal modal-bottom sm:modal-middle" {onclose}>
	<div class="modal-box rounded-xl border border-base-300 transition-all duration-200 ease-out motion-reduce:transition-none">
		{#if node}
			<div class="flex items-start gap-3.5">
				<span
					class="grid size-11 shrink-0 place-items-center rounded-lg {node.external
						? 'border border-dashed border-zinc-400 bg-base-200 text-base-content/80'
						: 'bg-primary/10 text-primary'}"
				>
					<ArchNodeIconBlock kind={node.id} class="size-6" />
				</span>
				<div class="min-w-0">
					<span
						class="badge badge-sm rounded-md font-mono {node.external
							? 'badge-outline border-zinc-400'
							: 'badge-neutral'}"
					>
						{node.modalPlatform}
					</span>
					<h3 class="mt-2 text-xl sm:text-2xl">{node.title}</h3>
				</div>
			</div>

			<p class="py-4 leading-relaxed text-base-content/75">{node.description}</p>

			<ul class="flex flex-wrap gap-2">
				{#each node.tags as tag (tag)}
					<li class="badge badge-outline rounded-md font-mono text-xs">{tag}</li>
				{/each}
			</ul>
		{/if}
		<div class="modal-action">
			<form method="dialog"><button class="btn rounded-xl">Закрити</button></form>
		</div>
	</div>
	<form method="dialog" class="modal-backdrop"><button aria-label="Закрити">close</button></form>
</dialog>
