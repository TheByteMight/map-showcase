<script lang="ts">
	import ArrowUpRightIcon from '#lib/icons/ArrowUpRightIcon.svelte';
	import './ArchNodeCardBlock.css';
	import type { ArchNode } from '#lib/content.js';
	import ArchNodeIconBlock from './ArchNodeIconBlock.svelte';

	let { node, onselect }: { node: ArchNode; onselect: (node: ArchNode) => void } = $props();
</script>

<button
	type="button"
	class="arch-node-btn {node.external ? 'arch-node-btn-external' : 'arch-node-btn-internal'}"
	onclick={() => onselect(node)}
	aria-haspopup="dialog"
	aria-label={`${node.title}: переглянути деталі`}
>
	<div class="arch-node-top">
		<span
			class="arch-node-icon-wrapper {node.external
				? 'arch-node-icon-external'
				: 'arch-node-icon-internal'}"
		>
			<ArchNodeIconBlock kind={node.id} class="arch-node-icon" />
		</span>
		<!-- Click affordance -->
		<ArrowUpRightIcon class="arch-node-hint" />
	</div>

	<span class="arch-node-title">{node.title}</span>

	<span
		class="arch-node-badge {node.external
			? 'arch-node-badge-external'
			: 'arch-node-badge-internal'}"
	>
		{node.platform}
	</span>
</button>
