<script lang="ts">
	import './FooterSection.css';
	import GithubIcon from '#lib/components/GithubIcon.svelte';
	import { LICENSE_NAME, PROJECT_NAME, REPO_URL, TEAM_NAME } from '#lib/config.js';

	const year = new Date().getFullYear();
</script>

<footer class="footer-root">
	<div class="footer-container">
		<aside>
			<p class="footer-title">{PROJECT_NAME}</p>
			<p class="footer-meta">
				{LICENSE_NAME} · © {year} {TEAM_NAME}
			</p>
			<p class="footer-creator">Створено командою {TEAM_NAME}.</p>
		</aside>
		<nav class="footer-nav">
			<a class="footer-btn" href={REPO_URL} target="_blank" rel="noreferrer">
				<GithubIcon class="footer-btn-icon" />
				GitHub
			</a>
		</nav>
	</div>
</footer>
