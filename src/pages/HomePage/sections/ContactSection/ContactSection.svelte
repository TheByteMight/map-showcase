<script lang="ts">
	import './ContactSection.css';
	import { reveal } from '#lib/actions/reveal.js';
	import CircuitDecorationBlock from './blocks/CircuitDecorationBlock.svelte';
	import CtaContentBlock from './blocks/CtaContentBlock.svelte';
</script>

<section id="contact" class="contact-root">
	<div class="contact-container">
		<div
			class="contact-banner"
			use:reveal
		>
			<CircuitDecorationBlock side="left" />
			<CircuitDecorationBlock side="right" />
			<CtaContentBlock />
		</div>
	</div>
</section>
