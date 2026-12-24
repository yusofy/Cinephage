import type { RequestHandler } from './$types';
import { requireAdmin, requireAuth } from '#lib/server/auth/authorization.js';
import { isMusicEnabled, setMusicEnabled } from '#lib/server/settings/music-enabled.js';
import { musicEnabledUpdateSchema } from '#lib/validation/schemas.js';

export const GET: RequestHandler = async (event) => {
	const authError = requireAuth(event);
	if (authError) return authError;

	return Response.json({ musicEnabled: await isMusicEnabled() });
};

export const POST: RequestHandler = async (event) => {
	const authError = requireAdmin(event);
	if (authError) return authError;

	let data: unknown;
	try {
		data = await event.request.json();
	} catch {
		return Response.json({ error: 'Invalid JSON body' }, { status: 400 });
	}

	const parsed = musicEnabledUpdateSchema.safeParse(data);
	if (!parsed.success) {
		return Response.json(
			{ error: 'Validation failed', details: parsed.error.flatten() },
			{ status: 400 }
		);
	}

	await setMusicEnabled(parsed.data.musicEnabled);
	return Response.json({ success: true, musicEnabled: parsed.data.musicEnabled });
};
