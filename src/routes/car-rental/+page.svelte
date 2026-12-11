<script lang="ts">
	import PageHero from '$lib/components/ui/PageHero.svelte';
	import Consultation from '$lib/components/ui/Consultation.svelte';
	import { assets, whatsappUrl } from '$lib/data/site';
</script>

<svelte:head
	><title>Rental Mobil Aceh - Sany Aceh Tour</title><meta
		name="description"
		content="Sewa kendaraan di Aceh dan wilayah Sumatera bersama Sany Aceh Tour. Pilihan dengan sopir atau lepas kunci, konsultasikan kebutuhan dan ketentuan rental."
	/></svelte:head
>
<PageHero
	eyebrow="Rental mobil"
	title="Temani setiap tujuan Anda"
	description="Layanan penyewaan kendaraan di wilayah Sumatera, dengan fokus utama di Aceh."
/>
<section
	class="section shell grid items-start gap-10 lg:grid-cols-[minmax(0,2fr)_minmax(300px,1fr)]"
>
	<div>
		<h2 class="text-3xl font-bold">Kendaraan sesuai kebutuhan perjalanan</h2>
		<p class="mt-5 leading-relaxed text-slate-600">
			Sany Aceh Tour menyediakan pilihan kendaraan roda empat, termasuk kendaraan keluarga dan SUV.
			Konsultasikan jenis kendaraan, jumlah penumpang, rute, serta lama sewa untuk mendapatkan
			penawaran.
		</p>
		<div class="my-8 grid gap-5 sm:grid-cols-2">
			{#each [assets.rental1, assets.rental2] as image}<div
					class="flex items-center rounded-2xl border bg-white p-5"
				>
					<img
						src={image.src}
						alt="Pilihan kendaraan rental Sany Aceh Tour"
						loading="lazy"
						class="aspect-square w-full object-contain"
					/>
				</div>{/each}
		</div>
		<div class="grid gap-5 sm:grid-cols-2">
			<article class="rounded-2xl bg-secondary p-6">
				<h3 class="text-2xl font-bold">Dengan sopir</h3>
				<p class="mt-3 leading-relaxed">
					Diskusikan rute perjalanan Anda dengan tim untuk layanan kendaraan beserta sopir.
				</p>
			</article>
			<article class="rounded-2xl bg-secondary p-6">
				<h3 class="text-2xl font-bold">Lepas kunci</h3>
				<p class="mt-3 leading-relaxed">
					Pilihan mengemudi sendiri tersedia sesuai persyaratan dan ketentuan rental.
				</p>
			</article>
		</div>
		<div class="mt-8 rounded-2xl border p-6">
			<h3 class="text-2xl font-bold">Sebelum menyewa</h3>
			<p class="mt-3 leading-relaxed text-slate-600">
				Konfirmasikan ketersediaan kendaraan, biaya, fasilitas yang termasuk, dan aturan sewa kepada
				tim sebelum pemesanan. Pilihan kendaraan mengikuti kebutuhan dan ketersediaan.
			</p>
			<a
				class="button-outline mt-5"
				href={whatsappUrl(
					'Assalamualaikum, saya ingin mengetahui pilihan kendaraan, tarif, dan syarat rental mobil Sany Aceh Tour.'
				)}
				target="_blank"
				rel="noopener noreferrer">Tanyakan syarat rental</a
			>
		</div>
	</div>
	<aside class="lg:sticky lg:top-28"><Consultation subject="rental mobil di Aceh" /></aside>
</section>
