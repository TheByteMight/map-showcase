<script lang="ts">
	import { ANALOG_URL } from '#lib/config.js';
</script>

<aside class="card bg-base-200">
	<div class="card-body gap-3 sm:flex-row sm:items-center sm:justify-between">
		<div>
			<span class="badge badge-outline font-mono">Прямий аналог</span>
			<h3 class="mt-3 text-xl">Попередній авторський проєкт</h3>
			<p class="mt-2 max-w-2xl leading-relaxed text-base-content/70">
				Це рішення базується на практичному досвіді та концепції попередньої розробки команди, яка
				вже довела життєздатність ідеї цифрової навігації закладом.
			</p>
		</div>
		<a class="btn btn-outline shrink-0" href={ANALOG_URL} target="_blank" rel="noreferrer">
			Переглянути аналог →
		</a>
	</div>
</aside>
