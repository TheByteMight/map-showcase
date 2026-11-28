<script lang="ts">
	import './HeroSection.css';
	import CircuitAccent from '#lib/components/CircuitAccent.svelte';
	import HeroContentBlock from './blocks/HeroContentBlock.svelte';
	import HeroLogoBlock from './blocks/HeroLogoBlock.svelte';
</script>

<section id="top" class="hero-root">
	<CircuitAccent position="bottom-left" />
	<div class="hero-inner">
		<div class="hero-content-col"><HeroContentBlock /></div>
		<div class="hero-logo-col"><HeroLogoBlock /></div>
	</div>
</section>
