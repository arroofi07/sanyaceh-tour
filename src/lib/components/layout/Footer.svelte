<script lang="ts">
	import { business, navigation, destinations, whatsappUrl } from '$lib/data/site';
</script>

<footer class="bg-slate-900 py-14 text-slate-300">
	<div class="shell">
		<div class="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
			<div>
				<a href="/" class="text-xl font-bold text-white"
					>Sany <span class="text-amber-400">Aceh Tour</span></a
				>
				<p class="mt-4 leading-relaxed">{business.motto}.</p>
				<p class="mt-3 text-sm leading-relaxed">Datang sebagai tamu, pulang sebagai saudara.</p>
			</div>
			<div>
				<h2 class="mb-4 text-lg text-white">Jelajahi</h2>
				<nav aria-label="Navigasi footer" class="grid gap-3 text-sm">
					{#each navigation.slice(1) as link}<a href={link.href} class="hover:text-teal-300"
							>{link.label}</a
						>{/each}
				</nav>
			</div>
			<div>
				<h2 class="mb-4 text-lg text-white">Destinasi</h2>
				<div class="grid gap-3 text-sm">
					{#each destinations as destination}<a
							href={'/tours?destination=' + destination.slug}
							class="hover:text-teal-300">{destination.name}</a
						>{/each}
				</div>
				<div class="mt-6 flex flex-wrap gap-4 text-sm">
					{#each business.socials as social}<a
							href={social.href}
							target="_blank"
							rel="noopener noreferrer"
							class="hover:text-teal-300">{social.label}</a
						>{/each}
				</div>
			</div>
			<div>
				<h2 class="mb-4 text-lg text-white">Hubungi kami</h2>
				<p class="text-sm leading-relaxed">{business.address}</p>
				<a class="mt-4 block text-white" href={'tel:+' + business.whatsapp}>{business.phone}</a><a
					class="button mt-5"
					href={whatsappUrl()}
					target="_blank"
					rel="noopener noreferrer">Rencanakan perjalanan</a
				>
			</div>
		</div>
		<p class="mt-12 border-t border-slate-700 pt-6 text-sm">
			&copy; {new Date().getFullYear()} Sany Aceh Tour.
		</p>
	</div>
</footer>
