<script lang="ts">
	import { onMount } from 'svelte';
	let ready = $state(false);
	onMount(() => {
		ready = true;
	});
	import { whatsappUrl } from '$lib/data/site';
	let { subject = 'perjalanan wisata Aceh' }: { subject?: string } = $props();
	let date = $state('');
	let guests = $state(2);
	const today = new Date().toLocaleDateString('en-CA');
	function submit(event: SubmitEvent) {
		event.preventDefault();
		window.open(
			whatsappUrl(
				'Assalamualaikum, saya ingin konsultasi ' +
					subject +
					'.\nTanggal: ' +
					(date || 'belum ditentukan') +
					'\nJumlah peserta: ' +
					guests +
					' orang. Mohon informasi itinerary dan harga.'
			),
			'_blank',
			'noopener,noreferrer'
		);
	}
</script>

<form onsubmit={submit} class="rounded-2xl border bg-white p-6 shadow-lg">
	<h2 class="text-2xl font-bold">Rencanakan perjalanan</h2>
	<p class="mt-3 leading-relaxed text-slate-600">
		Hubungi untuk harga dan ketersediaan sesuai kebutuhan Anda.
	</p>
	<label class="field-label mt-6"
		>Tanggal rencana perjalanan<input
			class="field"
			type="date"
			bind:value={date}
			min={today}
		/></label
	><label class="field-label mt-4"
		>Jumlah peserta<input
			class="field"
			type="number"
			min="1"
			step="1"
			required
			bind:value={guests}
		/></label
	><button type="submit" disabled={!ready} class="button mt-6 w-full"
		>Konsultasi via WhatsApp</button
	>
	<p class="mt-3 text-sm leading-relaxed text-slate-500">
		Pesan dibuka di WhatsApp untuk Anda kirim. Jadwal dan pemesanan dikonfirmasi oleh tim kami.
	</p>
</form>
