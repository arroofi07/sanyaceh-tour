import type { Tour, ItineraryDay } from '$lib/types';
import { assets } from './site';
const days = (rows: [string, string[]][]): ItineraryDay[] =>
	rows.map(([title, activities], index) => ({
		day: index + 1,
		title,
		description: '',
		activities
	}));
const included = [
	'Hotel bintang 3, satu kamar untuk 2 orang',
	'Makan selama perjalanan',
	'Transportasi sesuai jumlah peserta',
	'Tiket masuk tempat kunjungan',
	'Air mineral'
];
const excluded = ['Tiket pesawat', 'Asuransi perjalanan'];
const aceh3 = days([
	[
		'Selamat datang di Banda Aceh',
		[
			'Penjemputan dan kunjungan Kuburan Tsunami',
			'Museum Rumoh Aceh dan Kapal di Atas Rumah Lampulo',
			'Check-in hotel, Taman Sari Gunongan, dan Pantai Ulee Lheue',
			'Masjid Baiturrahim dan makan malam'
		]
	],
	[
		'Sejarah dan pesisir Aceh',
		[
			'Kubah Masjid Hanyut Gampong Gurah',
			'Rumah Cut Nyak Dhien dan Pantai Lampuuk',
			'Masjid Rahmatullah, belanja di Pasar Aceh',
			'Masjid Raya Baiturrahman'
		]
	],
	[
		'Museum dan perjalanan pulang',
		[
			'Sarapan dan check-out',
			'Kapal PLTD Apung dan Museum Tsunami',
			'Makan siang dan perjalanan ke bandara'
		]
	]
]);
const aceh4 = days([
	[
		'Kedatangan dan jelajah kota',
		[
			'Penjemputan Bandara Banda Aceh dan Kuburan Tsunami Gampong Siron',
			'Kapal di Atas Rumah Lampulo',
			'Check-in hotel, Taman Sari Gunongan, Pantai Ulee Lheue, dan Masjid Baiturrahim'
		]
	],
	[
		'Jejak pahlawan dan Pantai Lampuuk',
		[
			'Rumah Cut Nyak Dhien dan Gampong Leupung',
			'Pantai Lampuuk dan Masjid Rahmatullah',
			'Masjid Raya Baiturrahman'
		]
	],
	[
		'Museum dan belanja',
		[
			'Kapal PLTD Apung dan Museum Tsunami',
			'Makan siang dan waktu salat',
			'Belanja di Pasar Aceh dan kembali ke hotel'
		]
	],
	[
		'Kunjungan terakhir dan kepulangan',
		[
			'Sarapan dan check-out',
			'Syiah Kuala dan Kubah Masjid Hanyut Gampong Gurah',
			'Makan siang dan transfer ke bandara'
		]
	]
]);
const sabang4 = days([
	[
		'Banda Aceh dan Lampuuk',
		[
			'Penjemputan bandara dan Kuburan Tsunami Gampong Siron',
			'Museum Rumoh Aceh dan Kapal di Atas Rumah',
			'Check-in hotel, Kubah Masjid, Masjid Rahmatullah Lampuuk, dan makan malam'
		]
	],
	[
		'Menyeberang ke Pulau Sabang',
		[
			'Check-out dan penyeberangan dari Ulee Lheue',
			'Benteng Jepang, Pantai Ujong Kareung, dan Sumur Tiga',
			'Tugu Kilometer Nol Indonesia',
			'Pantai Iboih: aktivitas laut dengan biaya tambahan',
			'Makan malam dan check-in hotel di Sabang'
		]
	],
	[
		'Kembali ke Banda Aceh',
		[
			'Penyeberangan kembali ke Banda Aceh',
			'Masjid Baiturrahim, Kapal PLTD Apung, dan Museum Tsunami',
			'Pasar Aceh, check-in hotel, dan Masjid Raya Baiturrahman'
		]
	],
	[
		'Jelajah kota dan kepulangan',
		[
			'Gunongan, Kapal PLTD Apung, dan Museum Tsunami sesuai jadwal',
			'Makan siang dan waktu salat',
			'Transfer ke bandara'
		]
	]
]);
const sabangAlternative = days([
	[
		'Kedatangan dan wisata sejarah',
		[
			'Penjemputan bandara dan Kuburan Tsunami Gampong Siron',
			'Museum Tsunami dan Kapal di Atas Rumah Lampulo',
			'Check-in hotel, Masjid Rahmatullah, dan Pantai Lampuuk'
		]
	],
	[
		'Banda Aceh menuju Sabang',
		[
			'Kapal PLTD Apung dan belanja di Pasar Aceh',
			'Masjid Baiturrahim dan penyeberangan sore ke Sabang',
			'Tugu I Love Sabang, Sabang Fair, dan hotel'
		]
	],
	[
		'Wisata Sabang dan kembali ke Banda Aceh',
		[
			'Aktivitas melihat lumba-lumba (biaya tambahan)',
			'Tugu Kilometer Nol dan Sumur Tiga',
			'Penyeberangan ke Banda Aceh, check-in hotel, dan Masjid Raya Baiturrahman'
		]
	],
	[
		'Museum dan kepulangan',
		[
			'Sarapan dan check-out',
			'Museum Rumoh Aceh dan Kubah Masjid Hanyut Gampong Gurah',
			'Makan siang dan transfer ke bandara'
		]
	]
]);
const sabang5 = days([
	[
		'Kedatangan dan Banda Aceh',
		[
			'Penjemputan bandara, Kuburan Tsunami Siron, dan Museum Rumoh Aceh',
			'Kapal di Atas Rumah Lampulo dan check-in hotel',
			'Darussalam dan makan malam'
		]
	],
	[
		'Sehari menjelajahi Sabang',
		[
			'Penyeberangan dari Ulee Lheue ke Sabang',
			'Tugu I Love Sabang, Pantai Ujong Kareung, dan Sumur Tiga',
			'Kilometer Nol Indonesia dan Iboih',
			'Aktivitas laut berbayar terpisah dan menginap di Sabang'
		]
	],
	[
		'Kembali ke Aceh dan wisata pesisir',
		[
			'Penyeberangan kembali ke Banda Aceh dan Masjid Baiturrahim',
			'Kubah Masjid Hanyut dan Rumah Cut Nyak Dhien',
			'Pantai Lampuuk, Masjid Rahmatullah, dan check-in hotel',
			'Masjid Raya Baiturrahman'
		]
	],
	[
		'Museum dan Pasar Aceh',
		[
			'Kapal PLTD Apung dan Museum Tsunami',
			'Makan siang dan waktu salat',
			'Belanja di Pasar Aceh dan kembali ke hotel'
		]
	],
	['Perjalanan pulang', ['Persiapan check-out', 'Transfer ke bandara sesuai jadwal penerbangan']]
]);
function make(
	slug: string,
	location: string,
	count: number,
	image: string,
	itinerary: ItineraryDay[],
	description: string,
	destinations: string[],
	sourceSlug = slug
): Tour {
	return {
		id: slug,
		slug,
		name: 'Paket ' + location + ' ' + count + ' Hari ' + (count - 1) + ' Malam',
		location,
		country: 'Indonesia',
		image,
		duration: count + ' Hari ' + (count - 1) + ' Malam',
		durationDays: count,
		category: destinations.includes('sabang')
			? 'Kota & Bahari'
			: destinations.includes('takengon')
				? 'Dataran Tinggi'
				: 'Sejarah & Budaya',
		categorySlug: destinations.at(-1)!,
		destinations,
		tags: [],
		description,
		shortDescription: description,
		highlights: [],
		included: itinerary.length
			? [...included, ...(destinations.includes('sabang') ? ['Tiket ferry ke Pulau Sabang'] : [])]
			: [],
		excluded: itinerary.length
			? [
					...excluded,
					...(destinations.includes('sabang') ? ['Aktivitas laut opsional (dibayar terpisah)'] : [])
				]
			: [],
		itinerary,
		featured: true,
		sourceUrl: 'https://sanyacehtour.com/tour/' + sourceSlug + '/',
		note: 'Rencana perjalanan disesuaikan dengan jadwal kedatangan dan kepulangan. Konfirmasikan rincian dan biaya dengan tim kami.'
	};
}
export const tours: Tour[] = [
	make(
		'pakej-tour-3hari-2malam-banda-aceh',
		'Banda Aceh',
		3,
		assets.kapal.src,
		aceh3,
		'Kenali sejarah Aceh melalui museum, masjid, dan jejak tsunami, lalu nikmati suasana Pantai Lampuuk.',
		['banda-aceh']
	),
	make(
		'pakej-tour-4hari-3malam-banda-aceh',
		'Banda Aceh',
		4,
		assets.banda.src,
		aceh4,
		'Lebih banyak waktu untuk wisata sejarah, pesisir Lampuuk, dan belanja di Pasar Aceh.',
		['banda-aceh']
	),
	{
		...make(
			'pakej-tour-4hari-3malam-banda-aceh-pulau-sabang',
			'Banda Aceh & Pulau Sabang',
			4,
			assets.sabang.src,
			sabang4,
			'Padukan wisata kota dengan penyeberangan ke Sabang, pantai, dan Kilometer Nol Indonesia.',
			['banda-aceh', 'sabang']
		),
		itineraryAlternatives: [{ label: 'Alternatif: menyeberang sore hari', days: sabangAlternative }]
	},
	make(
		'pakej-tour-5hari-4malam-banda-aceh-pulau-sabang',
		'Banda Aceh & Pulau Sabang',
		5,
		assets.hero.src,
		sabang5,
		'Jelajahi Banda Aceh dan Sabang dengan kunjungan ke Iboih, pantai, museum, serta Pasar Aceh.',
		['banda-aceh', 'sabang']
	),
	{
		...make(
			'pakej-tour-5hari-4malam-banda-aceh-takengon',
			'Banda Aceh & Takengon',
			5,
			assets.takengon.src,
			[],
			'Perjalanan dari Banda Aceh menuju suasana dataran tinggi Gayo. Bicarakan rencana kunjungan bersama tim kami.',
			['banda-aceh', 'takengon'],
			'pakej-tour-6hari-5malam-banda-aceh-takengon'
		),
		note: 'Hubungi tim untuk itinerary, fasilitas, dan penawaran paket Banda Aceh-Takengon 5 hari 4 malam.'
	}
];
export const featuredTours = tours.filter((t) => t.featured);
