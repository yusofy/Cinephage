import { redirect } from '@sveltejs/kit';
import type { LayoutServerLoad } from './$types';
import { withBase } from '#lib/paths.js';
import { isMusicEnabled } from '#lib/server/settings/music-enabled.js';

// With music switched off in Settings -> Library, its pages are unreachable:
// a bookmark or stale link lands on the home page instead of a dead screen.
export const load: LayoutServerLoad = async () => {
	if (!(await isMusicEnabled())) {
		throw redirect(307, withBase('/'));
	}
	return {};
};
