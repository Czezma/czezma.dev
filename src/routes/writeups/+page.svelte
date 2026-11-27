<script lang="ts">
	import { site } from '#lib/data/site.ts';
	import { writeups, type WriteupCategory } from '#lib/data/writeups.ts';

	type Filter = 'all' | WriteupCategory;
	let activeFilter = $state<Filter>('all');

	const filters: { id: Filter; label: string }[] = [
		{ id: 'all', label: 'All' },
		{ id: 'homelab', label: 'Homelab' },
		{ id: 'cybersecurity', label: 'Cybersecurity' },
		{ id: 'networking', label: 'Networking' }
	];

	const filtered = $derived(
		activeFilter === 'all' ? writeups : writeups.filter((w) => w.category === activeFilter)
	);
</script>

<svelte:head>
	<title>Writeups · {site.name} | {site.domain}</title>
	<meta
		name="description"
		content="Technical lab notes, Linux homelab walkthroughs, and cybersecurity writeups by {site.name}."
	/>
</svelte:head>

<section class="page-hero">
	<div class="container">
		<span class="eyebrow">Lab Notes</span>
		<h1>Writeups</h1>
		<p>
			Technical notes from building my Fedora Linux homelab, hardening containers with SELinux and
			firewalld, and writing C++ security utilities.
		</p>

		<div class="filter-bar" role="tablist" aria-label="Filter writeups by topic">
			{#each filters as f (f.id)}
				<button
					type="button"
					role="tab"
					aria-selected={activeFilter === f.id}
					class="filter-btn mono"
					class:active={activeFilter === f.id}
					onclick={() => (activeFilter = f.id)}
				>
					{f.label}
				</button>
			{/each}
		</div>
	</div>
</section>

<section class="container">
	{#if filtered.length === 0}
		<div class="card empty-state mono">No writeups in this category yet. Check back soon.</div>
	{:else}
		<div class="writeups-list">
			{#each filtered as post (post.slug)}
				<a href="/writeups/{post.slug}" class="card card-interactive writeup-card">
					<div class="meta-row mono">
						<span class="tag tag-accent">{post.category}</span>
						<span class="meta-dim">{post.date} · {post.readTime}</span>
					</div>

					<h2>{post.title}</h2>
					<p class="summary">{post.summary}</p>

					<div class="bottom-row">
						<div class="tag-row">
							{#each post.tags as tag (tag)}
								<span class="tag">{tag}</span>
							{/each}
						</div>
						<span class="mono read-more">Read writeup →</span>
					</div>
				</a>
			{/each}
		</div>
	{/if}
</section>

<style>
	.filter-bar {
		margin-top: 1.6rem;
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
	}

	.filter-btn {
		padding: 0.45rem 0.9rem;
		border-radius: 9px;
		font-size: 0.82rem;
		color: var(--text-muted);
		background: rgba(255, 255, 255, 0.035);
		border: 1px solid var(--border);
		cursor: pointer;
		transition:
			color 0.18s ease,
			border-color 0.18s ease,
			background-color 0.18s ease;
	}

	.filter-btn:hover {
		color: var(--text);
		border-color: var(--border-hover);
	}

	.filter-btn.active {
		color: var(--gold);
		background: rgba(245, 197, 66, 0.11);
		border-color: rgba(245, 197, 66, 0.35);
	}

	.writeups-list {
		display: flex;
		flex-direction: column;
		gap: 1.25rem;
	}

	.writeup-card {
		display: flex;
		flex-direction: column;
		gap: 0.85rem;
	}

	.meta-row {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem;
		font-size: 0.78rem;
	}

	.meta-dim {
		color: var(--text-dim);
	}

	.writeup-card h2 {
		font-size: clamp(1.25rem, 2.5vw, 1.55rem);
	}

	.summary {
		color: var(--text-muted);
		max-width: 76ch;
		font-size: 0.96rem;
	}

	.bottom-row {
		margin-top: 0.25rem;
		padding-top: 0.9rem;
		border-top: 1px solid var(--border);
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.85rem;
	}

	.read-more {
		font-size: 0.82rem;
		color: var(--gold);
	}

	.empty-state {
		color: var(--text-muted);
		font-size: 0.88rem;
	}
</style>
