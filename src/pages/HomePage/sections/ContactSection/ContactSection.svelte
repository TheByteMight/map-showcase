<script lang="ts">
	import FeedbackFormBlock from './blocks/FeedbackFormBlock.svelte';
	import FeedbackInfoBlock from './blocks/FeedbackInfoBlock.svelte';
</script>

<section id="contact" class="scroll-mt-16 border-t border-base-300 py-16 sm:py-20">
	<div class="mx-auto max-w-6xl px-4">
		<div class="card border border-base-300 bg-base-200">
			<div class="card-body grid gap-8 lg:grid-cols-2 lg:gap-12">
				<FeedbackInfoBlock />
				<FeedbackFormBlock />
			</div>
		</div>
	</div>
</section>
