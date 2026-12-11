<script lang="ts">
	import PageHero from '$lib/components/ui/PageHero.svelte';
	import { gallery, whatsappUrl } from '$lib/data/site';
</script>

<svelte:head
	><title>Galeri Perjalanan - Sany Aceh Tour</title><meta
		name="description"
		content="Dokumentasi perjalanan dan destinasi Aceh bersama Sany Aceh Tour. Lihat kenangan wisata serta kunjungan rombongan."
	/></svelte:head
>
<PageHero
	eyebrow="Galeri perjalanan"
	title="Kenangan dari Aceh"
	description="Dokumentasi destinasi dan kebersamaan dalam perjalanan bersama Sany Aceh Tour."
/>
<section class="section shell">
	<div class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
		{#each gallery as photo}<figure class="overflow-hidden rounded-2xl border bg-white">
				<a
					href={photo.src}
					target="_blank"
					rel="noopener noreferrer"
					aria-label={'Buka foto: ' + photo.alt}
					><img
						src={photo.src}
						alt={photo.alt}
						loading="lazy"
						class="aspect-[4/3] w-full object-cover transition-opacity hover:opacity-90"
					/></a
				>
				<figcaption class="px-5 py-4 text-sm text-slate-600">{photo.alt}</figcaption>
			</figure>{/each}
	</div>
	<div class="mt-12 rounded-2xl bg-secondary p-8 text-center">
		<h2 class="text-3xl font-bold">Buat kenangan Anda sendiri</h2>
		<p class="my-4 text-slate-600">Mulai rencanakan perjalanan Anda ke Aceh bersama kami.</p>
		<a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" class="button"
			>Konsultasi perjalanan</a
		>
	</div>
</section>
