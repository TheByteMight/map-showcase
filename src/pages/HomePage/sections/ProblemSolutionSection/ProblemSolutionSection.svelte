<script lang="ts">
	import './ProblemSolutionSection.css';
	import { reveal } from '#lib/actions/reveal.js';
	import CircuitAccent from '#lib/components/CircuitAccent.svelte';
	import MapDiffBlock from './blocks/MapDiffBlock.svelte';
	import ProblemCardsBlock from './blocks/ProblemCardsBlock.svelte';
</script>

<section id="problem" class="problem-solution-root">
	<CircuitAccent position="top-right" />
	<div class="problem-solution-container">
		<div class="problem-solution-header">
			<h2 class="problem-solution-title">Проблема та рішення</h2>
			<p class="problem-solution-desc">
				Від паперових схем і блукань коридорами — до швидкої цифрової навігації.
			</p>
		</div>

		<!-- Interactive diff placed first, full width -->
		<div class="problem-solution-diff-wrapper" use:reveal>
			<MapDiffBlock />
		</div>

		<!-- 3 Cards placed below the diff -->
		<div class="problem-solution-cards-wrapper" use:reveal={{ delay: 150 }}>
			<ProblemCardsBlock />
		</div>
	</div>
</section>
