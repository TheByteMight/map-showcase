<script lang="ts">
	import Icon from './Icon.svelte';

	let { class: className }: { class?: string } = $props();
</script>

<Icon class={className} strokeWidth={1.8}>
	<path d="M20 12a8 8 0 0 0-13.66-5.66L4 8.68" />
	<path d="M4 4v4.68h4.68" />
	<path d="M4 12a8 8 0 0 0 13.66 5.66L20 15.32" />
	<path d="M20 20v-4.68h-4.68" />
</Icon>
