import { error } from '@sveltejs/kit';
import { getWriteupBySlug } from '#lib/data/writeups.ts';
import type { PageLoad } from './$types';

export const load: PageLoad = ({ params }) => {
	const writeup = getWriteupBySlug(params.slug);
	if (!writeup) {
		error(404, 'Writeup not found');
	}
	return { writeup };
};
