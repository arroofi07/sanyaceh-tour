import { mkdir, writeFile } from 'node:fs/promises';

// Explicit, one-off content import. Never runs as part of the website build.
const base = 'https://sanyacehtour.com/';
const paths = [
	'',
	'about/',
	'contact/',
	'car-rental/',
	'gallery/',
	'blog/',
	'tour/pakej-tour-3hari-2malam-banda-aceh/',
	'tour/pakej-tour-4hari-3malam-banda-aceh/',
	'tour/pakej-tour-4hari-3malam-banda-aceh-pulau-sabang/',
	'tour/pakej-tour-5hari-4malam-banda-aceh-pulau-sabang/',
	'tour/pakej-tour-6hari-5malam-banda-aceh-takengon/',
	'aktifiti-laut-di-pulau-sabang-3h2m4h3m5h4m-snorkelling-dolphin/',
	'harga-pakej-trip-murah-aceh/',
	'informasi-trip-aceh-pulau-sabang/'
];
const decode = (s) =>
	s
		.replace(/&#(x[\da-f]+|\d+);/gi, (_, n) =>
			String.fromCodePoint(n[0] === 'x' ? parseInt(n.slice(1), 16) : +n)
		)
		.replace(/&amp;/g, '&')
		.replace(/&nbsp;/g, ' ')
		.replace(/&quot;/g, '"')
		.replace(/&copy;/g, '©');
const records = [];
for (const path of paths) {
	const response = await fetch(base + path);
	if (!response.ok) throw new Error(`${response.status}: ${path}`);
	const html = await response.text();
	records.push({
		url: base + path,
		fetchedAt: new Date().toISOString(),
		text: decode(
			html
				.replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi, '')
				.replace(/<[^>]+>/g, ' ')
				.replace(/\s+/g, ' ')
		).trim(),
		images: [
			...new Set(
				[...html.matchAll(/(?:src|data-src)=["']([^"']+)["']/g)]
					.map((m) => decode(m[1]))
					.filter((url) => url.startsWith(base + 'wp-content/uploads/'))
			)
		]
	});
}
await mkdir('content', { recursive: true });
await writeFile('content/source-snapshot.json', JSON.stringify(records, null, 2) + '\n');
const assets = {
	logo: '2024/10/sany_aceh_tour_blue.png',
	favicon: '2026/01/logo-sany-aceh-tour-150x150.png',
	hero: '2024/10/Masjid-Raya-Baiturrahman-768x576.jpeg',
	banda: '2024/10/Museum-Aceh_Rumoh-Aceh-768x354.jpeg',
	kapal: '2024/10/Kapal-diatas-Rumah-768x576.jpeg',
	sabang: '2024/10/Sabang_Pantai-Ujong-Kareung_473.jpg',
	takengon: '2024/10/IMG_20231021_Burtelege-768x432.jpg',
	museum: '2024/10/Museum-Tsunami_3-768x1024.jpeg',
	rental1: '2024/10/car_rental_1.png',
	rental2: '2024/10/car_rental_2.png',
	dolphin: '2025/04/Dolphin-768x484.jpg',
	articlePrice: '2025/04/harga-pakej-trip-murah-aceh-min.jpg',
	articleSabang: '2025/04/informasi-trip-aceh-pulau-sabang-min.jpg'
};
const gallery = records
	.find((r) => r.url === base + 'gallery/')
	.images.filter((url) => !url.includes('sany_aceh_tour_blue'))
	.slice(0, 12);
gallery.forEach((url, i) => {
	assets[`gallery${i + 1}`] = url.replace(base + 'wp-content/uploads/', '');
});
await mkdir('static/images/sany', { recursive: true });
const manifest = {};
for (const [key, path] of Object.entries(assets)) {
	const url = base + 'wp-content/uploads/' + path;
	const response = await fetch(url);
	if (!response.ok || !response.headers.get('content-type')?.startsWith('image/'))
		throw new Error(`Image unavailable: ${url}`);
	const ext = path.split('.').pop();
	const file = `/images/sany/${key}.${ext}`;
	const bytes = Buffer.from(await response.arrayBuffer());
	await writeFile('static' + file, bytes);
	manifest[key] = { src: file, sourceUrl: url, bytes: bytes.length };
}
await writeFile('src/lib/data/assets.json', JSON.stringify(manifest, null, 2) + '\n');
console.log(
	`Captured ${records.length} source pages and ${Object.keys(manifest).length} local images.`
);
