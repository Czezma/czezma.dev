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
			<span class="error-kicker mono">HTTP {statusCode}</span>
			<h1 class="error-code mono">{statusCode}</h1>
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
			<img
				src="/images/tails-404.png"
				alt=""
				class="tails-404-img"
				width="380"
				height="380"
			/>
		</div>
	</div>
</section>

<style>
	.error-wrap {
		padding: clamp(2.75rem, 7vw, 4.75rem) 0;
	}

	.error-grid {
		display: grid;
		grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr);
		align-items: center;
		gap: 2.5rem;
	}

	.error-kicker {
		font-size: 0.78rem;
		color: var(--gold);
	}

	.error-code {
		font-size: clamp(3.5rem, 10vw, 5.5rem);
		line-height: 1;
		margin-top: 0.35rem;
		color: var(--text);
	}

	.error-title {
		margin-top: 0.75rem;
		font-size: clamp(1.25rem, 2.8vw, 1.65rem);
		font-weight: 600;
	}

	.error-desc {
		margin-top: 0.7rem;
		color: var(--text-muted);
		max-width: 50ch;
	}

	.terminal-box {
		margin-top: 1.4rem;
		padding: 0.9rem 1.05rem;
		border-radius: var(--radius-md);
		background: var(--bg-card);
		border: 1px solid var(--border);
		display: flex;
		flex-direction: column;
		gap: 0.3rem;
		font-size: 0.8rem;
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
		margin-top: 1.6rem;
		display: flex;
		flex-wrap: wrap;
		gap: 0.55rem;
	}

	.error-art {
		display: flex;
		align-items: center;
		justify-content: center;
		pointer-events: none;
		user-select: none;
	}

	.tails-404-img {
		width: min(100%, 360px);
		height: auto;
	}

	@media (max-width: 860px) {
		.error-grid {
			grid-template-columns: 1fr;
		}

		.error-art {
			order: -1;
		}

		.tails-404-img {
			width: min(68%, 250px);
		}
	}
</style>
