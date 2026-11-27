<script lang="ts">
	import GithubIcon from '#lib/components/GithubIcon.svelte';
	import { LICENSE_NAME, REPO_URL } from '#lib/config.js';
</script>

<div class="flex flex-col items-start gap-6">
	<h1 class="text-4xl leading-tight font-extrabold sm:text-5xl lg:text-6xl">
		Віртуальна навігаційна мапа закладу освіти
	</h1>
	<p class="max-w-xl text-lg leading-relaxed text-base-content/70">
		Open source проєкт, який допомагає першокурсникам і гостям швидко знайти потрібну аудиторію,
		прокласти маршрут між поверхами та корпусами й дізнатися все про кабінет.
	</p>
	<div class="flex flex-wrap gap-2 font-mono">
		<span class="badge badge-outline rounded-md font-mono">Open Source</span>
		<span class="badge badge-outline rounded-md font-mono">{LICENSE_NAME}</span>
	</div>
	<div class="flex flex-wrap gap-3">
		<a class="btn btn-primary rounded-xl" href={REPO_URL} target="_blank" rel="noreferrer">
			<GithubIcon class="size-5" />
			Перейти до коду
		</a>
		<a class="btn btn-outline rounded-xl" href="#how-it-works">Як це працює</a>
	</div>
</div>
