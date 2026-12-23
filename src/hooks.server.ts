import type { Handle } from '@sveltejs/kit/hooks';
import { renderTerminalRoute } from '#lib/server/terminal.ts';

const CLI_UA_RE =
	/^(?:curl|wget|httpie|xh|fetch|libcurl)\b|\b(?:WindowsPowerShell|PowerShell)\//i;

const STATIC_EXT_RE =
	/\.(?:css|js|mjs|map|json|xml|txt|ico|png|jpe?g|gif|webp|svg|woff2?|ttf|eot|pdf|mp4|webm|wasm)$/i;

function shouldServeTerminal(request: Request, url: URL): boolean {
	if (request.method !== 'GET' && request.method !== 'HEAD') {
		return false;
	}

	const path = url.pathname;
	if (path.startsWith('/_app/') || STATIC_EXT_RE.test(path)) {
		return false;
	}

	if (url.searchParams.has('html') || url.searchParams.get('format') === 'html') {
		return false;
	}

	if (url.searchParams.has('tty') || url.searchParams.has('cli')) {
		return true;
	}

	const ua = request.headers.get('user-agent') ?? '';
	if (!CLI_UA_RE.test(ua)) {
		return false;
	}

	// If a CLI explicitly requests HTML (e.g., curl -H "Accept: text/html"), respect it.
	const accept = (request.headers.get('accept') ?? '').toLowerCase();
	if (accept.includes('text/html') && !accept.includes('text/plain') && !accept.includes('*/*')) {
		return false;
	}

	return true;
}

export const handle: Handle = async ({ event, resolve }) => {
	const { request, url } = event;

	if (shouldServeTerminal(request, url)) {
		const plain =
			url.searchParams.has('plain') ||
			url.searchParams.get('color') === '0' ||
			url.searchParams.get('color') === 'false';

		const { status, body } = renderTerminalRoute(url.pathname, { color: !plain });

		return new Response(request.method === 'HEAD' ? null : body, {
			status,
			headers: {
				'content-type': 'text/plain; charset=utf-8',
				'cache-control': 'private, no-store',
				vary: 'User-Agent, Accept'
			}
		});
	}

	const response = await resolve(event);
	// Ensure downstream caches never mix browser HTML and CLI terminal responses.
	const existingVary = response.headers.get('vary');
	if (!existingVary) {
		response.headers.set('vary', 'User-Agent, Accept');
	} else if (!existingVary.toLowerCase().includes('user-agent')) {
		response.headers.set('vary', `${existingVary}, User-Agent`);
	}
	return response;
};
