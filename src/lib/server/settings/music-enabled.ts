import { db } from '#lib/server/db/index.js';
import { settings } from '#lib/server/db/schema.js';
import { eq } from 'drizzle-orm';

/**
 * Instance-wide switch for the music library. On by default: only an explicit
 * 'false' turns it off, so existing installs keep music without a migration.
 * Off hides every music surface in the UI and stops the music background work;
 * the music data itself is left untouched, so turning it back on restores it.
 */
export const MUSIC_ENABLED_KEY = 'music_enabled';

export async function isMusicEnabled(): Promise<boolean> {
	const row = await db
		.select({ value: settings.value })
		.from(settings)
		.where(eq(settings.key, MUSIC_ENABLED_KEY))
		.get();

	return row?.value !== 'false';
}

export async function setMusicEnabled(enabled: boolean): Promise<void> {
	const value = enabled ? 'true' : 'false';
	await db
		.insert(settings)
		.values({ key: MUSIC_ENABLED_KEY, value })
		.onConflictDoUpdate({ target: settings.key, set: { value } });
}
