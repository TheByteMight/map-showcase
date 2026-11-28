<script lang="ts">
	import digitalPlan from '#lib/assets/plan-digital.svg';
	import paperPlan from '#lib/assets/plan-paper.webp';
</script>

<figure class="flex flex-col gap-3">
	<!-- daisyUI sizes diff images itself (width: 100cqi, object-fit: cover); do not override with size-full -->
	<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
	<div
		class="diff aspect-1104/448 rounded-2xl border border-base-300 bg-white"
		tabindex="0"
		role="group"
		aria-label="Порівняння паперового плану та цифрової мапи"
	>
		<div class="diff-item-1" role="img" aria-label="Цифрова мапа">
			<img src={digitalPlan} alt="Оцифрована інтерактивна мапа з прокладеним маршрутом" />
		</div>
		<div class="diff-item-2" role="img" aria-label="Паперовий план поверху">
			<img src={paperPlan} alt="Звичайний паперовий план поверху" />
		</div>
		<div class="diff-resizer"></div>
	</div>
	<figcaption class="flex justify-between gap-2 font-mono text-xs text-base-content/60">
		<span>← Цифрова мапа з маршрутом</span>
		<span>Паперовий план →</span>
	</figcaption>
</figure>
