<script lang="ts">
	import { page } from '$app/state';
	import CopyEmailButton from '#lib/components/CopyEmailButton.svelte';
	import { site } from '#lib/data/site.ts';
	import '#lib/styles/global.css';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
	let menuOpen = $state(false);

	const navItems = [
		{ href: '/', label: 'Home' },
		{ href: '/projects', label: 'Projects' },
		{ href: '/homelab', label: 'Homelab' },
		{ href: '/writeups', label: 'Writeups' },
		{ href: '/resume', label: 'Resume' }
	];

	function isActive(href: string, pathname: string): boolean {
		if (href === '/') return pathname === '/';
		return pathname === href || pathname.startsWith(`${href}/`);
	}

	const ogUrl = $derived(`https://${site.domain}${page.url.pathname}`);
	const ogImage = `https://${site.domain}/images/og-card.png`;
	const ogDescription = `${site.name} (${site.handle}): ${site.role}. CompTIA Network+, Fedora Linux homelab, C++ security projects, and resume.`;
</script>

<svelte:head>
	<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32.png" />
	<link rel="icon" type="image/png" sizes="128x128" href="/favicon.png" />
	<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
	<meta name="author" content={site.name} />

	<!-- OpenGraph / Social Link Preview -->
	<meta property="og:type" content="website" />
	<meta property="og:site_name" content="{site.name} | {site.domain}" />
	<meta property="og:url" content={ogUrl} />
	<meta property="og:title" content="{site.name} | {site.domain}" />
	<meta property="og:description" content={ogDescription} />
	<meta property="og:image" content={ogImage} />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />

	<!-- Twitter / Discord Large Card -->
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content="{site.name} | {site.domain}" />
	<meta name="twitter:description" content={ogDescription} />
	<meta name="twitter:image" content={ogImage} />
</svelte:head>

