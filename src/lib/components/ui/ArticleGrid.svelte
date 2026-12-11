<script lang="ts">
	import { articles } from '$lib/data/site';
</script>

<div class="grid gap-7 md:grid-cols-3">
	{#each articles as article}<article class="overflow-hidden rounded-2xl border bg-white shadow-sm">
			<img
				src={article.image}
				alt={article.title}
				loading="lazy"
				class="aspect-[16/10] w-full object-cover"
			/>
			<div class="p-6">
				<p class="mb-3 text-sm text-primary">{article.category} &middot; {article.date}</p>
				<h3 class="text-2xl font-bold">{article.title}</h3>
				<p class="my-4 leading-relaxed text-slate-600">{article.description}</p>
				<a
					class="font-semibold text-primary underline underline-offset-4"
					href={article.url}
					target="_blank"
					rel="noopener noreferrer"
					>Baca artikel asli<span class="sr-only">: {article.title} (tab baru)</span></a
				>
			</div>
		</article>{/each}
</div>
