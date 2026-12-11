<script lang="ts">
	import { page } from '$app/state';
	import { tours } from '$lib/data/tours';
	import { destinations } from '$lib/data/site';
	import TourCard from '$lib/components/ui/TourCard.svelte';
	import PageHero from '$lib/components/ui/PageHero.svelte';
	let query = $state('');
	let destination = $state('');
	let duration = $state('');
	let sort = $state('name');
	$effect(() => {
		query = page.url.searchParams.get('q') ?? '';
		destination = page.url.searchParams.get('destination') ?? '';
	});
	const filtered = $derived(
		tours
			.filter(
				(t) =>
					(!query.trim() ||
						(t.name + ' ' + t.location)
							.toLocaleLowerCase('id')
							.includes(query.trim().toLocaleLowerCase('id'))) &&
					(!destination || t.destinations.includes(destination)) &&
					(!duration || t.durationDays === Number(duration))
			)
			.toSorted((a, b) =>
				sort === 'duration-asc'
					? a.durationDays - b.durationDays
					: sort === 'duration-desc'
						? b.durationDays - a.durationDays
						: a.name.localeCompare(b.name, 'id')
			)
	);
	function reset() {
		query = '';
		destination = '';
		duration = '';
		sort = 'name';
	}
</script>

<svelte:head
	><title>Paket Wisata Aceh - Sany Aceh Tour</title><meta
		name="description"
		content="Pilih paket Banda Aceh, Sabang, dan Takengon selama 3 hingga 5 hari. Lihat itinerary dan konsultasikan harga perjalanan."
	/></svelte:head
>
<PageHero
	eyebrow="Pilihan perjalanan"
	title="Paket wisata Aceh"
	description="Pilih destinasi dan durasi perjalanan, lalu diskusikan kebutuhan Anda bersama tim kami."
/>
<section class="section shell">
	<div class="mb-8 grid gap-4 rounded-2xl border bg-white p-5 md:grid-cols-2 lg:grid-cols-4">
		<label class="field-label"
			>Cari paket<input
				class="field"
				type="search"
				bind:value={query}
				placeholder="Nama paket atau destinasi"
			/></label
		><label class="field-label"
			>Destinasi<select class="field" bind:value={destination}
				><option value="">Semua destinasi</option>{#each destinations as place}<option
						value={place.slug}>{place.name}</option
					>{/each}</select
			></label
		><label class="field-label"
			>Durasi<select class="field" bind:value={duration}
				><option value="">Semua durasi</option><option value="3">3 hari 2 malam</option><option
					value="4">4 hari 3 malam</option
				><option value="5">5 hari 4 malam</option></select
			></label
		><label class="field-label"
			>Urutkan<select class="field" bind:value={sort}
				><option value="name">Nama paket</option><option value="duration-asc"
					>Durasi terpendek</option
				><option value="duration-desc">Durasi terpanjang</option></select
			></label
		>
	</div>
	<p class="mb-6 text-slate-600" aria-live="polite">{filtered.length} paket ditemukan</p>
	<div class="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
		{#each filtered as tour}<TourCard {tour} />{/each}
	</div>
	{#if !filtered.length}<div class="rounded-2xl bg-secondary p-10 text-center">
			<h2 class="text-2xl font-bold">Paket belum ditemukan</h2>
			<p class="my-4">Coba tujuan atau durasi lain.</p>
			<button class="button" onclick={reset}>Reset pencarian</button>
		</div>{/if}
</section>
