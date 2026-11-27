<script lang="ts">
	import type { Tech } from '#lib/content.js';

	let { tech, onclose }: { tech: Tech | null; onclose: () => void } = $props();

	let dialog: HTMLDialogElement | undefined = $state();

	$effect(() => {
		if (!dialog) return;
		if (tech && !dialog.open) dialog.showModal();
		else if (!tech && dialog.open) dialog.close();
	});
</script>

<dialog bind:this={dialog} class="modal modal-bottom sm:modal-middle" {onclose}>
	<div class="modal-box rounded-xl border border-base-300 transition-all duration-200 ease-out motion-reduce:transition-none">
		{#if tech}
			<span class="badge badge-outline rounded-md font-mono">{tech.role}</span>
			<h3 class="mt-3 text-2xl">{tech.name}</h3>
			<p class="py-4 leading-relaxed text-base-content/70">{tech.why}</p>
		{/if}
		<div class="modal-action">
			<form method="dialog"><button class="btn rounded-xl">Закрити</button></form>
		</div>
	</div>
	<form method="dialog" class="modal-backdrop"><button aria-label="Закрити">close</button></form>
</dialog>
