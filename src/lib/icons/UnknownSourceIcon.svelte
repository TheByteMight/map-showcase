<script lang="ts">
	import Icon from './Icon.svelte';

	let { class: className }: { class?: string } = $props();
</script>

<Icon class={className} strokeWidth={1.8}>
	<circle cx="12" cy="12" r="9" stroke-dasharray="3 2.5" />
	<path d="M9.5 9.25a2.6 2.6 0 0 1 5.05.9c0 1.65-2.55 2.1-2.55 3.6" />
	<circle cx="12" cy="17" r="0.8" fill="currentColor" />
</Icon>
