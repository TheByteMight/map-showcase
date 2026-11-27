<script lang="ts">
	let { side }: { side: 'left' | 'right' } = $props();
</script>

<!-- Decorative navigation-graph / circuit illustration inspired by the "M" mark. -->
<div
	class="pointer-events-none absolute inset-y-0 w-1/3 max-w-xs opacity-5 select-none md:w-1/4 {side ===
	'left'
		? 'left-0 md:opacity-15 [mask-image:linear-gradient(to_right,black,transparent)]'
		: 'right-0 scale-x-[-1] md:opacity-10 [mask-image:linear-gradient(to_right,black,transparent)]'}"
	aria-hidden="true"
>
	<svg class="size-full" viewBox="0 0 240 400" preserveAspectRatio="xMinYMid slice" fill="none">
		<g stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
			<path d="M0 60H70L100 90H170" />
			<path d="M0 140H40L80 180V250L120 290H200" />
			<path d="M0 340H90L130 300" />
			<path d="M100 90V30H190" />
			<path d="M80 180H150L180 150V110" />
			<path d="M120 290V370H220" />
		</g>
		<g stroke="#2563EB" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
			<path d="M0 200H60L100 240" />
			<path d="M170 90L200 60H240" />
			<path d="M150 180H210" />
		</g>
		<g stroke="white" stroke-width="1.5">
			<circle cx="70" cy="60" r="5" />
			<circle cx="170" cy="90" r="7" />
			<circle cx="190" cy="30" r="4" />
			<circle cx="80" cy="180" r="6" />
			<circle cx="200" cy="290" r="5" />
			<circle cx="130" cy="300" r="4" />
			<circle cx="220" cy="370" r="6" />
		</g>
		<g stroke="#2563EB" stroke-width="2">
			<circle cx="100" cy="240" r="7" />
			<circle cx="200" cy="60" r="5" />
			<circle cx="210" cy="180" r="4" />
		</g>
		<g fill="#2563EB">
			<circle cx="180" cy="110" r="3" />
			<circle cx="40" cy="140" r="3" />
		</g>
	</svg>
</div>
