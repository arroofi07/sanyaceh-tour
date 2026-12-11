<script lang="ts">
	import { tours } from '$lib/data/tours';
	import { assets, destinations, gallery, whatsappUrl } from '$lib/data/site';
	import TourCard from '$lib/components/ui/TourCard.svelte';
	import ArticleGrid from '$lib/components/ui/ArticleGrid.svelte';
	let destination = $state('');
</script>

<svelte:head
	><title>Sany Aceh Tour - Wisata Banda Aceh, Sabang & Takengon</title><meta
		name="description"
		content="Jelajahi Banda Aceh, Pulau Sabang, dan Takengon bersama Sany Aceh Tour. Paket wisata, rental mobil, dan konsultasi perjalanan melalui WhatsApp."
	/></svelte:head
>
<section class="relative flex min-h-[740px] items-center overflow-hidden pt-28 pb-28 text-white">
	<img
		src={assets.hero.src}
		alt="Masjid Raya Baiturrahman, Banda Aceh"
		fetchpriority="high"
		class="absolute inset-0 h-full w-full object-cover"
	/>
	<div
		class="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-900/65 to-slate-900/20"
	></div>
	<div class="shell relative">
		<div class="max-w-2xl">
			<p
				class="mb-6 inline-block rounded-full border border-white/30 bg-white/10 px-4 py-2 text-sm tracking-wider"
			>
				BANDA ACEH &middot; SABANG &middot; TAKENGON
			</p>
			<h1 class="text-5xl leading-[1.12] font-bold sm:text-6xl lg:text-7xl">
				Temukan cerita<br />indah di <span class="text-amber-300">Aceh.</span>
			</h1>
			<p class="mt-6 max-w-xl text-lg leading-relaxed text-slate-100">
				Dari jejak sejarah Banda Aceh, pesona laut Sabang, hingga sejuknya dataran tinggi Gayo. Mari
				rencanakan perjalanan Anda bersama Sany Aceh Tour.
			</p>
			<div class="mt-8 flex flex-wrap gap-4">
				<a class="button" href="/tours">Jelajahi paket wisata</a><a
					class="button-light"
					href={whatsappUrl()}
					target="_blank"
					rel="noopener noreferrer">Konsultasi perjalanan</a
				>
			</div>
			<p class="mt-8 text-sm text-slate-200">Datang sebagai tamu, pulang sebagai saudara.</p>
		</div>
	</div>
