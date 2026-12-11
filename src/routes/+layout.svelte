<script lang="ts">
	import './layout.css';
	import { assets } from '$lib/data/site';
	import Navbar from '$lib/components/layout/Navbar.svelte';
	import Footer from '$lib/components/layout/Footer.svelte';

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={assets.favicon.src} />
</svelte:head>

<a class="skip-link" href="#main-content">Lewati ke konten</a>
<Navbar />
<main id="main-content">{@render children()}</main>
<Footer />
