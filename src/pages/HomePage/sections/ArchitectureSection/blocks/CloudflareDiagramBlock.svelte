<script lang="ts">
	import './CloudflareDiagramBlock.css';
	import { reveal } from '#lib/actions/reveal.js';
	import { ARCH_NODES, type ArchNode } from '#lib/content.js';
	import ArchNodeCardBlock from './ArchNodeCardBlock.svelte';
	import ArchNodeIconBlock from './ArchNodeIconBlock.svelte';

	let { onselect }: { onselect: (node: ArchNode) => void } = $props();
</script>

{#snippet storageCardContent()}
	<div class="cf-storage-icons">
		<span class="cf-storage-icon-box">
			<ArchNodeIconBlock kind="storage-d1" class="cf-storage-icon-svg" />
		</span>
		<span class="cf-storage-icon-box">
			<ArchNodeIconBlock kind="storage-r2" class="cf-storage-icon-svg" />
		</span>
	</div>
	<span class="cf-storage-title">Cloudflare D1 &amp; R2</span>
	<div class="cf-storage-badges">
		<span class="cf-storage-badge">D1 SQL</span>
		<span class="cf-storage-badge">R2 Storage</span>
	</div>
{/snippet}

<!-- Desktop (lg+): 4-tier horizontal graph separating Backend API from isolated Sync Worker via DB -->
<div class="cf-diagram-desktop">
	<!-- Column 1 (Rows 1–3): Central client node -->
	<div class="cf-desktop-frontend" use:reveal>
		<div class="cf-node-wrapper">
			<ArchNodeCardBlock node={ARCH_NODES.frontend} {onselect} />
		</div>
		<div class="cf-desktop-stub" aria-hidden="true">
			<span class="cf-pulse-dot"></span>
		</div>
	</div>

	<!-- Column 2, Row 1: Frontend -> Core Data API -->
	<div class="cf-desktop-branch-top" aria-hidden="true">
		<div class="cf-conn-v-half-down"></div>
		<div class="cf-conn-h-row">
			<div class="cf-conn-line">
				<span class="cf-pulse-dot"></span>
			</div>
			<svg
				class="cf-arrow-primary"
				viewBox="0 0 12 12"
				fill="none"
				stroke="currentColor"
				stroke-width="2"
				stroke-linecap="round"
				stroke-linejoin="round"
			>
				<path d="M4 2l4 4-4 4" />
			</svg>
		</div>
	</div>

	<!-- Column 2, Row 2: Vertical spine bridge between Frontend branches -->
	<div class="cf-desktop-branch-mid" aria-hidden="true">
		<div class="cf-conn-v-full"></div>
	</div>

	<!-- Column 2, Row 3: Frontend -> AI Assistant Worker -->
	<div class="cf-desktop-branch-bottom" aria-hidden="true">
		<div class="cf-conn-v-half-up"></div>
		<div class="cf-conn-h-row">
			<div class="cf-conn-line">
				<span class="cf-pulse-dot"></span>
			</div>
			<svg
				class="cf-arrow-primary"
				viewBox="0 0 12 12"
				fill="none"
				stroke="currentColor"
				stroke-width="2"
				stroke-linecap="round"
				stroke-linejoin="round"
			>
				<path d="M4 2l4 4-4 4" />
			</svg>
		</div>
	</div>

	<!-- Column 3, Row 1: Backend API Worker -->
	<div class="cf-desktop-core-api" use:reveal={{ delay: 120 }}>
		<ArchNodeCardBlock node={ARCH_NODES['core-api']} {onselect} />
	</div>

	<!-- Column 3, Row 3: AI Assistant Worker -->
	<div class="cf-desktop-ai-worker" use:reveal={{ delay: 180 }}>
		<ArchNodeCardBlock node={ARCH_NODES['ai-worker']} {onselect} />
	</div>

	<!-- Column 4, Row 1: Core Data API -> Cloudflare D1 & R2 -->
	<div class="cf-desktop-conn-api-db" aria-hidden="true">
		<div class="cf-conn-h-row">
			<div class="cf-conn-line">
				<span class="cf-pulse-dot"></span>
			</div>
			<svg
				class="cf-arrow-primary"
				viewBox="0 0 12 12"
				fill="none"
				stroke="currentColor"
				stroke-width="2"
				stroke-linecap="round"
				stroke-linejoin="round"
			>
				<path d="M4 2l4 4-4 4" />
			</svg>
		</div>
	</div>

	<!-- Column 5, Row 1: Shared Storage (Cloudflare D1 & R2) -->
	<div class="cf-desktop-storage" use:reveal={{ delay: 240 }}>
		{@render storageCardContent()}
	</div>

	<!-- Column 6, Row 1: Data Sync Worker -> Cloudflare D1 & R2 (left arrow into DB) -->
	<div class="cf-desktop-conn-sync-db" aria-hidden="true">
		<div class="cf-conn-h-row">
			<svg
				class="cf-arrow-primary-left"
				viewBox="0 0 12 12"
				fill="none"
				stroke="currentColor"
				stroke-width="2"
				stroke-linecap="round"
				stroke-linejoin="round"
			>
				<path d="M8 2L4 6l4 4" />
			</svg>
			<div class="cf-conn-line">
				<span class="cf-pulse-dot"></span>
			</div>
		</div>
	</div>

	<!-- Column 7, Row 1: Isolated Data Sync Worker -->
	<div class="cf-desktop-sync-worker" use:reveal={{ delay: 300 }}>
		<ArchNodeCardBlock node={ARCH_NODES['sync-worker']} {onselect} />
	</div>

	<!-- Column 7, Row 2: University Data Source -> Data Sync Worker (dashed upward arrow) -->
	<div class="cf-desktop-conn-source-sync" aria-hidden="true">
		<svg
			class="cf-arrow-zinc-up"
			viewBox="0 0 12 12"
			fill="none"
			stroke="currentColor"
			stroke-width="2"
			stroke-linecap="round"
			stroke-linejoin="round"
		>
			<path d="M2 8l4-4 4 4" />
		</svg>
		<div class="cf-conn-v-line-dashed">
			<span class="cf-pulse-dot-zinc"></span>
		</div>
	</div>

	<!-- Column 7, Row 3: External University Data Source -->
	<div class="cf-desktop-uni-source" use:reveal={{ delay: 360 }}>
		<ArchNodeCardBlock node={ARCH_NODES['university-source']} {onselect} />
	</div>
</div>

<!-- Mobile / tablet (< lg): top-to-bottom responsive topology -->
<div class="cf-diagram-mobile">
	<div class="cf-reveal-item" use:reveal>
		<ArchNodeCardBlock node={ARCH_NODES.frontend} {onselect} />
	</div>

	<!-- Downward stem into parallel client branches -->
	<div class="cf-mobile-stem-primary" aria-hidden="true"></div>

	<div class="cf-mobile-branches">
		<!-- Branch 1: AI Assistant Worker -->
		<div class="cf-conn-box">
			<div class="cf-mobile-trunk-full" aria-hidden="true"></div>
			<div class="cf-mobile-tap-box" aria-hidden="true">
				<div class="cf-conn-line">
					<span class="cf-pulse-dot-sm"></span>
				</div>
				<svg
					class="cf-mobile-arrow-primary"
					viewBox="0 0 12 12"
					fill="none"
					stroke="currentColor"
					stroke-width="2"
					stroke-linecap="round"
					stroke-linejoin="round"
				>
					<path d="M4 2l4 4-4 4" />
				</svg>
			</div>

			<div class="cf-reveal-item" use:reveal={{ delay: 80 }}>
				<ArchNodeCardBlock node={ARCH_NODES['ai-worker']} {onselect} />
			</div>
		</div>

		<!-- Branch 2: Core Data API -> Storage <- Data Sync Worker <- University Data Source -->
		<div class="cf-conn-box">
			<div class="cf-mobile-trunk-end" aria-hidden="true"></div>
			<div class="cf-mobile-tap-box" aria-hidden="true">
				<div class="cf-conn-line">
					<span class="cf-pulse-dot-sm"></span>
				</div>
				<svg
					class="cf-mobile-arrow-primary"
					viewBox="0 0 12 12"
					fill="none"
					stroke="currentColor"
					stroke-width="2"
					stroke-linecap="round"
					stroke-linejoin="round"
				>
					<path d="M4 2l4 4-4 4" />
				</svg>
			</div>

			<div class="cf-reveal-item" use:reveal={{ delay: 140 }}>
				<ArchNodeCardBlock node={ARCH_NODES['core-api']} {onselect} />
			</div>

			<!-- Core Data API -> Cloudflare D1 & R2 -->
			<div class="cf-mobile-v-conn" aria-hidden="true">
				<div class="cf-conn-v-line">
					<span class="cf-pulse-dot-sm"></span>
				</div>
				<svg
					class="cf-arrow-primary-down"
					viewBox="0 0 12 12"
					fill="none"
					stroke="currentColor"
					stroke-width="2"
					stroke-linecap="round"
					stroke-linejoin="round"
				>
					<path d="M2 4l4 4 4-4" />
				</svg>
			</div>

			<!-- Storage D1 & R2 -->
			<div class="cf-mobile-storage-card" use:reveal={{ delay: 200 }}>
				{@render storageCardContent()}
			</div>

			<!-- Data Sync Worker -> Cloudflare D1 & R2 (upward into DB) -->
			<div class="cf-mobile-v-conn" aria-hidden="true">
				<svg
					class="cf-arrow-primary-up"
					viewBox="0 0 12 12"
					fill="none"
					stroke="currentColor"
					stroke-width="2"
					stroke-linecap="round"
					stroke-linejoin="round"
				>
					<path d="M2 8l4-4 4 4" />
				</svg>
				<div class="cf-conn-v-line">
					<span class="cf-pulse-dot-sm"></span>
				</div>
			</div>

			<!-- Isolated Data Sync Worker -->
			<div class="cf-reveal-item" use:reveal={{ delay: 260 }}>
				<ArchNodeCardBlock node={ARCH_NODES['sync-worker']} {onselect} />
			</div>

			<!-- University Data Source -> Data Sync Worker (dashed upward) -->
			<div class="cf-mobile-v-conn" aria-hidden="true">
				<svg
					class="cf-arrow-zinc-up"
					viewBox="0 0 12 12"
					fill="none"
					stroke="currentColor"
					stroke-width="2"
					stroke-linecap="round"
					stroke-linejoin="round"
				>
					<path d="M2 8l4-4 4 4" />
				</svg>
				<div class="cf-conn-v-line-dashed">
					<span class="cf-pulse-dot-sm-zinc"></span>
				</div>
			</div>

			<!-- External University Data Source -->
			<div class="cf-reveal-item" use:reveal={{ delay: 320 }}>
				<ArchNodeCardBlock node={ARCH_NODES['university-source']} {onselect} />
			</div>
		</div>
	</div>
</div>
