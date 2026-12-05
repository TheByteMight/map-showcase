<script lang="ts">
	import Icon from './Icon.svelte';

	let { class: className }: { class?: string } = $props();
</script>

<Icon class={className}>
	<circle cx="12" cy="12" r="10" />
	<path d="M14.83 14.83a4 4 0 1 1 0-5.66" />
</Icon>
