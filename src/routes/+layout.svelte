<script lang="ts">
import type { LayoutProps } from "./$types";
import "./layout.css";
import { onMount } from "svelte";
import { initClarity } from "#lib/analytics/clarity.js";

let { children }: LayoutProps = $props();

onMount(initClarity);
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
