<script lang="ts">
	import { TEAM_NAME, TEAMLEAD_EMAIL } from '#lib/config.js';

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

<div class="flex flex-col items-start gap-3">
	<span class="badge badge-outline font-mono">Direct Contact</span>
	<h3 class="font-display text-xl font-bold">Маєте питання чи пропозиції щодо проєкту?</h3>
	<p class="max-w-2xl leading-relaxed text-base-content/70">
		Напишіть напряму тімліду команди {TEAM_NAME} для обговорення ідей, контриб'ютингу або
		співпраці.
	</p>
	<div class="flex flex-wrap items-center gap-2">
		<span class="font-mono text-sm">{TEAMLEAD_EMAIL}</span>
		<button type="button" class="btn btn-ghost btn-xs font-mono" onclick={copyEmail}>
			<span aria-live="polite">{copied ? 'Скопійовано!' : 'Копіювати'}</span>
		</button>
	</div>
</div>
