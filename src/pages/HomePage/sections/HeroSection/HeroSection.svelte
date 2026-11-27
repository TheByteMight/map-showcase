<script lang="ts">
	import HeroContentBlock from './blocks/HeroContentBlock.svelte';
	import HeroLogoBlock from './blocks/HeroLogoBlock.svelte';
</script>

<section id="top" class="hero min-h-[calc(100svh-4rem)]">
	<div
		class="hero-content mx-auto w-full max-w-6xl flex-col gap-10 px-4 py-12 sm:py-20 lg:flex-row lg:justify-between lg:gap-16"
	>
		<div class="flex-1"><HeroContentBlock /></div>
		<div class="flex w-full flex-1 justify-center"><HeroLogoBlock /></div>
	</div>
</section>
