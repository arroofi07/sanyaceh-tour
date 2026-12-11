<script lang="ts">
	import { onMount } from 'svelte';
	let ready = $state(false);
	onMount(() => {
		ready = true;
	});
	import PageHero from '$lib/components/ui/PageHero.svelte';
	import { business, whatsappUrl } from '$lib/data/site';
	let name = $state('');
	let interest = $state('Paket wisata');
	let message = $state('');
	function submit(event: SubmitEvent) {
		event.preventDefault();
		if (!name.trim() || !message.trim()) return;
		window.open(
			whatsappUrl(
				'Assalamualaikum, saya ' + name.trim() + '.\nMinat: ' + interest + '\n' + message.trim()
			),
			'_blank',
			'noopener,noreferrer'
		);
	}
</script>

<svelte:head
	><title>Hubungi Kami - Sany Aceh Tour</title><meta
		name="description"
		content="Hubungi Sany Aceh Tour di +62 852-6019-3393 untuk paket wisata dan rental mobil di Aceh. Konsultasikan rencana perjalanan melalui WhatsApp."
	/></svelte:head
>
<PageHero
	eyebrow="Hubungi kami"
	title="Mulai cerita perjalanan Anda"
	description="Tanyakan paket wisata, kebutuhan kendaraan, atau rencana perjalanan keluarga dan rombongan."
/>
<section class="section shell grid items-start gap-10 lg:grid-cols-2">
	<div>
		<h2 class="text-3xl font-bold">Mari berbincang</h2>
		<p class="mt-4 leading-relaxed text-slate-600">
			Tim Sany Aceh Tour dapat dihubungi melalui WhatsApp atau telepon. Sampaikan tujuan dan tanggal
			perjalanan untuk memulai konsultasi.
		</p>
		<div class="mt-8 space-y-6 rounded-2xl border bg-white p-7">
			<div>
				<h3 class="text-xl font-bold">Alamat</h3>
				<p class="mt-2 leading-relaxed text-slate-600">{business.address}</p>
				<a
					class="mt-3 inline-block font-semibold text-primary underline"
					href={'https://www.google.com/maps/search/?api=1&query=' +
						encodeURIComponent(business.address)}
					target="_blank"
					rel="noopener noreferrer">Lihat alamat di Google Maps</a
				>
			</div>
			<div>
				<h3 class="text-xl font-bold">Telepon & WhatsApp</h3>
				<a class="mt-2 block text-primary" href={'tel:+' + business.whatsapp}>{business.phone}</a>
			</div>
			<div>
				<h3 class="text-xl font-bold">Ikuti perjalanan kami</h3>
				<div class="mt-3 flex flex-wrap gap-4">
					{#each business.socials as social}<a
							class="text-primary underline"
							href={social.href}
							target="_blank"
							rel="noopener noreferrer">{social.label}</a
						>{/each}
				</div>
			</div>
		</div>
	</div>
	<form class="rounded-2xl border bg-white p-7 shadow-lg" onsubmit={submit}>
		<h2 class="text-2xl font-bold">Siapkan pesan konsultasi</h2>
		<label class="field-label mt-6"
			>Nama Anda<input
				class="field"
				autocomplete="name"
				bind:value={name}
				required
				maxlength="100"
				pattern=".*\S.*"
			/></label
		><label class="field-label mt-5"
			>Saya ingin bertanya tentang<select class="field" bind:value={interest}
				><option>Paket wisata</option><option>Rental mobil</option><option
					>Perjalanan rombongan</option
				><option>Informasi lainnya</option></select
			></label
		><label class="field-label mt-5"
			>Rencana perjalanan<textarea
				class="field"
				rows="5"
				bind:value={message}
				required
				maxlength="2000"
				placeholder="Tujuan, tanggal rencana perjalanan, jumlah peserta, dan pertanyaan Anda"
			></textarea></label
		><button
			class="button mt-6 w-full"
			type="submit"
			disabled={!ready || !name.trim() || !message.trim()}>Lanjutkan ke WhatsApp</button
		>
		<p class="mt-4 text-sm leading-relaxed text-slate-500">
			Formulir ini membuka pesan di WhatsApp. Silakan periksa dan kirim pesan di sana; belum ada
			pemesanan yang dibuat.
		</p>
	</form>
</section>