</section>
<div class="shell relative -mt-12">
	<form
		action="/tours"
		class="grid items-end gap-5 rounded-2xl border bg-white p-6 shadow-xl sm:grid-cols-[1fr_auto]"
	>
		<label class="field-label"
			>Ke mana Anda ingin pergi?<select name="destination" bind:value={destination} class="field"
				><option value="">Semua destinasi Aceh</option>{#each destinations as item}<option
						value={item.slug}>{item.name}</option
					>{/each}</select
			></label
		><button class="button h-12">Cari paket wisata</button>
	</form>
</div>
<section class="section shell">
	<div class="section-heading">
		<p class="eyebrow">Pilihan perjalanan</p>
		<h2>Paket wisata untuk cerita Anda</h2>
		<p>
			Temukan durasi dan tujuan yang sesuai. Rincian perjalanan serta harga dapat dikonsultasikan
			langsung.
		</p>
	</div>
	<div class="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
		{#each tours as tour}<TourCard {tour} />{/each}
	</div>
</section>
<section class="bg-secondary/50">
	<div class="section shell">
		<div class="section-heading">
			<p class="eyebrow">Kenali tujuan Anda</p>
			<h2>Tiga sisi pesona Aceh</h2>
			<p>Sejarah kota, pantai yang menenangkan, dan panorama dataran tinggi.</p>
		</div>
		<div class="grid gap-6 md:grid-cols-3">
			{#each destinations as place}<a
					class="group relative block min-h-80 overflow-hidden rounded-2xl text-white"
					href={'/tours?destination=' + place.slug}
					><img
						src={place.image}
						alt={place.name}
						loading="lazy"
						class="absolute h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
					/>
					<div
						class="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-900/25 to-transparent"
					></div>
					<div class="absolute inset-x-0 bottom-0 p-7">
						<h3 class="text-3xl font-bold">{place.name}</h3>
						<p class="mt-2 leading-relaxed">{place.description}</p>
					</div></a
				>{/each}
		</div>
	</div>
</section>
<section class="section shell grid items-center gap-10 lg:grid-cols-2">
	<div class="grid grid-cols-2 gap-4">
		<img
			src={assets.museum.src}
			alt="Museum Tsunami Aceh"
			loading="lazy"
			class="h-96 w-full rounded-2xl object-cover"
		/><img
			src={assets.kapal.src}
			alt="Kapal di Atas Rumah Lampulo"
			loading="lazy"
			class="mt-10 h-80 w-full rounded-2xl object-cover"
		/>
	</div>
	<div>
		<p class="eyebrow">Bersama Sany Aceh Tour</p>
		<h2 class="mt-3 text-4xl font-bold">Melayani adalah<br />bagian dari Ibadah.</h2>
		<p class="mt-6 leading-relaxed text-slate-600">
			Kami adalah biro perjalanan di Banda Aceh yang melayani wisata dan penyewaan kendaraan.
			Ceritakan kebutuhan perjalanan Anda, dari tujuan hingga jumlah peserta, agar tim kami dapat
			membantu menyusun rencana.
		</p>
		<div class="my-7 grid gap-5 sm:grid-cols-2">
			<div>
				<h3 class="text-xl font-bold">Jadwal pilihan Anda</h3>
				<p class="mt-2 text-slate-600">
					Rencana perjalanan disesuaikan dengan waktu kedatangan dan kepulangan.
				</p>
			</div>
			<div>
				<h3 class="text-xl font-bold">Transportasi rombongan</h3>
				<p class="mt-2 text-slate-600">
					Konsultasikan kendaraan sesuai kebutuhan dan jumlah peserta.
				</p>
			</div>
		</div>
		<a class="button" href="/about">Tentang Sany Aceh Tour</a>
	</div>
</section>
<section class="bg-slate-900 text-white">
	<div class="section shell grid items-center gap-10 md:grid-cols-2">
		<div>
			<p class="eyebrow text-teal-300">Rental mobil</p>
			<h2 class="mt-3 text-4xl font-bold">Perjalanan lebih leluasa.</h2>
			<p class="my-6 leading-relaxed text-slate-200">
				Layanan sewa kendaraan di Aceh dan wilayah Sumatera, dengan pilihan sopir atau lepas kunci.
				Bicarakan kebutuhan dan ketentuan sewa dengan tim kami.
			</p>
			<a class="button" href="/car-rental">Lihat layanan rental</a>
		</div>
		<div class="rounded-2xl bg-white p-5">
			<img
				src={assets.rental1.src}
				alt="Pilihan kendaraan rental Sany Aceh Tour"
				loading="lazy"
				class="max-h-80 w-full object-contain"
			/>
		</div>
	</div>
</section>
<section class="section shell">
	<div class="section-heading">
		<p class="eyebrow">Kenangan perjalanan</p>
		<h2>Sekilas perjalanan bersama kami</h2>
	</div>
	<div class="grid grid-cols-2 gap-4 md:grid-cols-4">
		{#each gallery.slice(0, 4) as photo}<img
				src={photo.src}
				alt={photo.alt}
				loading="lazy"
				class="aspect-square w-full rounded-2xl object-cover"
			/>{/each}
	</div>
	<div class="mt-8 text-center">
		<a class="button-outline" href="/gallery">Lihat seluruh galeri</a>
	</div>
</section>
<section class="bg-secondary/40">
	<div class="section shell">
		<div class="section-heading">
			<p class="eyebrow">Inspirasi perjalanan</p>
			<h2>Sebelum berangkat ke Aceh</h2>
		</div>
		<ArticleGrid />
	</div>
</section>
