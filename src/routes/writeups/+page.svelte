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
		<h1>Writeups</h1>
		<p>
			Notes from setting up my Fedora home server and Cisco 3560-CX switch, troubleshooting
			firewalld and SELinux, and building my C++ networking and security tools.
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
		<div class="empty-state mono">No writeups in this category yet. Check back soon.</div>
	{:else}
		<div class="writeups-list">
			{#each filtered as post (post.slug)}
				<a href="/writeups/{post.slug}" class="writeup-entry">
					<div class="meta-row mono">
						<span class="cat-label">{post.category}</span>
						<span class="meta-dim">{post.date} · {post.readTime}</span>
					</div>

					<h2>{post.title}</h2>
					<p class="summary">{post.summary}</p>
					<p class="tags-line mono">{post.tags.join(' · ')}</p>
				</a>
			{/each}
		</div>
	{/if}
</section>

<style>
	.writeups-list {
		display: flex;
		flex-direction: column;
	}

	.writeup-entry {
		padding: 1.75rem 0;
		border-bottom: 1px solid var(--border);
		display: flex;
		flex-direction: column;
		gap: 0.55rem;
	}

	.writeup-entry:first-child {
		padding-top: 0;
	}

	.meta-row {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem;
		font-size: 0.76rem;
	}

	.cat-label {
		color: var(--gold);
	}

	.meta-dim {
		color: var(--text-dim);
	}

	.writeup-entry h2 {
		font-size: clamp(1.2rem, 2.4vw, 1.45rem);
		font-weight: 600;
		transition: color 0.15s ease;
	}

	.writeup-entry:hover h2 {
		color: var(--gold);
	}

	.summary {
		color: var(--text-muted);
		max-width: 74ch;
		font-size: 0.94rem;
	}

	.tags-line {
		margin-top: 0.2rem;
		font-size: 0.75rem;
		color: var(--text-dim);
	}

	.empty-state {
		color: var(--text-muted);
		font-size: 0.88rem;
		padding: 1.5rem 0;
	}
</style>
