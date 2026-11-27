<script lang="ts">
	import AnalogReferenceBlock from './blocks/AnalogReferenceBlock.svelte';
	import FeaturesGridBlock from './blocks/FeaturesGridBlock.svelte';
</script>

<section id="how-it-works" class="flex min-h-svh flex-col justify-center scroll-mt-16 border-t border-base-300 py-16 sm:py-24">
	<div class="mx-auto w-full flex max-w-6xl flex-col gap-10 px-4">
		<div>
			<h2 class="text-3xl sm:text-4xl">Як це працює</h2>
			<p class="mt-3 max-w-2xl leading-relaxed text-base-content/70">
				Три ключові можливості, які перетворюють складний корпус на зрозумілу карту.
			</p>
		</div>
		<FeaturesGridBlock />
		<AnalogReferenceBlock />
	</div>
</section>
