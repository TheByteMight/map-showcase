<script lang="ts">
	import './TeamSection.css';
	import { reveal } from '#lib/actions/reveal.js';
	import CircuitAccent from '#lib/components/CircuitAccent.svelte';
	import { TEAM, TEAM_NAME } from '#lib/config.js';
	import MemberCardBlock from './blocks/MemberCardBlock.svelte';
</script>

<section id="team" class="team-root">
	<CircuitAccent position="bottom-right" />
	<div class="team-container">
		<div class="team-header">
			<h2 class="team-title">Команда <span class="team-name-accent">{TEAM_NAME}</span></h2>
		</div>
		<div class="team-grid">
			{#each TEAM as member, i (`${member.handle}-${i}`)}
				<div
					class="team-reveal-item"
					use:reveal={{ delay: (i + 1) * 75 }}
				>
					<MemberCardBlock {member} />
				</div>
			{/each}
		</div>
	</div>
</section>
