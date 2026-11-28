<script lang="ts">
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
		<svg class="cta-copy-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
			<rect x="9" y="9" width="11" height="11" rx="2" />
			<path d="M5 15V6a2 2 0 0 1 2-2h9" />
		</svg>
		<span aria-live="polite" class="cta-copy-status">{copied ? 'Скопійовано' : ''}</span>
	</button>
</div>
