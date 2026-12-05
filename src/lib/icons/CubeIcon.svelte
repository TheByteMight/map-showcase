<script lang="ts">
	import Icon from './Icon.svelte';

	let { class: className }: { class?: string } = $props();
</script>

<Icon class={className} strokeWidth={1.8}>
	<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3Z" />
	<path d="M12 12l8-4.5M12 12v9M12 12L4 7.5" />
</Icon>
