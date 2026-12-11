import images from './assets.json';

export const assets = images;
export const business = {
	name: 'Sany Aceh Tour',
	phone: '+62 852-6019-3393',
	whatsapp: '6285260193393',
	address: 'Jl. Lam Lhom, Meunasah Beutong, Kec. Lhoknga, Kabupaten Aceh Besar, Aceh 23353',
	motto: 'Melayani adalah bagian dari Ibadah',
	socials: [
		{ label: 'Instagram', href: 'https://www.instagram.com/sany_aceh_tour/' },
		{ label: 'Facebook', href: 'https://www.facebook.com/p/Sany-Aceh-Tour-100063894791951/' },
		{ label: 'TikTok', href: 'https://www.tiktok.com/@husainisain' }
	]
};
export function whatsappUrl(
	message = 'Assalamualaikum, saya ingin konsultasi perjalanan bersama Sany Aceh Tour.'
) {
	return `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(message)}`;
}
export const navigation = [
	{ label: 'Beranda', href: '/' },
	{ label: 'Paket Wisata', href: '/tours' },
	{ label: 'Rental Mobil', href: '/car-rental' },
	{ label: 'Galeri', href: '/gallery' },
	{ label: 'Artikel', href: '/blog' },
	{ label: 'Tentang', href: '/about' },
	{ label: 'Kontak', href: '/contact' }
];
export const destinations = [
	{
		id: 'banda-aceh',
		slug: 'banda-aceh',
		name: 'Banda Aceh',
		description: 'Jejak sejarah, budaya, dan cita rasa khas Aceh.',
		image: images.banda.src,
		tourCount: 5,
		icon: '',
		color: '#0d9488',
		gradient: 'from-teal-500 to-cyan-600'
	},
	{
		id: 'sabang',
		slug: 'sabang',
		name: 'Pulau Sabang',
		description: 'Pantai, wisata bahari, dan Kilometer Nol Indonesia.',
		image: images.sabang.src,
		tourCount: 2,
		icon: '',
		color: '#0891b2',
		gradient: 'from-cyan-500 to-blue-600'
	},
	{
		id: 'takengon',
		slug: 'takengon',
		name: 'Takengon',
		description: 'Suasana sejuk dan panorama dataran tinggi Gayo.',
		image: images.takengon.src,
		tourCount: 1,
		icon: '',
		color: '#059669',
		gradient: 'from-emerald-500 to-teal-600'
	}
];
export const gallery = Object.entries(images)
	.filter(([key]) => key.startsWith('gallery'))
	.map(([key, value], i) => ({
		...value,
		id: key,
		alt:
			[
				'Dokumentasi perjalanan Sany Aceh Tour',
				'Kebersamaan wisatawan di Aceh',
				'Rombongan perjalanan di Aceh',
				'Kenangan perjalanan bersama Sany Aceh Tour',
				'Masjid Rahmatullah Lampuuk',
				'Kubah masjid di Gampong Gurah'
			][i] ?? 'Dokumentasi perjalanan Sany Aceh Tour'
	}));
export const articles = [
	{
		title: 'Aktivitas laut di Pulau Sabang',
		image: images.dolphin.src,
		date: '30 April 2025',
		category: 'Wisata Bahari',
		description:
			'Kenali pilihan aktivitas laut di Sabang, termasuk perjalanan dengan speedboat untuk melihat lumba-lumba. Konsultasikan kegiatan dan biaya tambahan sebelum berangkat.',
		url: 'https://sanyacehtour.com/aktifiti-laut-di-pulau-sabang-3h2m4h3m5h4m-snorkelling-dolphin/'
	},
	{
		title: 'Merencanakan perjalanan Aceh sesuai anggaran',
		image: images.articlePrice.src,
		date: '10 April 2025',
		category: 'Tips Perjalanan',
		description:
			'Pilihan perjalanan Banda Aceh, Sabang, dan Takengon dapat dibicarakan sesuai kebutuhan. Hubungi tim untuk rincian penawaran berdasarkan rencana perjalanan Anda.',
		url: 'https://sanyacehtour.com/harga-pakej-trip-murah-aceh/'
	},
	{
		title: 'Mengenal perjalanan Banda Aceh dan Pulau Sabang',
		image: images.articleSabang.src,
		date: '9 April 2025',
		category: 'Destinasi',
		description:
			'Padukan penjelajahan sejarah dan budaya Aceh dengan pesona pantai Pulau Sabang. Temukan inspirasi untuk menyusun perjalanan bersama keluarga atau rombongan.',
		url: 'https://sanyacehtour.com/informasi-trip-aceh-pulau-sabang/'
	}
];
