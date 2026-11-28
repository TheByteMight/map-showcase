<script lang="ts">
	import './ArchitectureSection.css';
	import cloudflare from '#lib/assets/cloudflare.svg';
	import type { ArchNode } from '#lib/content.js';
	import ArchDetailModalBlock from './blocks/ArchDetailModalBlock.svelte';
	import CloudflareDiagramBlock from './blocks/CloudflareDiagramBlock.svelte';

	let selected: ArchNode | null = $state(null);
</script>

<section id="architecture" class="arch-root">
	<div class="arch-container">
		<div class="arch-header">
			<h2 class="arch-title">
				<img src={cloudflare} alt="Cloudflare" class="arch-title-logo" />
				Архітектура та деплой
			</h2>
			<p class="arch-desc">
				Натисніть на будь-який вузол схеми, щоб переглянути його роль та стек.
			</p>
		</div>
		<CloudflareDiagramBlock onselect={(node) => (selected = node)} />
	</div>
	<ArchDetailModalBlock node={selected} onclose={() => (selected = null)} />
</section>
