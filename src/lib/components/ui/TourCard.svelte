<script lang="ts">
	import type { Tour } from '$lib/types';
	import { Clock, MapPin } from 'lucide-svelte';
	let { tour }: { tour: Tour } = $props();
</script>

<article
	class="group card-hover flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-md"
>
	<a
		href={'/tours/' + tour.slug}
		tabindex="-1"
		aria-hidden="true"
		class="relative block aspect-[4/3] overflow-hidden"
		><img
			src={tour.image}
			alt=""
			loading="lazy"
			class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
		/><span class="absolute top-4 left-4 rounded-lg bg-slate-900/75 px-3 py-1.5 text-sm text-white"
			>{tour.category}</span
		></a
	>
	<div class="flex flex-1 flex-col p-6">
		<p class="mb-3 flex items-center gap-2 text-sm text-primary">
			<MapPin size={16} />{tour.location}
		</p>
		<h3 class="text-xl leading-snug font-bold">
			<a href={'/tours/' + tour.slug} class="hover:text-primary">{tour.name}</a>
		</h3>
		<p class="my-4 flex-1 leading-relaxed text-slate-600">{tour.shortDescription}</p>
		<p class="mb-5 flex items-center gap-2 text-sm text-slate-600">
			<Clock size={16} />{tour.duration}
		</p>
		<div class="flex flex-wrap items-center justify-between gap-3 border-t pt-4">
			<span class="text-sm font-semibold text-primary">Hubungi untuk harga</span><a
				class="button"
				href={'/tours/' + tour.slug}
				aria-label={'Detail ' + tour.name}>Detail paket</a
			>
		</div>
	</div>
</article>
