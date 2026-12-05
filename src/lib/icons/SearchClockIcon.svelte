<script lang="ts">
	import Icon from './Icon.svelte';

	let { class: className }: { class?: string } = $props();
</script>

<Icon class={className}>
	<circle cx="11" cy="11" r="7.5" />
	<path d="m21 21-4.35-4.35" />
	<path d="M11 7.5v3.5l2.5 1.5" />
</Icon>
