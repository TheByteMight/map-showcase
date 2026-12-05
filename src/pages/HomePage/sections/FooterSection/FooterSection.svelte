<script lang="ts">
	import CopyrightIcon from '#lib/icons/CopyrightIcon.svelte';
	import GithubIcon from '#lib/icons/GithubIcon.svelte';
	import './FooterSection.css';
	import { LICENSE_NAME, PROJECT_NAME, REPO_URL, TEAM_NAME } from '#lib/config.js';

	const year = new Date().getFullYear();
</script>

<footer class="footer-root">
	<div class="footer-container">
		<aside>
			<p class="footer-title">{PROJECT_NAME}</p>
			<p class="footer-meta">
				<span>{LICENSE_NAME}</span>
				<span>·</span>
				<span class="footer-copy-wrap">
					<CopyrightIcon class="footer-copyright-icon" />
					<span>{year} {TEAM_NAME}</span>
				</span>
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
