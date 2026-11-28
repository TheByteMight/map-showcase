<script lang="ts">
	import './ProblemSolutionSection.css';
	import { reveal } from '#lib/actions/reveal.js';
	import CircuitAccent from '#lib/components/CircuitAccent.svelte';
	import MapDiffBlock from './blocks/MapDiffBlock.svelte';
	import ProblemQuoteBlock from './blocks/ProblemQuoteBlock.svelte';
</script>

<section id="problem" class="problem-solution-root">
	<CircuitAccent position="top-right" />
	<div class="problem-solution-container">
		<h2 class="problem-solution-title">Проблема та рішення</h2>
		<div class="problem-solution-grid">
			<div class="problem-solution-reveal-item" use:reveal>
				<ProblemQuoteBlock />
			</div>
			<div class="problem-solution-reveal-item" use:reveal={{ delay: 150 }}>
				<MapDiffBlock />
			</div>
		</div>
	</div>
</section>
