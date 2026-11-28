<script lang="ts">
	import './HeaderSection.css';
	import logo from '#lib/assets/logo.webp';
	import GithubIcon from '#lib/components/GithubIcon.svelte';
	import { PROJECT_NAME, REPO_URL, TEAM_NAME } from '#lib/config.js';
	import NavMenuBlock from './blocks/NavMenuBlock.svelte';
</script>

<header class="header-root">
	<div class="header-navbar">
		<div class="header-start">
			<a href="#top" class="header-brand" aria-label={`${TEAM_NAME} — ${PROJECT_NAME}`}>
				<span class="header-logo-box">
					<img src={logo} alt={TEAM_NAME} class="header-logo-img" />
				</span>
				<span class="header-brand-title">
					{PROJECT_NAME}
				</span>
			</a>
		</div>
		<div class="header-center">
			<NavMenuBlock variant="desktop" />
		</div>
		<div class="header-end">
			<a class="header-github-btn" href={REPO_URL} target="_blank" rel="noreferrer">
				<GithubIcon class="header-github-icon" />
				<span class="header-github-label">GitHub</span>
			</a>
			<div class="header-mobile-menu"><NavMenuBlock variant="mobile" /></div>
		</div>
	</div>
</header>
