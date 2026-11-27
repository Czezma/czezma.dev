<script lang="ts">
	import { page } from '$app/state';
	import { site } from '#lib/data/site.ts';

	const statusCode = $derived(page.status ?? 404);
	const isNotFound = $derived(statusCode === 404);
</script>

<svelte:head>
	<title>{statusCode} · {site.name} | {site.domain}</title>
</svelte:head>

<section class="error-wrap">
	<div class="container error-grid">
		<div class="error-copy">
			<span class="eyebrow">HTTP {statusCode}</span>
			<h1 class="error-code gradient-text">{statusCode}</h1>
			<h2 class="error-title">
				{#if isNotFound}
					Looks like this route flew off the radar.
				{:else}
					Something unexpected happened.
				{/if}
			</h2>
			<p class="error-desc">
				{#if isNotFound}
					The page you're looking for doesn't exist on {site.domain}, or maybe it moved while I was
					reconfiguring the lab.
				{:else}
					{page.error?.message || 'An unexpected error occurred while loading this page.'}
				{/if}
			</p>

			<div class="terminal-box mono">
				<span class="prompt">$</span>
				<span>curl -I https://{site.domain}{page.url.pathname}</span>
				<span class="resp">HTTP/2 {statusCode} {isNotFound ? 'Not Found' : 'Error'}</span>
			</div>

			<div class="error-actions">
				<a href="/" class="btn btn-primary">Back to Home</a>
				<a href="/projects" class="btn btn-secondary">Projects</a>
				<a href="/homelab" class="btn btn-secondary">Homelab</a>
				<a href="/writeups" class="btn btn-secondary">Writeups</a>
				<a href="/resume" class="btn btn-secondary">Resume</a>
			</div>
		</div>

		<div class="error-art" aria-hidden="true">
			<div class="error-glow"></div>
			<img
				src="/images/tails-404.png"
				alt=""
				class="tails-404-img"
				width="420"
				height="420"
			/>
		</div>
	</div>
</section>

<style>
	.error-wrap {
		padding: clamp(3rem, 8vw, 5.5rem) 0;
	}

	.error-grid {
		display: grid;
		grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.9fr);
		align-items: center;
		gap: 2.5rem;
	}

	.error-code {
		font-size: clamp(4rem, 11vw, 6.75rem);
		line-height: 0.95;
		margin-top: 0.35rem;
	}

	.error-title {
		margin-top: 0.75rem;
		font-size: clamp(1.35rem, 3vw, 1.85rem);
	}

	.error-desc {
		margin-top: 0.75rem;
		color: var(--text-muted);
		max-width: 50ch;
	}

	.terminal-box {
		margin-top: 1.5rem;
		padding: 0.95rem 1.1rem;
		border-radius: 12px;
		background: rgba(12, 12, 19, 0.9);
		border: 1px solid var(--border);
		display: flex;
		flex-direction: column;
		gap: 0.35rem;
		font-size: 0.82rem;
		color: var(--text-muted);
		overflow-x: auto;
	}

	.prompt {
		color: var(--gold);
		margin-right: 0.35rem;
	}

	.terminal-box span:nth-child(2) {
		color: var(--text);
	}

	.resp {
		color: var(--crimson);
	}

	.error-actions {
		margin-top: 1.75rem;
		display: flex;
		flex-wrap: wrap;
		gap: 0.65rem;
	}

	.error-art {
		position: relative;
		display: flex;
		align-items: center;
		justify-content: center;
		pointer-events: none;
		user-select: none;
	}

	.error-glow {
		position: absolute;
		width: 70%;
		height: 70%;
		border-radius: 50%;
		background: radial-gradient(
			circle,
			rgba(245, 197, 66, 0.055) 0%,
			rgba(220, 74, 52, 0.04) 48%,
			rgba(155, 31, 169, 0.045) 76%,
			transparent 100%
		);
		filter: blur(44px);
	}

	.tails-404-img {
		position: relative;
		z-index: 1;
		width: min(100%, 410px);
		height: auto;
		opacity: 0.98;
	}

	@media (max-width: 860px) {
		.error-grid {
			grid-template-columns: 1fr;
		}

		.error-art {
			order: -1;
		}

		.tails-404-img {
			width: min(72%, 270px);
		}
	}
</style>
