<script lang="ts">
	import Icon from './Icon.svelte';

	let { class: className }: { class?: string } = $props();
</script>

<Icon class={className} filled>
	<circle cx="12" cy="8" r="4" />
	<path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8H4Z" />
</Icon>
