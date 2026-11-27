<script lang="ts">
	import { reveal } from '#lib/actions/reveal.js';
	import { ANALOG_URL } from '#lib/config.js';
</script>

<div
	class="reveal-on-scroll flex justify-end motion-reduce:transform-none motion-reduce:transition-none"
	use:reveal={{ delay: 300 }}
>
	<a
		class="link text-sm font-medium link-hover link-primary"
		href={ANALOG_URL}
		target="_blank"
		rel="noreferrer"
	>
		Переглянути прямий аналог проєкту →
	</a>
</div>
