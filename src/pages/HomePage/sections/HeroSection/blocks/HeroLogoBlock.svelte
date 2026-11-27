<script lang="ts">
	import logo from '#lib/assets/logo_BM.jpg';
	import { TEAM_NAME } from '#lib/config.js';
</script>

<!-- Logo on a blueprint grid with corner "circuit" marks. -->
<div
	class="relative flex aspect-square w-full max-w-md items-center justify-center overflow-hidden rounded-box border border-base-300 bg-base-200 bg-grid p-6 lg:max-w-none"
>
	<span class="absolute top-3 left-3 size-3 border-t-2 border-l-2 border-base-content"></span>
	<span class="absolute top-3 right-3 size-3 border-t-2 border-r-2 border-base-content"></span>
	<span class="absolute bottom-3 left-3 size-3 border-b-2 border-l-2 border-base-content"></span>
	<span class="absolute right-3 bottom-3 size-3 border-r-2 border-b-2 border-base-content"></span>
	<span class="absolute bottom-3 left-1/2 -translate-x-1/2 bg-base-200 px-2 font-mono text-xs text-base-content/50">
		v1.0.0
	</span>
	<img src={logo} alt={`Логотип ${TEAM_NAME}`} class="w-full mix-blend-multiply" />
</div>
