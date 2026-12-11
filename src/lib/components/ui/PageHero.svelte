<script lang="ts">
	let { title, eyebrow, description }: { title: string; eyebrow: string; description: string } =
		$props();
</script>

<section class="bg-gradient-to-br from-slate-900 via-teal-950 to-slate-900 pt-36 pb-16 text-white">
	<div class="shell text-center">
		<p class="mb-4 text-sm font-semibold tracking-[0.18em] text-teal-300 uppercase">{eyebrow}</p>
		<h1 class="text-4xl font-bold sm:text-5xl lg:text-6xl">{title}</h1>
		<p class="mx-auto mt-5 max-w-2xl leading-relaxed text-slate-200">{description}</p>
	</div>
</section>
