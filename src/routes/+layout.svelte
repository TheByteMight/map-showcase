<script lang="ts">
import favicon from "#lib/assets/favicon.svg";
import type { LayoutProps } from "./$types";
import "./layout.css";

let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<title>Campus Map</title>
</svelte:head>

{@render children()}
