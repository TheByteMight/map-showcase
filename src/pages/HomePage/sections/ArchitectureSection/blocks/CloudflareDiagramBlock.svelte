<script lang="ts">
	import { reveal } from '#lib/actions/reveal.js';
	import { ARCH_NODES, type ArchNode } from '#lib/content.js';
	import ArchNodeCardBlock from './ArchNodeCardBlock.svelte';
	import ArchNodeIconBlock from './ArchNodeIconBlock.svelte';

	let { onselect }: { onselect: (node: ArchNode) => void } = $props();
</script>

<!-- Desktop (lg+): horizontal 3-tier topological graph -->
<div class="hidden lg:grid lg:grid-cols-[minmax(0,1fr)_36px_minmax(0,2.3fr)] lg:gap-y-6">
	<!-- Column 1: Central client node -->
	<div
		class="reveal-on-scroll row-span-2 flex items-center self-center motion-reduce:transform-none motion-reduce:transition-none"
		use:reveal
	>
		<div class="min-w-0 flex-1">
			<ArchNodeCardBlock node={ARCH_NODES.frontend} {onselect} />
		</div>
		<div class="relative h-0.5 w-6 shrink-0 bg-primary/50" aria-hidden="true">
			<span
				class="absolute top-1/2 left-1/2 size-2 -translate-x-1/2 -translate-y-1/2 animate-pulse rounded-full bg-primary motion-reduce:animate-none"
			></span>
		</div>
	</div>

	<!-- Row 1 connector: Frontend -> Core Data & Sync API -->
	<div class="relative" aria-hidden="true">
		<div class="absolute top-1/2 -bottom-6 left-0 w-0.5 bg-primary/50"></div>
		<div class="absolute inset-x-0 top-1/2 flex -translate-y-1/2 items-center">
			<div class="relative h-0.5 flex-1 bg-primary/50">
				<span
					class="absolute top-1/2 left-1/2 size-2 -translate-x-1/2 -translate-y-1/2 animate-pulse rounded-full bg-primary motion-reduce:animate-none"
				></span>
			</div>
			<svg
				class="-ml-1 size-3 shrink-0 text-primary"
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
	<div class="grid grid-cols-[minmax(0,1fr)_36px_minmax(0,1.05fr)] gap-y-4">
		<div
			class="reveal-on-scroll row-span-2 flex items-center self-center motion-reduce:transform-none motion-reduce:transition-none"
			use:reveal={{ delay: 150 }}
		>
			<div class="min-w-0 flex-1">
				<ArchNodeCardBlock node={ARCH_NODES['core-api']} {onselect} />
			</div>
			<div class="relative h-0.5 w-5 shrink-0 bg-primary/50" aria-hidden="true">
				<span
					class="absolute top-1/2 left-1/2 size-2 -translate-x-1/2 -translate-y-1/2 animate-pulse rounded-full bg-primary motion-reduce:animate-none"
				></span>
			</div>
		</div>

		<!-- Sub-row 1 connector: solid arrow to D1 & R2 Storage -->
		<div class="relative" aria-hidden="true">
			<div class="absolute top-1/2 -bottom-2 left-0 w-0.5 bg-primary/50"></div>
			<div class="absolute inset-x-0 top-1/2 flex -translate-y-1/2 items-center">
				<div class="relative h-0.5 flex-1 bg-primary/50">
					<span
						class="absolute top-1/2 left-1/2 size-2 -translate-x-1/2 -translate-y-1/2 animate-pulse rounded-full bg-primary motion-reduce:animate-none"
					></span>
				</div>
				<svg
					class="-ml-1 size-3 shrink-0 text-primary"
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
		<div
			class="reveal-on-scroll flex flex-col justify-center rounded-xl border border-base-300 bg-base-100/90 p-3.5 motion-reduce:transform-none motion-reduce:transition-none"
			use:reveal={{ delay: 300 }}
		>
			<div class="flex items-center gap-2">
				<span class="grid size-7 shrink-0 place-items-center rounded-lg bg-base-200 text-base-content">
					<ArchNodeIconBlock kind="storage-d1" class="size-4" />
				</span>
				<span class="grid size-7 shrink-0 place-items-center rounded-lg bg-base-200 text-base-content">
					<ArchNodeIconBlock kind="storage-r2" class="size-4" />
				</span>
				<span class="font-display text-sm font-bold">Cloudflare D1 &amp; R2</span>
			</div>
			<div class="mt-2.5 flex flex-wrap gap-1.5">
				<span class="badge badge-outline badge-xs rounded-md font-mono">D1 SQL</span>
				<span class="badge badge-outline badge-xs rounded-md font-mono">R2 Storage</span>
			</div>
		</div>

		<!-- Sub-row 2 connector: dashed arrow to University Data Source -->
		<div class="relative" aria-hidden="true">
			<div class="absolute -top-2 bottom-1/2 left-0 w-0.5 border-l-2 border-dashed border-zinc-400"></div>
			<div class="absolute inset-x-0 top-1/2 flex -translate-y-1/2 items-center">
				<div class="relative h-0 flex-1 border-t-2 border-dashed border-zinc-400">
					<span
						class="absolute top-1/2 left-1/2 size-2 -translate-x-1/2 -translate-y-1/2 animate-pulse rounded-full bg-zinc-500 motion-reduce:animate-none"
					></span>
				</div>
				<svg
					class="-ml-1 size-3 shrink-0 text-zinc-500"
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
		<div
			class="reveal-on-scroll motion-reduce:transform-none motion-reduce:transition-none"
			use:reveal={{ delay: 350 }}
		>
			<ArchNodeCardBlock node={ARCH_NODES['university-source']} {onselect} />
		</div>
	</div>

	<!-- Row 2 connector: Frontend -> AI Assistant Worker -->
	<div class="relative" aria-hidden="true">
		<div class="absolute top-0 bottom-1/2 left-0 w-0.5 bg-primary/50"></div>
		<div class="absolute inset-x-0 top-1/2 flex -translate-y-1/2 items-center">
			<div class="relative h-0.5 flex-1 bg-primary/50">
				<span
					class="absolute top-1/2 left-1/2 size-2 -translate-x-1/2 -translate-y-1/2 animate-pulse rounded-full bg-primary motion-reduce:animate-none"
				></span>
			</div>
			<svg
				class="-ml-1 size-3 shrink-0 text-primary"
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
	<div class="grid grid-cols-[minmax(0,1fr)_36px_minmax(0,1.05fr)]">
		<div
			class="reveal-on-scroll pr-5 motion-reduce:transform-none motion-reduce:transition-none"
			use:reveal={{ delay: 225 }}
		>
			<ArchNodeCardBlock node={ARCH_NODES['ai-worker']} {onselect} />
		</div>
	</div>
