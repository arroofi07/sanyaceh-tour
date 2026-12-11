import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';

const base = process.env.SITE_URL ?? 'http://127.0.0.1:5173';
const browser = await chromium.launch({
	headless: true,
	...(process.env.BROWSER_CHANNEL ? { channel: process.env.BROWSER_CHANNEL } : {})
});
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
page.setDefaultNavigationTimeout(60000);
page.setDefaultTimeout(20000);
await page.route('https://fonts.googleapis.com/**', (route) => route.abort());
await page.route('https://fonts.gstatic.com/**', (route) => route.abort());
const errors = [];
page.on('pageerror', (error) => errors.push(error.message));
await mkdir('tmp', { recursive: true });
try {
	for (const route of ['/', '/tours', '/about', '/contact', '/car-rental', '/gallery', '/blog']) {
		console.log('Checking', route);
		const response = await page.goto(base + route, { waitUntil: 'domcontentloaded' });
		assert.equal(response.status(), 200, route);
		await page.locator('h1').waitFor();
		await page.waitForTimeout(300);
		assert.equal(await page.locator('h1').count(), 1, route);
		const text = await page.locator('body').innerText();
		assert(!/NusaTravel|Cititours|50K|hello@|Rp\s?0/.test(text), `Placeholder content on ${route}`);
		const brokenImages = await page.locator('img').evaluateAll(async (images) => {
			await Promise.all(
				images.map((image) => {
					image.loading = 'eager';
					return image.decode().catch(() => {});
				})
			);
			return images.filter((image) => !image.naturalWidth).map((image) => image.src);
		});
		assert.deepEqual(brokenImages, [], `Images on ${route}`);
		assert((await page.locator('a[href*="wa.me/6285260193393"]').count()) > 0);
	}
	console.log('Checking filters');
	await page.goto(base + '/tours?destination=sabang', { waitUntil: 'domcontentloaded' });
	await page.waitForFunction(() => document.querySelectorAll('main article').length === 2);
	await page.getByRole('combobox', { name: 'Durasi', exact: true }).selectOption('5');
	await page.waitForFunction(() => document.querySelectorAll('main article').length === 1);
	await page.getByLabel('Cari paket').fill('tidak ada paket');
	await page.getByText('Paket belum ditemukan', { exact: true }).waitFor();
	await page.getByRole('button', { name: 'Reset pencarian' }).click();
	await page.waitForFunction(() => document.querySelectorAll('main article').length === 5);
	const links = await page
		.locator('main article h3 a')
		.evaluateAll((nodes) => nodes.map((node) => node.getAttribute('href')));
	for (const href of links) {
		console.log('Checking package', href);
		assert.equal((await page.goto(base + href, { waitUntil: 'domcontentloaded' })).status(), 200);
		await page.getByRole('heading', { name: 'Rencanakan perjalanan' }).waitFor();
		if (href.includes('4hari-3malam-banda-aceh-pulau-sabang')) {
			assert.equal(await page.locator('details').count(), 8);
			await page.getByText('Alternatif: menyeberang sore hari', { exact: true }).waitFor();
		}
		if (href.includes('takengon')) assert.equal(await page.locator('details').count(), 0);
	}
	await page.evaluate(() => {
		window.open = (url) => {
			window.__openedUrl = String(url);
			return null;
		};
	});
	await page.getByLabel('Jumlah peserta').fill('4');
	await page.getByRole('button', { name: 'Konsultasi via WhatsApp' }).click();
	let target = new URL(await page.evaluate(() => window.__openedUrl));
	assert.equal(target.hostname, 'wa.me');
	assert.equal(target.pathname, '/6285260193393');
	assert(target.searchParams.get('text').includes('4 orang'));
	const unknown = await page.goto(base + '/tours/tidak-ada', { waitUntil: 'domcontentloaded' });
	assert.equal(unknown.status(), 404);
	await page.goto(base + '/contact', { waitUntil: 'domcontentloaded' });
	await page.evaluate(() => {
		window.open = (url) => {
			window.__openedUrl = String(url);
			return null;
		};
	});
	await page.getByLabel('Nama Anda').fill('Pengunjung Uji');
	await page.getByLabel('Rencana perjalanan').fill('Saya ingin ke Sabang bersama keluarga.');
	await page.getByRole('button', { name: 'Lanjutkan ke WhatsApp' }).click();
	target = new URL(await page.evaluate(() => window.__openedUrl));
	assert(target.searchParams.get('text').includes('Pengunjung Uji'));
	assert(target.searchParams.get('text').includes('Sabang'));
	await page.goto(base, { waitUntil: 'domcontentloaded' });
	await page.screenshot({ path: 'tmp/home-desktop.png', fullPage: true });
	await page.setViewportSize({ width: 390, height: 844 });
	await page.getByRole('button', { name: 'Buka menu' }).click();
	await page.locator('#mobile-navigation').getByRole('link', { name: 'Rental Mobil' }).click();
	await page.waitForURL('**/car-rental');
	assert.equal(await page.locator('#mobile-navigation').count(), 0);
	for (const route of ['/', '/tours', '/contact', '/gallery', links[0]]) {
		await page.goto(base + route, { waitUntil: 'domcontentloaded' });
		const overflow = await page.evaluate(
			() => document.documentElement.scrollWidth > window.innerWidth
		);
		assert.equal(overflow, false, `Horizontal overflow on mobile ${route}`);
	}
	await page.goto(base, { waitUntil: 'domcontentloaded' });
	await page.screenshot({ path: 'tmp/home-mobile.png', fullPage: true });
	assert.deepEqual(errors, [], 'Browser errors');
	console.log(
		'PASS: pages, images, filters, five package details, itinerary alternatives, 404, WhatsApp messages, mobile navigation and overflow.'
	);
} finally {
	await browser.close();
}
