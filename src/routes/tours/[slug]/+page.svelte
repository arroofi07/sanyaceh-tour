<script lang="ts">
	import type { PageData } from './$types';
	import { tours } from '$lib/data/tours';
	import Consultation from '$lib/components/ui/Consultation.svelte';
	import TourCard from '$lib/components/ui/TourCard.svelte';
	let { data }: { data: PageData } = $props();
	const tour = $derived(data.tour);
	const related = $derived(
		tours.filter((t) => t.slug !== tour.slug && t.categorySlug === tour.categorySlug).slice(0, 3)
	);
	const alternatives = $derived([
		{ label: 'Rencana perjalanan utama', days: tour.itinerary },
		...(tour.itineraryAlternatives ?? [])
	]);
</script>

<svelte:head
	><title>{tour.name} - Sany Aceh Tour</title><meta
		name="description"
		content={tour.shortDescription}
	/></svelte:head
>
<div class="shell pt-28 pb-16">
	<nav aria-label="Breadcrumb" class="mb-6 flex flex-wrap gap-2 text-sm text-slate-600">
		<a href="/">Beranda</a><span>/</span><a href="/tours">Paket Wisata</a><span>/</span><span
			>{tour.location}</span
		>
	</nav>
	<div class="grid items-start gap-10 lg:grid-cols-[minmax(0,2fr)_minmax(300px,1fr)]">
		<div>
			<img
				src={tour.image}
				alt={tour.location}
				class="aspect-video w-full rounded-2xl object-cover"
			/>
			<p class="eyebrow mt-8">{tour.category} &middot; {tour.duration}</p>
			<h1 class="mt-3 text-3xl font-bold sm:text-4xl">{tour.name}</h1>
			<p class="mt-5 text-lg leading-relaxed text-slate-600">{tour.description}</p>
			<div class="mt-6 rounded-xl bg-secondary p-5 leading-relaxed">{tour.note}</div>
			{#if tour.itinerary.length}<section class="mt-10">
					<h2 class="mb-5 text-3xl font-bold">Rencana perjalanan</h2>
					{#each alternatives as alternative}<div class="mb-8">
							{#if alternatives.length > 1}<h3 class="mb-4 text-xl font-bold">
									{alternative.label}
								</h3>{/if}
							<div class="space-y-3">
								{#each alternative.days as day}<details
										class="rounded-xl border bg-white p-5"
										open={day.day === 1}
									>
										<summary class="cursor-pointer font-semibold"
											>Hari {day.day} - {day.title}</summary
										>
										<ul class="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-slate-600">
											{#each day.activities as activity}<li>{activity}</li>{/each}
										</ul>
									</details>{/each}
							</div>
						</div>{/each}
				</section>{:else}<section class="mt-10 rounded-2xl border p-6">
					<h2 class="text-2xl font-bold">Susun perjalanan bersama tim kami</h2>
					<p class="mt-4 leading-relaxed text-slate-600">
						Itinerary dan rincian fasilitas paket ini dapat Anda tanyakan melalui WhatsApp.
						Sampaikan tanggal perjalanan dan jumlah peserta agar kami dapat membantu.
					</p>
				</section>{/if}
			{#if tour.included.length}<section class="mt-10 grid gap-5 sm:grid-cols-2">
					<div class="rounded-2xl bg-teal-50 p-6">
						<h2 class="text-2xl font-bold">Termasuk paket</h2>
						<ul class="mt-4 list-disc space-y-3 pl-5">
							{#each tour.included as item}<li>{item}</li>{/each}
						</ul>
					</div>
					<div class="rounded-2xl bg-slate-100 p-6">
						<h2 class="text-2xl font-bold">Di luar paket</h2>
						<ul class="mt-4 list-disc space-y-3 pl-5">
							{#each tour.excluded as item}<li>{item}</li>{/each}
						</ul>
					</div>
				</section>{/if}
		</div>
		<aside class="lg:sticky lg:top-28">
			{#key tour.slug}<Consultation subject={tour.name} />{/key}
		</aside>
	</div>
	{#if related.length}<section class="mt-16">
			<h2 class="mb-7 text-3xl font-bold">Pilihan perjalanan lainnya</h2>
			<div class="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
				{#each related as item}<TourCard tour={item} />{/each}
			</div>
		</section>{/if}
</div>
