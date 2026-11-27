<script lang="ts">
	import logo from '#lib/assets/logo.webp';
	import GithubIcon from '#lib/components/GithubIcon.svelte';
	import { PROJECT_NAME, REPO_URL, TEAM_NAME } from '#lib/config.js';
	import NavMenuBlock from './blocks/NavMenuBlock.svelte';
</script>

<header class="sticky top-0 z-30 border-b border-base-300 bg-base-100/90 backdrop-blur">
	<div class="navbar mx-auto max-w-6xl px-4">
		<div class="navbar-start">
			<a href="#top" class="flex items-center gap-3" aria-label={`${TEAM_NAME} — ${PROJECT_NAME}`}>
				<span class="block aspect-[4.5/1] w-28 overflow-hidden">
					<img src={logo} alt={TEAM_NAME} class="size-full object-cover" />
				</span>
				<span class="hidden border-l border-base-300 pl-3 font-mono text-sm font-medium sm:block">
					{PROJECT_NAME}
				</span>
			</a>
		</div>
		<div class="navbar-center hidden lg:flex">
			<NavMenuBlock variant="desktop" />
		</div>
		<div class="navbar-end gap-1">
			<a class="btn btn-primary btn-sm sm:btn-md rounded-xl" href={REPO_URL} target="_blank" rel="noreferrer">
				<GithubIcon class="size-4" />
				<span class="hidden sm:inline">GitHub</span>
			</a>
			<div class="lg:hidden"><NavMenuBlock variant="mobile" /></div>
		</div>
	</div>
</header>
