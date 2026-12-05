<script lang="ts">
	import Icon from './Icon.svelte';

	let { class: className }: { class?: string } = $props();
</script>

<Icon class={className} strokeWidth={1.8}>
	<rect x="3" y="4" width="18" height="6.5" rx="1.5" />
	<rect x="3" y="13.5" width="18" height="6.5" rx="1.5" />
	<circle cx="7" cy="7.25" r="0.8" fill="currentColor" />
	<circle cx="7" cy="16.75" r="0.8" fill="currentColor" />
	<path d="M11 7.25h6M11 16.75h6" />
</Icon>
