<script lang="ts">
	import PageHero from '$lib/components/ui/PageHero.svelte';
	import { assets, business, whatsappUrl } from '$lib/data/site';
</script>

<svelte:head
	><title>Tentang Kami - Sany Aceh Tour</title><meta
		name="description"
		content="Kenali Sany Aceh Tour, biro perjalanan wisata di Banda Aceh dengan motto Melayani adalah bagian dari Ibadah."
	/></svelte:head
>
<PageHero
	eyebrow="Tentang kami"
	title="Datang sebagai tamu, pulang sebagai saudara."
	description="Selamat datang di Sany Aceh Tour. Mari mengenal Aceh melalui perjalanan yang penuh cerita."
/>
<section class="section shell grid items-center gap-12 lg:grid-cols-2">
	<img
		src={assets.museum.src}
		alt="Museum Tsunami di Banda Aceh"
		class="max-h-[620px] w-full rounded-2xl object-cover"
	/>
	<div>
		<p class="eyebrow">Assalamu'alaikum</p>
		<h2 class="mt-4 text-4xl font-bold">{business.motto}.</h2>
		<p class="mt-6 leading-relaxed text-slate-600">
			Sany Aceh Tour adalah biro perjalanan yang berlokasi di Banda Aceh. Kami melayani perjalanan
			wisata dan penyewaan kendaraan sesuai kebutuhan serta jumlah peserta.
		</p>
		<p class="mt-5 leading-relaxed text-slate-600">
			Dari kunjungan bersejarah di Banda Aceh hingga perjalanan ke Pulau Sabang dan Takengon, tim
			kami siap berdiskusi tentang rencana liburan Anda. Tetapkan jadwal sendiri dan ceritakan
			pengalaman yang ingin Anda temukan.
		</p>
		<div class="my-8 rounded-2xl bg-secondary p-6">
			<h3 class="text-2xl font-bold">Kami tunggu kedatangan Anda</h3>
			<p class="mt-3 leading-relaxed">
				Sampaikan tujuan, tanggal perjalanan, dan jumlah peserta. Kami akan membantu menjelaskan
				pilihan paket serta transportasinya.
			</p>
		</div>
		<a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" class="button"
			>Berkenalan dengan tim kami</a
		>
	</div>
</section>
