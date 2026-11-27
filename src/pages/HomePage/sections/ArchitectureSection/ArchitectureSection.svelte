<script lang="ts">
	import cloudflare from '#lib/assets/cloudflare.svg';
	import type { ArchNode } from '#lib/content.js';
	import ArchDetailModalBlock from './blocks/ArchDetailModalBlock.svelte';
	import CloudflareDiagramBlock from './blocks/CloudflareDiagramBlock.svelte';

	let selected: ArchNode | null = $state(null);
</script>

<section
	id="architecture"
	class="flex min-h-svh scroll-mt-16 flex-col justify-center border-t border-base-300 bg-base-200 bg-grid py-16 sm:py-24"
>
	<div class="mx-auto flex w-full max-w-6xl flex-col gap-10 px-4">
		<div>
			<h2 class="flex items-center gap-3 text-3xl sm:text-4xl">
				<img src={cloudflare} alt="Cloudflare" class="h-8 w-auto sm:h-10" />
				Архітектура та деплой
			</h2>
			<p class="mt-3 max-w-2xl leading-relaxed text-base-content/70">
				Натисніть на будь-який вузол схеми, щоб переглянути його роль та стек.
			</p>
		</div>
		<CloudflareDiagramBlock onselect={(node) => (selected = node)} />
	</div>
	<ArchDetailModalBlock node={selected} onclose={() => (selected = null)} />
</section>
