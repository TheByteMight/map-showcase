<script lang="ts">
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

<div class="relative z-10 mx-auto flex max-w-2xl flex-col items-center">
	<h2 class="font-display text-3xl leading-tight font-extrabold tracking-tight text-white sm:text-4xl md:text-5xl">
		Є ідеї або пропозиції?<br />Напишіть тімліду.
	</h2>
	<p class="mt-4 max-w-lg text-sm leading-relaxed text-zinc-400 sm:text-base">
		Зв'яжіться напряму з керівником команди ByteMight щодо співпраці, розвитку мапи або
		контриб'ютингу в проєкт.
	</p>
	<a
		class="btn mt-8 rounded-full border-none bg-white px-8 font-medium text-black transition-transform hover:bg-zinc-200 active:scale-95"
		href={`mailto:${TEAMLEAD_EMAIL}`}
	>
		Написати на пошту
	</a>
	<button
		type="button"
		class="mt-4 flex cursor-pointer items-center gap-2 font-mono text-xs text-zinc-500 transition-colors hover:text-zinc-300"
		onclick={copyEmail}
		aria-label="Скопіювати email"
	>
		<span>{TEAMLEAD_EMAIL}</span>
		<svg class="size-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
			<rect x="9" y="9" width="11" height="11" rx="2" />
			<path d="M5 15V6a2 2 0 0 1 2-2h9" />
		</svg>
		<span aria-live="polite" class="text-zinc-300">{copied ? 'Скопійовано' : ''}</span>
	</button>
</div>
