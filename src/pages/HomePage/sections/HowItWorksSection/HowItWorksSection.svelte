<script lang="ts">
	import CircuitAccent from '#lib/components/CircuitAccent.svelte';
	import AnalogLinkBlock from './blocks/AnalogLinkBlock.svelte';
	import FeaturesGridBlock from './blocks/FeaturesGridBlock.svelte';
</script>

<section id="how-it-works" class="relative flex min-h-[50svh] flex-col justify-center overflow-hidden scroll-mt-16 border-t border-base-300 py-16 sm:py-24">
	<CircuitAccent position="bottom-left" />
	<div class="relative z-10 mx-auto flex w-full max-w-6xl flex-col gap-10 px-4">
		<div>
			<h2 class="text-3xl sm:text-4xl">Як це працює</h2>
			<p class="mt-3 max-w-2xl leading-relaxed text-base-content/70">
				Три ключові можливості, які перетворюють складний корпус на зрозумілу карту.
			</p>
		</div>
		<FeaturesGridBlock />
		<AnalogLinkBlock />
	</div>
</section>
