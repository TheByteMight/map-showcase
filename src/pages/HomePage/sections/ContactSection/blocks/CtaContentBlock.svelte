<script lang="ts">
	import CopyIcon from '#lib/icons/CopyIcon.svelte';
	import './CtaContentBlock.css';
	import { TEAMLEAD_EMAIL } from '#lib/config.js';

	let copied = $state(false);
	let timer: ReturnType<typeof setTimeout> | undefined;

	async function copyEmail() {
		try {
			await navigator.clipboard.writeText(TEAMLEAD_EMAIL);
		} catch {
			return;
		}
		copied = true;
		clearTimeout(timer);
		timer = setTimeout(() => (copied = false), 2000);
	}
</script>

<div class="cta-root">
	<h2 class="cta-title">
		Є ідеї або пропозиції?<br />Напишіть тімліду.
	</h2>
	<p class="cta-desc">
		Зв'яжіться напряму з керівником команди ByteMight щодо співпраці, розвитку мапи або
		контриб'ютингу в проєкт.
	</p>
	<a
		class="cta-email-btn"
		href={`mailto:${TEAMLEAD_EMAIL}`}
	>
		Написати на пошту
	</a>
	<button
		type="button"
		class="cta-copy-btn"
		onclick={copyEmail}
		aria-label="Скопіювати email"
	>
		<span>{TEAMLEAD_EMAIL}</span>
		<CopyIcon class="cta-copy-icon" />
		<span aria-live="polite" class="cta-copy-status">{copied ? 'Скопійовано' : ''}</span>
	</button>
</div>
