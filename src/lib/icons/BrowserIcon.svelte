<script lang="ts">
	import Icon from './Icon.svelte';

	let { class: className }: { class?: string } = $props();
</script>

<Icon class={className} strokeWidth={1.8}>
	<rect x="3" y="4" width="18" height="16" rx="2.5" />
	<path d="M3 9h18" />
	<path d="M9 14.5l2.5-2 2.5 2 3-3" />
	<circle cx="6.5" cy="6.5" r="0.6" fill="currentColor" />
	<circle cx="9.5" cy="6.5" r="0.6" fill="currentColor" />
</Icon>
