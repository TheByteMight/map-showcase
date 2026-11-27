<script lang="ts">
	import { reveal } from '#lib/actions/reveal.js';
	import { FEATURES } from '#lib/content.js';
</script>

<ul class="grid gap-4 sm:grid-cols-3">
	{#each FEATURES as feature, i (feature.title)}
		<li
			class="reveal-on-scroll card rounded-2xl border border-base-300 bg-base-100 motion-reduce:transform-none motion-reduce:transition-none"
			use:reveal={{ delay: (i + 1) * 100 }}
		>
			<div class="card-body gap-3">
				<span class="font-display text-3xl font-extrabold text-primary">
					{String(i + 1).padStart(2, '0')}
				</span>
				<h3 class="card-title text-lg">{feature.title}</h3>
				<p class="leading-relaxed text-base-content/70">{feature.text}</p>
			</div>
		</li>
	{/each}
</ul>
