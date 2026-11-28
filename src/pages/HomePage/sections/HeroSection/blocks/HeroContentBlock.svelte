<script lang="ts">
	import './HeroContentBlock.css';
	import GithubIcon from '#lib/components/GithubIcon.svelte';
	import { LICENSE_NAME, REPO_URL } from '#lib/config.js';
</script>

<div class="hero-content-root">
	<h1 class="hero-title">
		Віртуальна навігаційна мапа закладу освіти
	</h1>
	<p class="hero-description">
		Зручна навігація корпусами, пошук аудиторій та миттєве прокладання маршрутів закладом.
	</p>
	<div class="hero-badges">
		<span class="hero-badge">Open Source</span>
		<span class="hero-badge">{LICENSE_NAME}</span>
	</div>
	<div class="hero-actions">
		<a class="hero-btn-primary" href={REPO_URL} target="_blank" rel="noreferrer">
			<GithubIcon class="hero-btn-primary-icon" />
			Перейти до коду
		</a>
		<a class="hero-btn-outline" href="#how-it-works">Як це працює</a>
	</div>
</div>
