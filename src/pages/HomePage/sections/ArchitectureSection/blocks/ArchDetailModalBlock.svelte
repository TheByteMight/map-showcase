<script lang="ts">
	import './ArchDetailModalBlock.css';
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

<dialog bind:this={dialog} class="arch-modal" {onclose}>
	<div class="arch-modal-box">
		{#if node}
			<div class="arch-modal-header">
				<span
					class="arch-modal-icon-wrapper {node.external
						? 'arch-modal-icon-external'
						: 'arch-modal-icon-internal'}"
				>
					<ArchNodeIconBlock kind={node.id} class="arch-modal-icon-svg" />
				</span>
				<div class="arch-modal-header-content">
					<span
						class="arch-modal-platform {node.external
							? 'arch-modal-platform-external'
							: 'arch-modal-platform-internal'}"
					>
						{node.modalPlatform}
					</span>
					<h3 class="arch-modal-title">{node.title}</h3>
				</div>
			</div>

			<p class="arch-modal-desc">{node.description}</p>

			<ul class="arch-modal-tags">
				{#each node.tags as tag (tag)}
					<li class="arch-modal-tag">{tag}</li>
				{/each}
			</ul>
		{/if}
		<div class="arch-modal-action">
			<form method="dialog"><button class="arch-modal-close-btn">Закрити</button></form>
		</div>
	</div>
	<form method="dialog" class="arch-modal-backdrop"><button aria-label="Закрити">close</button></form>
</dialog>