</div>

<!-- Mobile / tablet (< lg): top-to-bottom responsive tree topology -->
<div class="flex flex-col lg:hidden">
	<div
		class="reveal-on-scroll motion-reduce:transform-none motion-reduce:transition-none"
		use:reveal
	>
		<ArchNodeCardBlock node={ARCH_NODES.frontend} {onselect} />
	</div>

	<!-- Downward stem into parallel service branches -->
	<div class="ml-5 h-6 w-0.5 bg-primary/50" aria-hidden="true"></div>

	<div class="ml-5 flex flex-col gap-5 border-l-2 border-primary/50 pl-5">
		<!-- Branch 1: Core Data & Sync API + its two sources -->
		<div class="relative">
			<div
				class="absolute top-8 -left-5 flex w-5 -translate-y-1/2 items-center"
				aria-hidden="true"
			>
				<div class="relative h-0.5 flex-1 bg-primary/50">
					<span
						class="absolute top-1/2 left-1/2 size-1.5 -translate-x-1/2 -translate-y-1/2 animate-pulse rounded-full bg-primary motion-reduce:animate-none"
					></span>
				</div>
				<svg
					class="-ml-1 size-2.5 shrink-0 text-primary"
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

			<div
				class="reveal-on-scroll motion-reduce:transform-none motion-reduce:transition-none"
				use:reveal={{ delay: 100 }}
			>
				<ArchNodeCardBlock node={ARCH_NODES['core-api']} {onselect} />
			</div>

			<!-- Sub-branches under Core Data & Sync API -->
			<div class="ml-5 h-4 w-0.5 bg-primary/40" aria-hidden="true"></div>
			<div class="ml-5 flex flex-col gap-3 border-l-2 border-dashed border-zinc-400 pl-5">
				<!-- Storage D1 & R2 -->
				<div class="relative">
					<div
						class="absolute top-1/2 -left-5 flex w-5 -translate-y-1/2 items-center"
						aria-hidden="true"
					>
						<div class="relative h-0.5 flex-1 bg-primary/50">
							<span
								class="absolute top-1/2 left-1/2 size-1.5 -translate-x-1/2 -translate-y-1/2 animate-pulse rounded-full bg-primary motion-reduce:animate-none"
							></span>
						</div>
						<svg
							class="-ml-1 size-2.5 shrink-0 text-primary"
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

					<div
						class="reveal-on-scroll rounded-xl border border-base-300 bg-base-100/90 p-3.5 motion-reduce:transform-none motion-reduce:transition-none"
						use:reveal={{ delay: 200 }}
					>
						<div class="flex items-center gap-2">
							<span class="grid size-7 shrink-0 place-items-center rounded-lg bg-base-200 text-base-content">
								<ArchNodeIconBlock kind="storage-d1" class="size-4" />
							</span>
							<span class="grid size-7 shrink-0 place-items-center rounded-lg bg-base-200 text-base-content">
								<ArchNodeIconBlock kind="storage-r2" class="size-4" />
							</span>
							<span class="font-display text-sm font-bold">Cloudflare D1 &amp; R2</span>
						</div>
						<div class="mt-2.5 flex flex-wrap gap-1.5">
							<span class="badge badge-outline badge-xs rounded-md font-mono">D1 SQL</span>
							<span class="badge badge-outline badge-xs rounded-md font-mono">R2 Storage</span>
						</div>
					</div>
				</div>

				<!-- University Data Source (dashed) -->
				<div class="relative">
					<div
						class="absolute top-1/2 -left-5 flex w-5 -translate-y-1/2 items-center"
						aria-hidden="true"
					>
						<div class="relative h-0 flex-1 border-t-2 border-dashed border-zinc-400">
							<span
								class="absolute top-1/2 left-1/2 size-1.5 -translate-x-1/2 -translate-y-1/2 animate-pulse rounded-full bg-zinc-500 motion-reduce:animate-none"
							></span>
						</div>
						<svg
							class="-ml-1 size-2.5 shrink-0 text-zinc-500"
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

					<div
						class="reveal-on-scroll motion-reduce:transform-none motion-reduce:transition-none"
						use:reveal={{ delay: 250 }}
					>
						<ArchNodeCardBlock node={ARCH_NODES['university-source']} {onselect} />
					</div>
				</div>
			</div>
		</div>

		<!-- Branch 2: AI Assistant Worker -->
		<div class="relative">
			<div
				class="absolute top-8 -left-5 flex w-5 -translate-y-1/2 items-center"
				aria-hidden="true"
			>
				<div class="relative h-0.5 flex-1 bg-primary/50">
					<span
						class="absolute top-1/2 left-1/2 size-1.5 -translate-x-1/2 -translate-y-1/2 animate-pulse rounded-full bg-primary motion-reduce:animate-none"
					></span>
				</div>
				<svg
					class="-ml-1 size-2.5 shrink-0 text-primary"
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

			<div
				class="reveal-on-scroll motion-reduce:transform-none motion-reduce:transition-none"
				use:reveal={{ delay: 300 }}
			>
				<ArchNodeCardBlock node={ARCH_NODES['ai-worker']} {onselect} />
			</div>
		</div>
	</div>
</div>
