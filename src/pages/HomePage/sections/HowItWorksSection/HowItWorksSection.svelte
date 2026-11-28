<script lang="ts">
	import './HowItWorksSection.css';
	import CircuitAccent from '#lib/components/CircuitAccent.svelte';
	import AnalogLinkBlock from './blocks/AnalogLinkBlock.svelte';
	import FeaturesGridBlock from './blocks/FeaturesGridBlock.svelte';
</script>

<section id="how-it-works" class="how-it-works-root">
	<CircuitAccent position="bottom-left" />
	<div class="how-it-works-container">
		<div class="how-it-works-header">
			<h2 class="how-it-works-title">Як це працює</h2>
			<p class="how-it-works-desc">
				Три ключові можливості, які перетворюють складний корпус на зрозумілу карту.
			</p>
		</div>
		<FeaturesGridBlock />
		<AnalogLinkBlock />
	</div>
</section>
