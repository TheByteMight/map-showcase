<script lang="ts">
	import { reveal } from '#lib/actions/reveal.js';
	import CircuitDecorationBlock from './blocks/CircuitDecorationBlock.svelte';
	import CtaContentBlock from './blocks/CtaContentBlock.svelte';
</script>

<section id="contact" class="scroll-mt-16 py-16 sm:py-20">
	<div class="mx-auto max-w-6xl px-4">
		<div
			class="reveal-on-scroll relative overflow-hidden rounded-2xl border border-base-300 bg-[#09090B] px-6 py-16 text-center text-white motion-reduce:transform-none motion-reduce:transition-none md:py-20"
			use:reveal
		>
			<CircuitDecorationBlock side="left" />
			<CircuitDecorationBlock side="right" />
			<CtaContentBlock />
		</div>
	</div>
</section>
