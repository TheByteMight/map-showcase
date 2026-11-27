<script lang="ts">
	import GithubIcon from '#lib/components/GithubIcon.svelte';
	import { LICENSE_NAME, PROJECT_NAME, REPO_URL, TEAM_NAME } from '#lib/config.js';

	const year = new Date().getFullYear();
</script>

<footer class="border-t border-base-300 bg-base-100">
	<div class="footer mx-auto max-w-6xl items-center gap-4 px-4 py-8 sm:footer-horizontal">
		<aside>
			<p class="font-display text-lg font-bold">{PROJECT_NAME}</p>
			<p class="font-mono text-sm text-base-content/60">
				{LICENSE_NAME} · © {year} {TEAM_NAME}
			</p>
			<p class="text-sm text-base-content/60">Створено командою {TEAM_NAME}.</p>
		</aside>
		<nav class="sm:place-self-center sm:justify-self-end">
			<a class="btn btn-outline btn-sm rounded-xl" href={REPO_URL} target="_blank" rel="noreferrer">
				<GithubIcon class="size-4" />
				GitHub
			</a>
		</nav>
	</div>
</footer>
