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
		<span>← Цифрова мапа з маршрутом</span>
		<span>Паперовий план →</span>
	</figcaption>
</figure>
