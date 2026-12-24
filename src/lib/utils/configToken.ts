/**
 * Спільний розбір токенів конфігурації студій брендбуку (`VCH1:…`, `VQR1:…`).
 * Вхід приходить від людини (буфер обміну, посилання), тому кожен крок може
 * зламатись: функції повертають причину відмови і ніколи не кидають виняток.
 */

export function toBase64(str: string): string {
	const bytes = new TextEncoder().encode(str);
	let binary = '';
	for (const byte of bytes) binary += String.fromCharCode(byte);
	return btoa(binary);
}

export function fromBase64(b64: string): string {
	const bytes = Uint8Array.from(atob(b64), (ch) => ch.charCodeAt(0));
	return new TextDecoder('utf-8', { fatal: true }).decode(bytes);
}

export type ConfigObjectResult =
	| { ok: true; value: Record<string, unknown> }
	| { ok: false; reason: 'empty' | 'unreadable' | 'not-an-object' };

/**
 * Дістає JSON-об'єкт конфігурації з повідомлення, посилання, чистого токена або сирого JSON.
 */
export function readConfigObject(
	input: string,
	{ prefix, param }: { prefix: string; param: string }
): ConfigObjectResult {
	if (!input || typeof input !== 'string') return { ok: false, reason: 'empty' };

	let value: unknown;
	try {
		let token = input.trim();
		const fromUrl = token.match(new RegExp(`[?&]${param}=([A-Za-z0-9+/=_%-]+)`, 'i'))?.[1];
		if (fromUrl) token = decodeURIComponent(fromUrl);

		const encoded = token.match(new RegExp(`${prefix}:([A-Za-z0-9+/=_-]+)`))?.[1];
		value = JSON.parse(encoded ? fromBase64(encoded) : token);
	} catch {
		return { ok: false, reason: 'unreadable' };
	}

	if (!value || typeof value !== 'object' || Array.isArray(value)) {
		return { ok: false, reason: 'not-an-object' };
	}
	return { ok: true, value: value as Record<string, unknown> };
}

/**
 * Шукає токен у `?param=…` або всередині хеша `#section?param=…`.
 */
export function readTokenFromUrl(
	{ search, hash }: { search: string; hash: string },
	param: string
): string | null {
	const direct = new URLSearchParams(search).get(param);
	if (direct) return direct;
	const hashQuery = hash.split('?')[1];
	return hashQuery ? new URLSearchParams(hashQuery).get(param) : null;
}

/** Число в межах [min, max]; усе, що не є скінченним числом, стає запасним значенням. */
export function clampedNumber(raw: unknown, min: number, max: number, fallback: number): number {
	const n = Number(raw ?? fallback);
	return Number.isFinite(n) ? Math.max(min, Math.min(max, n)) : fallback;
}
