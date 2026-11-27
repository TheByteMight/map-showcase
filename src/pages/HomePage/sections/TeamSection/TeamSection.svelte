<script lang="ts">
	import { TEAM_NAME } from '#lib/config.js';
	import { TEAM } from '#lib/content.js';
	import MemberCardBlock from './blocks/MemberCardBlock.svelte';
</script>

<section id="team" class="flex min-h-[50svh] flex-col justify-center scroll-mt-16 border-t border-base-300 py-16 sm:py-24">
	<div class="mx-auto w-full flex max-w-6xl flex-col gap-8 px-4">
		<div>
			<h2 class="text-3xl sm:text-4xl">Команда <span class="font-mono text-2xl text-primary">{TEAM_NAME}</span></h2>
		</div>
		<div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
			{#each TEAM as member (member.handle)}
				<MemberCardBlock {member} />
			{/each}
		</div>
	</div>
</section>