<div class="site-shell">
	<header class="site-header no-print">
		<div class="container header-inner">
			<a href="/" class="brand" onclick={() => (menuOpen = false)}>
				<span class="brand-dot" aria-hidden="true"></span>
				<span class="brand-name">{site.name}</span>
				<span class="brand-sep" aria-hidden="true">|</span>
				<span class="brand-text mono">{site.domain}</span>
			</a>

			<nav class="nav-desktop" aria-label="Main navigation">
				{#each navItems as item (item.href)}
					<a
						href={item.href}
						class="nav-link"
						class:active={isActive(item.href, page.url.pathname)}
					>
						{item.label}
					</a>
				{/each}
			</nav>

			<div class="header-actions">
				<a
					href={site.links.github}
					target="_blank"
					rel="noreferrer"
					class="icon-link"
					aria-label="GitHub"
					title="GitHub"
				>
					<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
						<path
							d="M12 2C6.48 2 2 6.58 2 12.26c0 4.54 2.87 8.39 6.84 9.75.5.09.68-.22.68-.49 0-.24-.01-.88-.01-1.72-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.89 1.57 2.34 1.12 2.91.85.09-.66.35-1.12.63-1.38-2.22-.26-4.56-1.14-4.56-5.08 0-1.12.39-2.04 1.03-2.76-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05A9.3 9.3 0 0 1 12 6.84c.85 0 1.71.12 2.51.35 1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.64 1.03 2.76 0 3.95-2.34 4.82-4.57 5.07.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.81 0 .27.18.59.69.49A10.27 10.27 0 0 0 22 12.26C22 6.58 17.52 2 12 2Z"
						/>
					</svg>
				</a>
				<a
					href={site.links.linkedin}
					target="_blank"
					rel="noreferrer"
					class="icon-link"
					aria-label="LinkedIn"
					title="LinkedIn"
				>
					<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
						<path
							d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z"
						/>
					</svg>
				</a>

				<button
					type="button"
					class="menu-toggle"
					aria-label="Toggle navigation"
					aria-expanded={menuOpen}
					onclick={() => (menuOpen = !menuOpen)}
				>
					<span></span>
					<span></span>
				</button>
			</div>
		</div>

		{#if menuOpen}
			<nav class="nav-mobile container" aria-label="Mobile navigation">
				{#each navItems as item (item.href)}
					<a
						href={item.href}
						class="mobile-link"
						class:active={isActive(item.href, page.url.pathname)}
						onclick={() => (menuOpen = false)}
					>
						{item.label}
					</a>
				{/each}
			</nav>
		{/if}
	</header>

	<main class="site-main">
		{@render children()}
	</main>

	<footer class="site-footer no-print">
		<div class="container footer-inner">
			<div class="footer-left">
				<span class="mono footer-domain">{site.domain}</span>
				<span class="footer-sep">·</span>
				<span>{site.name} · {site.location}</span>
				<CopyEmailButton compact label={site.email} />
			</div>
			<div class="footer-links mono">
				<a href={site.links.github} target="_blank" rel="noreferrer">GitHub</a>
				<a href={site.links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
				<a href={site.links.networkPlusBadge} target="_blank" rel="noreferrer">Network+</a>
				<a href="/writeups">Writeups</a>
				<a href="/resume">Resume</a>
			</div>
		</div>
	</footer>
</div>

<style>
	.site-shell {
		min-height: 100vh;
		display: flex;
		flex-direction: column;
	}

	.site-header {
		position: sticky;
		top: 0;
		z-index: 40;
		background: rgba(3, 3, 5, 0.84);
		backdrop-filter: blur(14px);
		border-bottom: 1px solid var(--border);
	}

	.header-inner {
		height: 64px;
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 1.25rem;
	}

	.brand {
		display: inline-flex;
		align-items: center;
		gap: 0.55rem;
		font-weight: 600;
		font-size: 0.96rem;
		letter-spacing: -0.01em;
		white-space: nowrap;
	}

	.brand-name {
		font-family: var(--font-display);
		color: var(--text);
	}

	.brand-sep {
		color: var(--text-dim);
		font-weight: 400;
	}

	.brand-text {
		color: var(--text-muted);
		font-size: 0.88rem;
		font-weight: 500;
	}

	.brand-dot {
		width: 10px;
		height: 10px;
		border-radius: 50%;
		background: var(--gradient-accent);
		box-shadow: 0 0 14px rgba(245, 197, 66, 0.55);
	}

	.nav-desktop {
		display: flex;
		align-items: center;
		gap: 0.3rem;
	}

	.nav-link {
		padding: 0.42rem 0.78rem;
		border-radius: 8px;
		font-size: 0.89rem;
		color: var(--text-muted);
		transition:
			color 0.18s ease,
			background-color 0.18s ease;
	}

	.nav-link:hover {
		color: var(--text);
		background: rgba(255, 255, 255, 0.05);
	}

	.nav-link.active {
		color: var(--text);
		background: rgba(245, 197, 66, 0.1);
		box-shadow: inset 0 0 0 1px rgba(245, 197, 66, 0.24);
	}

	.header-actions {
		display: flex;
		align-items: center;
		gap: 0.4rem;
	}

	.icon-link {
		width: 36px;
		height: 36px;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		border-radius: 9px;
		color: var(--text-muted);
		border: 1px solid transparent;
		transition:
			color 0.18s ease,
			border-color 0.18s ease,
			background-color 0.18s ease;
	}

	.icon-link:hover {
		color: var(--gold);
		border-color: var(--border);
		background: rgba(255, 255, 255, 0.04);
	}

	.menu-toggle {
		display: none;
		width: 38px;
		height: 38px;
		border-radius: 9px;
		border: 1px solid var(--border);
		background: rgba(255, 255, 255, 0.03);
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: 5px;
		cursor: pointer;
	}

	.menu-toggle span {
		display: block;
		width: 16px;
		height: 1.5px;
		background: var(--text);
	}

	.nav-mobile {
		display: none;
		padding-bottom: 1rem;
		gap: 0.35rem;
	}

	.mobile-link {
		display: block;
		padding: 0.65rem 0.9rem;
		border-radius: 8px;
		color: var(--text-muted);
		font-size: 0.95rem;
	}

	.mobile-link.active {
		color: var(--gold);
		background: rgba(245, 197, 66, 0.09);
	}

	.site-main {
		flex: 1;
	}

	.site-footer {
		margin-top: 5rem;
		border-top: 1px solid var(--border);
		padding: 1.75rem 0;
		color: var(--text-dim);
		font-size: 0.85rem;
	}

	.footer-inner {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
	}

	.footer-left {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.6rem;
	}

	.footer-domain {
		color: var(--text-muted);
	}

	.footer-links {
		display: flex;
		flex-wrap: wrap;
		gap: 1.1rem;
		font-size: 0.8rem;
	}

	.footer-links a:hover {
		color: var(--gold);
	}

	@media (max-width: 820px) {
		.nav-desktop {
			display: none;
		}

		.menu-toggle {
			display: inline-flex;
		}

		.nav-mobile {
			display: flex;
			flex-direction: column;
		}
	}

	@media (max-width: 480px) {
		.brand-sep,
		.brand-text {
			display: none;
		}
	}
</style>
