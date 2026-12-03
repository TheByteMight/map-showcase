<script lang="ts">
	import './HeroLogoBlock.css';
	import logo from '#lib/assets/camap-logo.webp';
	import { PROJECT_NAME } from '#lib/config.js';
</script>

<!-- Logo on a blueprint grid with corner "circuit" marks inside a daisyUI hover-3d card. -->
<div class="hero-logo-3d">
	<div class="hero-logo-box">
		<span class="hero-logo-corner hero-logo-corner-tl"></span>
		<span class="hero-logo-corner hero-logo-corner-tr"></span>
		<span class="hero-logo-corner hero-logo-corner-bl"></span>
		<span class="hero-logo-corner hero-logo-corner-br"></span>
		<span class="hero-logo-version">
			v1.0.0
		</span>
		<img src={logo} alt={`Логотип ${PROJECT_NAME}`} class="hero-logo-image" />
	</div>
	<div></div>
	<div></div>
	<div></div>
	<div></div>
	<div></div>
	<div></div>
	<div></div>
	<div></div>
</div>
