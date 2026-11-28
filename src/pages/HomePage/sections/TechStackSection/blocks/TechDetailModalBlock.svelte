<script lang="ts">
	import './TechDetailModalBlock.css';
	import type { Tech } from '#lib/content.js';

	let { tech, onclose }: { tech: Tech | null; onclose: () => void } = $props();

	let dialog: HTMLDialogElement | undefined = $state();

	$effect(() => {
		if (!dialog) return;
		if (tech && !dialog.open) dialog.showModal();
		else if (!tech && dialog.open) dialog.close();
	});
</script>

<dialog bind:this={dialog} class="tech-modal" {onclose}>
	<div class="tech-modal-box">
		{#if tech}
			<span class="tech-modal-badge">{tech.role}</span>
			<h3 class="tech-modal-title">{tech.name}</h3>
			<p class="tech-modal-why">{tech.why}</p>
		{/if}
		<div class="tech-modal-action">
			<form method="dialog"><button class="tech-modal-close-btn">Закрити</button></form>
		</div>
	</div>
	<form method="dialog" class="tech-modal-backdrop"><button aria-label="Закрити">close</button></form>
</dialog>
