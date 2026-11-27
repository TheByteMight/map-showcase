<script lang="ts">
	import { TEAMLEAD_EMAIL } from '#lib/config.js';
	import { FEEDBACK_SUBJECTS } from '#lib/content.js';

	let subject = $state(FEEDBACK_SUBJECTS[0]);
	let message = $state('');

	// Static site: no backend, just a prefilled mailto: link.
	const href = $derived(
		`mailto:${TEAMLEAD_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`
	);
</script>

<form class="flex flex-col gap-3" onsubmit={(e) => e.preventDefault()}>
	<label class="sr-only" for="feedback-subject">Тема листа</label>
	<select id="feedback-subject" class="select-bordered select w-full select-sm" bind:value={subject}>
		{#each FEEDBACK_SUBJECTS as option (option)}
			<option value={option}>{option}</option>
		{/each}
	</select>

	<label class="sr-only" for="feedback-message">Повідомлення</label>
	<textarea
		id="feedback-message"
		class="textarea-bordered textarea min-h-24 w-full textarea-sm"
		placeholder="Ваше повідомлення…"
		bind:value={message}
	></textarea>

	<a class="btn self-start btn-sm btn-primary" {href}>Надіслати лист тімліду →</a>
</form>
