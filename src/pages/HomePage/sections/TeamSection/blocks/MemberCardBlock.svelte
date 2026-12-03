<script lang="ts">
	import './MemberCardBlock.css';
	import type { Member } from '#lib/config.js';

	let { member }: { member: Member } = $props();
</script>

<a
	class="member-card-3d"
	href={`https://github.com/${member.handle}`}
	target="_blank"
	rel="noreferrer"
>
	<article class="member-card">
		<div class="member-card-body">
			<!-- Mocked round avatar: replace with a real photo when available. -->
			<div class="member-avatar">
				<div class="member-avatar-circle">
					<svg class="member-avatar-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
						<circle cx="12" cy="8" r="4" />
						<path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8H4Z" />
					</svg>
				</div>
			</div>
			<span class="member-handle">@{member.handle}</span>
			<span class="member-role">{member.role}</span>
		</div>
	</article>
	<div></div>
	<div></div>
	<div></div>
	<div></div>
	<div></div>
	<div></div>
	<div></div>
	<div></div>
</a>
