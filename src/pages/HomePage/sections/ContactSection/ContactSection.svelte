<script lang="ts">
	import FeedbackInfoBlock from './blocks/FeedbackInfoBlock.svelte';
	import MailActionBlock from './blocks/MailActionBlock.svelte';
</script>

<section id="contact" class="scroll-mt-16 border-t border-base-300 py-16 sm:py-20">
	<div class="mx-auto max-w-6xl px-4">
		<aside class="card border border-base-300 bg-base-200">
			<div
				class="card-body flex-col items-start justify-between gap-6 md:flex-row md:items-center"
			>
				<FeedbackInfoBlock />
				<MailActionBlock />
			</div>
		</aside>
	</div>
</section>
