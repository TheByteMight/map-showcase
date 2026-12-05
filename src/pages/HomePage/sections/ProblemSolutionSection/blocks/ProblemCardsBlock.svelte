<script lang="ts">
	import SignpostIcon from '#lib/icons/SignpostIcon.svelte';
	import SearchClockIcon from '#lib/icons/SearchClockIcon.svelte';
	import MapIcon from '#lib/icons/MapIcon.svelte';
	import './ProblemCardsBlock.css';
	import { PROBLEM_CARDS } from '#lib/content.js';
</script>

<ul class="problem-cards-grid">
	{#each PROBLEM_CARDS as card (card.id)}
		<li
			class="problem-card {card.kind === 'solution'
				? 'problem-card-solution'
				: 'problem-card-neutral'}"
		>
			<div class="problem-card-body">
				<div class="problem-card-icon-wrap">
					{#if card.id === 'navigation'}
						<!-- Signpost: confusing signs and physical navigation -->
						<SignpostIcon class="problem-card-icon problem-card-icon-neutral" />
					{:else if card.id === 'time'}
						<!-- Search + clock: lost time searching for rooms -->
						<SearchClockIcon class="problem-card-icon problem-card-icon-neutral" />
					{:else}
						<!-- Digital map: interactive smartphone route solution -->
						<MapIcon class="problem-card-icon problem-card-icon-solution" />
					{/if}
				</div>

				<h3
					class="problem-card-title {card.kind === 'solution'
						? 'problem-card-title-solution'
						: ''}"
				>
					{card.title}
				</h3>
				<p class="problem-card-text">{card.text}</p>
			</div>
		</li>
	{/each}
</ul>
