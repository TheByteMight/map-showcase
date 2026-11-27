<script lang="ts">
	import type { Member } from '#lib/content.js';

	let { member }: { member: Member } = $props();
</script>

<article class="card h-full rounded-2xl border border-transparent bg-base-200 transition-colors duration-200 hover:border-base-content/30 motion-reduce:transition-none">
	<div class="card-body items-center gap-4 text-center">
		<!-- Mocked round avatar: replace with a real photo when available. -->
		<div class="avatar avatar-placeholder">
			<div class="w-20 rounded-full bg-neutral text-neutral-content">
				<svg class="size-10" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
					<circle cx="12" cy="8" r="4" />
					<path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8H4Z" />
				</svg>
			</div>
		</div>
		<a
			class="link font-mono font-medium link-hover"
			href={`https://github.com/${member.handle}`}
			target="_blank"
			rel="noreferrer"
		>
			@{member.handle}
		</a>
		<span class="badge badge-primary badge-outline rounded-md">{member.role}</span>
	</div>
</article>
