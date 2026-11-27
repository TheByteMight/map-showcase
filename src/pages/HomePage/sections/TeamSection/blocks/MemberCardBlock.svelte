<script lang="ts">
	import type { Member } from '#lib/content.js';

	let { member }: { member: Member } = $props();
</script>

<article class="card border border-base-300 bg-base-100">
	<div class="card-body items-center gap-4 text-center">
		<div class="avatar avatar-placeholder">
			<div class="w-20 rounded-box bg-neutral font-display text-2xl font-extrabold text-neutral-content">
				{member.initials}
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
		<span class="badge badge-primary badge-outline">{member.role}</span>
	</div>
</article>
