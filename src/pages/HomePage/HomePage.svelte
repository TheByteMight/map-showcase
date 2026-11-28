<script lang="ts">
	import './HomePage.css';
	import ArchitectureSection from './sections/ArchitectureSection/ArchitectureSection.svelte';
	import ContactSection from './sections/ContactSection/ContactSection.svelte';
	import FooterSection from './sections/FooterSection/FooterSection.svelte';
	import HeaderSection from './sections/HeaderSection/HeaderSection.svelte';
	import HeroSection from './sections/HeroSection/HeroSection.svelte';
	import HowItWorksSection from './sections/HowItWorksSection/HowItWorksSection.svelte';
	import ProblemSolutionSection from './sections/ProblemSolutionSection/ProblemSolutionSection.svelte';
	import TeamSection from './sections/TeamSection/TeamSection.svelte';
	import TechStackSection from './sections/TechStackSection/TechStackSection.svelte';
</script>

<HeaderSection />
<main class="home-main">
	<HeroSection />
	<ProblemSolutionSection />
	<HowItWorksSection />
	<TechStackSection />
	<TeamSection />
	<ArchitectureSection />
	<ContactSection />
</main>
<FooterSection />
