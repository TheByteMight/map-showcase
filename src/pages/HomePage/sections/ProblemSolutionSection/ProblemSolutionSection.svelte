<script lang="ts">
	import MapDiffBlock from './blocks/MapDiffBlock.svelte';
	import ProblemQuoteBlock from './blocks/ProblemQuoteBlock.svelte';
</script>

<section id="problem" class="flex min-h-svh flex-col justify-center scroll-mt-16 border-t border-base-300 py-16 sm:py-24">
	<div class="mx-auto w-full max-w-6xl px-4">
		<h2 class="mb-10 text-3xl sm:text-4xl">Проблема та рішення</h2>
		<div class="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
			<ProblemQuoteBlock />
			<MapDiffBlock />
		</div>
	</div>
</section>
