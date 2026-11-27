<script lang="ts">
	import CircuitAccent from '#lib/components/CircuitAccent.svelte';
	import { TECH_STACK, type Tech } from '#lib/content.js';
	import TechDetailModalBlock from './blocks/TechDetailModalBlock.svelte';
	import TechHorizontalListBlock from './blocks/TechHorizontalListBlock.svelte';

	let selected: Tech | null = $state(null);
</script>

<section id="stack" class="relative flex min-h-[50svh] flex-col justify-center overflow-hidden scroll-mt-16 border-t border-base-300 bg-base-200 py-16 sm:py-24">
	<CircuitAccent position="top-right" />
	<div class="relative z-10 mx-auto flex w-full max-w-6xl flex-col gap-8 px-4">
		<div>
			<h2 class="text-3xl sm:text-4xl">Стек технологій</h2>
			<p class="mt-3 max-w-2xl leading-relaxed text-base-content/70">
				Натисніть на технологію, щоб дізнатися, чому ми її обрали.
			</p>
		</div>
		<TechHorizontalListBlock items={TECH_STACK} onselect={(tech) => (selected = tech)} />
	</div>
	<TechDetailModalBlock tech={selected} onclose={() => (selected = null)} />
</section>
