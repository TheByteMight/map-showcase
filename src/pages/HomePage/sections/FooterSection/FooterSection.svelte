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
				<span>{LICENSE_NAME}</span>
				<span>·</span>
				<span class="footer-copy-wrap">
					<svg
						class="footer-copyright-icon"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						stroke-width="2"
						stroke-linecap="round"
						stroke-linejoin="round"
						aria-hidden="true"
					>
						<circle cx="12" cy="12" r="10" />
						<path d="M14.83 14.83a4 4 0 1 1 0-5.66" />
					</svg>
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
