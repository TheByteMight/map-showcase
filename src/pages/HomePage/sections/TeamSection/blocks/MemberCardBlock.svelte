<script lang="ts">
	import PersonIcon from '#lib/icons/PersonIcon.svelte';
	import './MemberCardBlock.css';
	import type { Member } from '#lib/config.js';

	let { member }: { member: Member } = $props();
	let failed = $state(false);
</script>

<a
	class="member-card-3d"
	href={`https://github.com/${member.handle}`}
	target="_blank"
	rel="noreferrer"
>
	<article class="member-card">
		<div class="member-card-body">
			<!-- GitHub avatar by default; falls back to the mocked silhouette on load error. -->
			<div class="member-avatar">
				<div class="member-avatar-circle {failed ? 'member-avatar-circle-fallback' : ''}">
					{#if failed}
						<PersonIcon class="member-avatar-icon" />
					{:else}
						<img
							class="member-avatar-img"
							src={`https://github.com/${member.handle}.png`}
							alt={member.handle}
							loading="lazy"
							onerror={() => (failed = true)}
						/>
					{/if}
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
