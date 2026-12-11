import { error } from '@sveltejs/kit';
import { tours } from '$lib/data/tours';
import type { PageLoad } from './$types';
export const load: PageLoad = ({ params }) => {
	const tour = tours.find((t) => t.slug === params.slug);
	if (!tour) error(404, 'Paket wisata tidak ditemukan');
	return { tour };
};
