<script lang="ts">
	import './CloudflareDiagramBlock.css';
	import { reveal } from '#lib/actions/reveal.js';
	import { ARCH_NODES, type ArchNode } from '#lib/content.js';
	import ArchNodeCardBlock from './ArchNodeCardBlock.svelte';
	import ArchNodeIconBlock from './ArchNodeIconBlock.svelte';

	let { onselect }: { onselect: (node: ArchNode) => void } = $props();
</script>

<!-- Desktop (lg+): horizontal 3-tier topological graph -->
<div class="cf-diagram-desktop">
	<!-- Column 1: Central client node -->
	<div class="cf-desktop-col1" use:reveal>
		<div class="cf-node-wrapper">
			<ArchNodeCardBlock node={ARCH_NODES.frontend} {onselect} />
		</div>
		<div class="cf-desktop-stub" aria-hidden="true">
			<span class="cf-pulse-dot"></span>
		</div>
	</div>

	<!-- Row 1 connector: Frontend -> Core Data & Sync API -->
	<div class="cf-conn-box" aria-hidden="true">
		<div class="cf-conn-v-down-6"></div>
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

	<!-- Row 1 right: Core Data & Sync API -> [D1 & R2 Storage, University Data Source] -->
	<div class="cf-desktop-subgrid">
		<div class="cf-desktop-core-api" use:reveal={{ delay: 150 }}>
			<div class="cf-node-wrapper">
				<ArchNodeCardBlock node={ARCH_NODES['core-api']} {onselect} />
			</div>
			<div class="cf-desktop-stub-short" aria-hidden="true">
				<span class="cf-pulse-dot"></span>
			</div>
		</div>

		<!-- Sub-row 1 connector: solid arrow to D1 & R2 Storage -->
		<div class="cf-conn-box" aria-hidden="true">
			<div class="cf-conn-v-down-2"></div>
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

		<!-- Project storage infrastructure sub-node -->
		<div class="cf-storage-card" use:reveal={{ delay: 300 }}>
			<div class="cf-storage-header">
				<span class="cf-storage-icon-box">
					<ArchNodeIconBlock kind="storage-d1" class="cf-storage-icon-svg" />
				</span>
				<span class="cf-storage-icon-box">
					<ArchNodeIconBlock kind="storage-r2" class="cf-storage-icon-svg" />
				</span>
				<span class="cf-storage-title">Cloudflare D1 &amp; R2</span>
			</div>
			<div class="cf-storage-badges">
				<span class="cf-storage-badge">D1 SQL</span>
				<span class="cf-storage-badge">R2 Storage</span>
			</div>
		</div>

		<!-- Sub-row 2 connector: dashed arrow to University Data Source -->
		<div class="cf-conn-box" aria-hidden="true">
			<div class="cf-conn-v-up-2-dashed"></div>
			<div class="cf-conn-h-row">
				<div class="cf-conn-line-dashed">
					<span class="cf-pulse-dot-zinc"></span>
				</div>
				<svg
					class="cf-arrow-zinc"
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

		<!-- External university adapter node -->
		<div class="cf-reveal-item" use:reveal={{ delay: 350 }}>
			<ArchNodeCardBlock node={ARCH_NODES['university-source']} {onselect} />
		</div>
	</div>

	<!-- Row 2 connector: Frontend -> AI Assistant Worker -->
	<div class="cf-conn-box" aria-hidden="true">
		<div class="cf-conn-v-up-0"></div>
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

	<!-- Row 2 right: AI Assistant Worker aligned with Core Data & Sync API -->
	<div class="cf-desktop-subgrid-row2">
		<div class="cf-desktop-ai-worker" use:reveal={{ delay: 225 }}>
			<ArchNodeCardBlock node={ARCH_NODES['ai-worker']} {onselect} />
		</div>
	</div>
</div>

<!-- Mobile / tablet (< lg): top-to-bottom responsive tree topology -->
<div class="cf-diagram-mobile">
	<div class="cf-reveal-item" use:reveal>
		<ArchNodeCardBlock node={ARCH_NODES.frontend} {onselect} />
	</div>

	<!-- Downward stem into parallel service branches -->
	<div class="cf-mobile-stem-primary" aria-hidden="true"></div>

	<div class="cf-mobile-branches">
		<!-- Branch 1: Core Data & Sync API + its two sources -->
		<div class="cf-conn-box">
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

			<div class="cf-reveal-item" use:reveal={{ delay: 100 }}>
				<ArchNodeCardBlock node={ARCH_NODES['core-api']} {onselect} />
			</div>

			<!-- Sub-branches under Core Data & Sync API -->
			<div class="cf-mobile-stem-primary-sm" aria-hidden="true"></div>
			<div class="cf-mobile-subbranches">
				<!-- Storage D1 & R2 -->
				<div class="cf-conn-box">
					<div class="cf-mobile-tap-box-center" aria-hidden="true">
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

					<div class="cf-mobile-storage-card" use:reveal={{ delay: 200 }}>
						<div class="cf-storage-header">
							<span class="cf-storage-icon-box">
								<ArchNodeIconBlock kind="storage-d1" class="cf-storage-icon-svg" />
							</span>
							<span class="cf-storage-icon-box">
								<ArchNodeIconBlock kind="storage-r2" class="cf-storage-icon-svg" />
							</span>
							<span class="cf-storage-title">Cloudflare D1 &amp; R2</span>
						</div>
						<div class="cf-storage-badges">
							<span class="cf-storage-badge">D1 SQL</span>
							<span class="cf-storage-badge">R2 Storage</span>
						</div>
					</div>
				</div>

				<!-- University Data Source (dashed) -->
				<div class="cf-conn-box">
					<div class="cf-mobile-tap-box-center" aria-hidden="true">
						<div class="cf-conn-line-dashed">
							<span class="cf-pulse-dot-sm-zinc"></span>
						</div>
						<svg
							class="cf-mobile-arrow-zinc"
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

					<div class="cf-reveal-item" use:reveal={{ delay: 250 }}>
						<ArchNodeCardBlock node={ARCH_NODES['university-source']} {onselect} />
					</div>
				</div>
			</div>
		</div>

		<!-- Branch 2: AI Assistant Worker -->
		<div class="cf-conn-box">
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

			<div class="cf-reveal-item" use:reveal={{ delay: 300 }}>
				<ArchNodeCardBlock node={ARCH_NODES['ai-worker']} {onselect} />
			</div>
		</div>
	</div>
</div>
