<script lang="ts">
import type { LayoutProps } from "./$types";
import "./layout.css";

let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href="/favicon.png" type="image/png" />
	<title>Campus Map — віртуальна навігаційна мапа | ByteMight</title>
	<meta
		name="description"
		content="Open source віртуальна навігаційна мапа закладу освіти: пошук аудиторій і побудова маршрутів."
	/>
</svelte:head>

{@render children()}
