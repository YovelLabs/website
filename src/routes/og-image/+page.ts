import { dev } from '$app/env';
import { error } from '@sveltejs/kit';

// the link preview picture is made from this page; it only opens while developing
export const load = () => {
	if (!dev) error(404);
};
