<script lang="ts">
	type Position = 'top-right' | 'bottom-left' | 'bottom-right' | 'top-left';

	let {
		position = 'top-right',
		class: className = '',
	}: {
		position?: Position;
		class?: string;
	} = $props();

	const posClasses: Record<Position, string> = {
		'top-right':
			'top-0 right-0 [mask-image:radial-gradient(ellipse_at_top_right,black_25%,transparent_75%)]',
		'top-left':
			'top-0 left-0 -scale-x-100 [mask-image:radial-gradient(ellipse_at_top_right,black_25%,transparent_75%)]',
		'bottom-right':
			'right-0 bottom-0 -scale-y-100 [mask-image:radial-gradient(ellipse_at_top_right,black_25%,transparent_75%)]',
		'bottom-left':
			'bottom-0 left-0 -scale-x-100 -scale-y-100 [mask-image:radial-gradient(ellipse_at_top_right,black_25%,transparent_75%)]',
	};
</script>

<!-- Subtle circuit / navigation-graph corner accent inspired by the ByteMight logo -->
<div
	class="pointer-events-none absolute z-0 w-56 opacity-60 select-none sm:w-72 md:w-88 md:opacity-100 {posClasses[
		position
	]} {className}"
	aria-hidden="true"
>
	<svg class="h-auto w-full text-base-content" viewBox="0 0 320 220" fill="none">
		<!-- Monochrome circuit traces -->
		<g
			stroke="currentColor"
			stroke-opacity="0.12"
			stroke-width="1.5"
			stroke-linecap="round"
			stroke-linejoin="round"
		>
			<path d="M320 28H232L204 56H136" />
			<path d="M320 76H268L236 108V154L204 186H156" />
			<path d="M232 28V0" />
			<path d="M268 76L294 50H320" />
			<path d="M236 108H178L154 84" />
			<path d="M320 144H276L252 168" />
		</g>

		<!-- Accent blue route trace -->
		<g
			stroke="#2563EB"
			stroke-opacity="0.28"
			stroke-width="1.75"
			stroke-linecap="round"
			stroke-linejoin="round"
		>
			<path d="M320 112H258L228 82H186" />
			<path d="M204 56L176 28H116" />
		</g>

		<!-- ByteMight-style split ring nodes & circuit pads -->
		<g stroke="currentColor" stroke-opacity="0.16" stroke-width="1.5" stroke-linecap="round">
			<path d="M136 56h-9" />
			<path d="M122.5 51.5a6.5 6.5 0 1 0 0 9" />
			<circle cx="204" cy="56" r="4" />
			<circle cx="236" cy="108" r="5" />
			<circle cx="156" cy="186" r="4.5" />
			<circle cx="252" cy="168" r="3.5" />
		</g>

		<!-- Accent blue nodes -->
		<g stroke="#2563EB" stroke-opacity="0.35" stroke-width="1.75" stroke-linecap="round">
			<path d="M186 82h-7" />
			<path d="M174.5 77.5a6.5 6.5 0 1 0 0 9" />
			<circle cx="116" cy="28" r="4.5" />
		</g>

		<g fill="#2563EB" fill-opacity="0.35">
			<circle cx="228" cy="82" r="2.75" />
			<circle cx="268" cy="76" r="2.5" />
		</g>
	</svg>
</div>
