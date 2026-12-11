import { readFile, writeFile, unlink } from 'node:fs/promises';
import { resolve, sep } from 'node:path';
import sharp from 'sharp';

const manifestPath = 'src/lib/data/assets.json';
const assets = JSON.parse(await readFile(manifestPath, 'utf8'));
const root = resolve('static/images/sany');
let before = 0;
let after = 0;
for (const [key, asset] of Object.entries(assets)) {
	const oldPath = resolve('static' + asset.src);
	if (!oldPath.startsWith(root + sep)) throw new Error('Unexpected asset path');
	let input = await readFile(oldPath);
	// Prefer full-size originals for the hero and gallery rather than WP thumbnails.
	const fullUrl = asset.sourceUrl.replace(/-\d+x\d+(?=\.[^.]+$)/, '');
	if ((key === 'hero' || key.startsWith('gallery')) && fullUrl !== asset.sourceUrl) {
		try {
			const response = await fetch(fullUrl);
			if (response.ok && response.headers.get('content-type')?.startsWith('image/')) {
				input = Buffer.from(await response.arrayBuffer());
				asset.sourceUrl = fullUrl;
			}
		} catch {
			/* Keep the already downloaded version if the full original is unavailable. */
		}
	}
	before += input.length;
	const { data, info } = await sharp(input)
		.rotate()
		.resize({
			width: key === 'hero' ? 1920 : key === 'logo' ? 360 : 1000,
			withoutEnlargement: true
		})
		.webp({ quality: 82 })
		.toBuffer({ resolveWithObject: true });
	const src = `/images/sany/${key}.webp`;
	await writeFile('static' + src, data);
	Object.assign(asset, { src, bytes: data.length, width: info.width, height: info.height });
	after += data.length;
	if (oldPath !== resolve('static' + src)) await unlink(oldPath);
}
await writeFile(manifestPath, JSON.stringify(assets, null, 2) + '\n');
console.log(
	`Optimized ${Object.keys(assets).length} assets: ${before} source bytes -> ${after} served bytes.`
);
