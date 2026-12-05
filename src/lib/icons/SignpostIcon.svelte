<script lang="ts">
	import Icon from './Icon.svelte';

	let { class: className }: { class?: string } = $props();
</script>

<Icon class={className}>
	<path d="M12 3v18" />
	<path d="M12 6h6l2 2-2 2h-6" />
	<path d="M12 13H6l-2 2 2 2h6" />
</Icon>
