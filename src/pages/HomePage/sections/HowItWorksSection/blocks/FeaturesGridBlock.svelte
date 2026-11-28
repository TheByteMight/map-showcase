<script lang="ts">
	import './FeaturesGridBlock.css';
	import { reveal } from '#lib/actions/reveal.js';
	import { FEATURES } from '#lib/content.js';
</script>

<ul class="features-grid">
	{#each FEATURES as feature, i (feature.title)}
		<li
			class="feature-card"
			use:reveal={{ delay: (i + 1) * 100 }}
		>
			<div class="feature-card-body">
				<span class="feature-number">
					{String(i + 1).padStart(2, '0')}
				</span>
				<h3 class="feature-title">{feature.title}</h3>
				<p class="feature-text">{feature.text}</p>
			</div>
		</li>
	{/each}
</ul>
