<script lang="ts">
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
						<svg
							class="problem-card-icon problem-card-icon-neutral"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							stroke-width="2"
							stroke-linecap="round"
							stroke-linejoin="round"
							aria-hidden="true"
						>
							<path d="M12 3v18" />
							<path d="M12 6h6l2 2-2 2h-6" />
							<path d="M12 13H6l-2 2 2 2h6" />
						</svg>
					{:else if card.id === 'time'}
						<!-- Search + clock: lost time searching for rooms -->
						<svg
							class="problem-card-icon problem-card-icon-neutral"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							stroke-width="2"
							stroke-linecap="round"
							stroke-linejoin="round"
							aria-hidden="true"
						>
							<circle cx="11" cy="11" r="7.5" />
							<path d="m21 21-4.35-4.35" />
							<path d="M11 7.5v3.5l2.5 1.5" />
						</svg>
					{:else}
						<!-- Digital map: interactive smartphone route solution -->
						<svg
							class="problem-card-icon problem-card-icon-solution"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							stroke-width="2"
							stroke-linecap="round"
							stroke-linejoin="round"
							aria-hidden="true"
						>
							<polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21" />
							<line x1="9" y1="3" x2="9" y2="18" />
							<line x1="15" y1="6" x2="15" y2="21" />
						</svg>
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
