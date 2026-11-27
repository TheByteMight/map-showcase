<script lang="ts">
	import { reveal } from '#lib/actions/reveal.js';
	import CircuitAccent from '#lib/components/CircuitAccent.svelte';
	import MapDiffBlock from './blocks/MapDiffBlock.svelte';
	import ProblemQuoteBlock from './blocks/ProblemQuoteBlock.svelte';
</script>

<section id="problem" class="relative flex min-h-svh flex-col justify-center overflow-hidden scroll-mt-16 border-t border-base-300 py-16 sm:py-24">
	<CircuitAccent position="top-right" />
	<div class="relative z-10 mx-auto w-full max-w-6xl px-4">
		<h2 class="mb-10 text-3xl sm:text-4xl">Проблема та рішення</h2>
		<div class="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
			<div class="reveal-on-scroll motion-reduce:transition-none motion-reduce:transform-none" use:reveal>
				<ProblemQuoteBlock />
			</div>
			<div
				class="reveal-on-scroll motion-reduce:transition-none motion-reduce:transform-none"
				use:reveal={{ delay: 150 }}
			>
				<MapDiffBlock />
			</div>
		</div>
	</div>
</section>
