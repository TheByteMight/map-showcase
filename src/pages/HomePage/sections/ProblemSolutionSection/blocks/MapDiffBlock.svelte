<script lang="ts">
	import './MapDiffBlock.css';
	import digitalPlan from '#lib/assets/plan-digital.svg';
	import paperPlan from '#lib/assets/plan-paper.webp';
</script>

<figure class="map-diff-figure">
	<!-- daisyUI sizes diff images itself (width: 100cqi, object-fit: cover); do not override with size-full -->
	<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
	<div
		class="map-diff-container"
		tabindex="0"
		role="group"
		aria-label="Порівняння паперового плану та цифрової мапи"
	>
		<div class="map-diff-item-digital" role="img" aria-label="Цифрова мапа">
			<img src={digitalPlan} alt="Оцифрована інтерактивна мапа з прокладеним маршрутом" />
		</div>
		<div class="map-diff-item-paper" role="img" aria-label="Паперовий план поверху">
			<img src={paperPlan} alt="Звичайний паперовий план поверху" />
		</div>
		<div class="map-diff-resizer"></div>
	</div>
	<figcaption class="map-diff-caption">
		<span class="map-diff-label map-diff-label-digital">
			<svg
				class="map-diff-label-icon"
				viewBox="0 0 24 24"
				fill="none"
				stroke="currentColor"
				stroke-width="2"
				stroke-linecap="round"
				stroke-linejoin="round"
				aria-hidden="true"
			>
				<polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21" />
				<line x1="9" y1="3" x2="9" y2="18" />
				<line x1="15" y1="6" x2="15" y2="21" />
			</svg>
			<span>Цифрова мапа з маршрутом</span>
		</span>
		<span class="map-diff-label map-diff-label-paper">
			<span>Паперовий план</span>
			<svg
				class="map-diff-label-icon"
				viewBox="0 0 24 24"
				fill="none"
				stroke="currentColor"
				stroke-width="2"
				stroke-linecap="round"
				stroke-linejoin="round"
				aria-hidden="true"
			>
				<path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
				<polyline points="14 2 14 8 20 8" />
				<line x1="8" y1="13" x2="16" y2="13" />
				<line x1="8" y1="17" x2="13" y2="17" />
			</svg>
		</span>
	</figcaption>
</figure>
