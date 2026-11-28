<script lang="ts">
	import './TechStackSection.css';
	import CircuitAccent from '#lib/components/CircuitAccent.svelte';
	import { TECH_STACK, type Tech } from '#lib/content.js';
	import TechDetailModalBlock from './blocks/TechDetailModalBlock.svelte';
	import TechHorizontalListBlock from './blocks/TechHorizontalListBlock.svelte';

	let selected: Tech | null = $state(null);
</script>

<section id="stack" class="tech-stack-root">
	<CircuitAccent position="top-right" />
	<div class="tech-stack-container">
		<div class="tech-stack-header">
			<h2 class="tech-stack-title">Стек технологій</h2>
			<p class="tech-stack-desc">
				Натисніть на технологію, щоб дізнатися, чому ми її обрали.
			</p>
		</div>
		<TechHorizontalListBlock items={TECH_STACK} onselect={(tech) => (selected = tech)} />
	</div>
	<TechDetailModalBlock tech={selected} onclose={() => (selected = null)} />
</section>
