<script lang="ts">
	import { reveal } from '#lib/actions/reveal.js';
	import CircuitAccent from '#lib/components/CircuitAccent.svelte';
	import { TEAM_NAME } from '#lib/config.js';
	import { TEAM } from '#lib/content.js';
	import MemberCardBlock from './blocks/MemberCardBlock.svelte';
</script>

<section id="team" class="relative flex min-h-[50svh] flex-col justify-center overflow-hidden scroll-mt-16 border-t border-base-300 py-16 sm:py-24">
	<CircuitAccent position="bottom-right" />
	<div class="relative z-10 mx-auto flex w-full max-w-6xl flex-col gap-8 px-4">
		<div>
			<h2 class="text-3xl sm:text-4xl">Команда <span class="font-mono text-2xl text-primary">{TEAM_NAME}</span></h2>
		</div>
		<div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
			{#each TEAM as member, i (member.handle)}
				<div
					class="reveal-on-scroll motion-reduce:transform-none motion-reduce:transition-none"
					use:reveal={{ delay: (i + 1) * 75 }}
				>
					<MemberCardBlock {member} />
				</div>
			{/each}
		</div>
	</div>
</section>
