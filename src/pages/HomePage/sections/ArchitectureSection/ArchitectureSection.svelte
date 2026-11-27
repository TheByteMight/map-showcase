<script lang="ts">
	import cloudflare from '#lib/assets/cloudflare.svg';
	import CloudflareDiagramBlock from './blocks/CloudflareDiagramBlock.svelte';
</script>

<section id="architecture" class="flex min-h-svh flex-col justify-center scroll-mt-16 border-t border-base-300 bg-base-200 bg-grid py-16 sm:py-24">
	<div class="mx-auto w-full flex max-w-6xl flex-col gap-8 px-4">
		<div>
			<h2 class="flex items-center gap-3 text-3xl sm:text-4xl">
				<img src={cloudflare} alt="Cloudflare" class="h-8 w-auto sm:h-10" />
				Архітектура та деплой
			</h2>
			<p class="mt-3 max-w-2xl leading-relaxed text-base-content/70">
				Уся інфраструктура працює в екосистемі <span class="font-mono font-medium">Cloudflare</span>:
				без власних серверів, з низькою затримкою та мінімальною вартістю підтримки.
			</p>
		</div>
		<CloudflareDiagramBlock />
	</div>
</section>
