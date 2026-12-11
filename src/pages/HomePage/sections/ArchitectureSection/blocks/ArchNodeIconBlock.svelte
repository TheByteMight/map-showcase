<script lang="ts">
	import './ArchNodeIconBlock.css';
	import BrowserIcon from '#lib/icons/BrowserIcon.svelte';
	import CubeIcon from '#lib/icons/CubeIcon.svelte';
	import DatabaseIcon from '#lib/icons/DatabaseIcon.svelte';
	import ServerIcon from '#lib/icons/ServerIcon.svelte';
	import SparklesIcon from '#lib/icons/SparklesIcon.svelte';
	import SyncIcon from '#lib/icons/SyncIcon.svelte';
	import UnknownSourceIcon from '#lib/icons/UnknownSourceIcon.svelte';
	import type { ArchNodeId } from '#lib/content.js';

	type IconKind = ArchNodeId | 'storage-d1' | 'storage-r2';

	let { kind, class: className = 'arch-node-icon-default' }: { kind: IconKind; class?: string } = $props();
</script>

{#if kind === 'frontend'}
	<BrowserIcon class={className} />
{:else if kind === 'core-api'}
	<ServerIcon class={className} />
{:else if kind === 'sync-worker'}
	<SyncIcon class={className} />
{:else if kind === 'ai-worker'}
	<SparklesIcon class={className} />
{:else if kind === 'university-source'}
	<UnknownSourceIcon class={className} />
{:else if kind === 'storage-d1'}
	<DatabaseIcon class={className} />
{:else}
	<CubeIcon class={className} />
{/if}
