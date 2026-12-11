<script lang="ts">
	import { page } from '$app/state';
	import { Menu, X } from 'lucide-svelte';
	import { assets, navigation, whatsappUrl } from '$lib/data/site';
	let mobileOpen = $state(false);
</script>

<header
	class="fixed inset-x-0 top-0 z-50 border-b border-border bg-white/95 shadow-sm backdrop-blur-xl"
>
	<div class="shell flex h-20 items-center justify-between gap-4">
		<a href="/" aria-label="Sany Aceh Tour - Beranda" onclick={() => (mobileOpen = false)}
			><img src={assets.logo.src} alt="Sany Aceh Tour" class="h-14 w-36 object-contain" /></a
		>
		<nav aria-label="Navigasi utama" class="hidden items-center gap-1 xl:flex">
			{#each navigation as link}<a
					class="rounded-lg px-3 py-2 text-sm font-semibold hover:bg-secondary hover:text-primary"
					class:active-nav={page.url.pathname === link.href}
					aria-current={page.url.pathname === link.href ? 'page' : undefined}
					href={link.href}>{link.label}</a
				>{/each}
		</nav>
		<div class="hidden sm:block"><a
			class="button"
			href={whatsappUrl()}
			target="_blank"
			rel="noopener noreferrer">Konsultasi WhatsApp</a
		></div>
		<button
			class="rounded-lg p-3 xl:hidden"
			aria-label={mobileOpen ? 'Tutup menu' : 'Buka menu'}
			aria-expanded={mobileOpen}
			aria-controls="mobile-navigation"
			onclick={() => (mobileOpen = !mobileOpen)}
			>{#if mobileOpen}<X />{:else}<Menu />{/if}</button
		>
	</div>
	{#if mobileOpen}<nav
			id="mobile-navigation"
			aria-label="Navigasi seluler"
			class="shell grid max-h-[80vh] overflow-auto border-t py-4 xl:hidden"
		>
			{#each navigation as link}<a
					href={link.href}
					class="rounded-lg px-3 py-3 hover:bg-secondary"
					aria-current={page.url.pathname === link.href ? 'page' : undefined}
					onclick={() => (mobileOpen = false)}>{link.label}</a
				>{/each}<a
				class="button mt-3"
				href={whatsappUrl()}
				target="_blank"
				rel="noopener noreferrer">Konsultasi WhatsApp</a
			>
		</nav>{/if}
</header>
