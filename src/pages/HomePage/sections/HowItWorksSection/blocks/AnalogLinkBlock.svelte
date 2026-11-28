<script lang="ts">
	import './AnalogLinkBlock.css';
	import { reveal } from '#lib/actions/reveal.js';
	import { ANALOG_URL } from '#lib/config.js';
</script>

<div
	class="analog-link-wrapper"
	use:reveal={{ delay: 300 }}
>
	<a
		class="analog-link"
		href={ANALOG_URL}
		target="_blank"
		rel="noreferrer"
	>
		Переглянути прямий аналог проєкту →
	</a>
</div>
