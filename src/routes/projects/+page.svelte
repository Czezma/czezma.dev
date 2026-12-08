<script lang="ts">
	import { projects, site, type ProjectCategory } from '#lib/data/site.ts';

	type Filter = 'all' | ProjectCategory;

	let activeFilter = $state<Filter>('all');

	const filters: { id: Filter; label: string }[] = [
		{ id: 'all', label: 'All' },
		{ id: 'cyber', label: 'Software & Cyber' },
		{ id: 'homelab', label: 'Linux & Homelab' }
	];

	const filteredProjects = $derived(
		activeFilter === 'all' ? projects : projects.filter((p) => p.category === activeFilter)
	);
</script>

<svelte:head>
	<title>Projects · {site.name} | {site.domain}</title>
	<meta
		name="description"
		content="Cybersecurity utilities, Linux homelab deployments, and software projects by {site.name}."
	/>
</svelte:head>

<section class="page-hero">
	<div class="container">
		<h1>Projects</h1>
		<p>
			Things I've built to solve my own annoyances or get hands-on practice with what I'm studying
			for Network+ and Security+.
		</p>

		<div class="filter-bar" role="tablist" aria-label="Filter projects by category">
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
	<div class="project-list">
		{#each filteredProjects as project (project.slug)}
			<article class="project-entry">
				<div class="item-header">
					<div>
						<div class="meta-line mono">
							<span class="cat-label">{project.category}</span>
							<span class="sep" aria-hidden="true">·</span>
							<span
								class="status-label"
								class:is-live={project.status === 'Deployed' || project.status === 'Live' || project.status === 'Complete'}
								class:is-wip={project.status === 'In Progress'}
							>
								{project.status}
							</span>
						</div>
						<h2>{project.name}</h2>
						<p class="tagline">{project.tagline}</p>
					</div>

					<div class="item-links mono">
						{#if project.repoUrl}
							<a href={project.repoUrl} target="_blank" rel="noreferrer" class="btn btn-secondary">
								GitHub ↗
							</a>
						{/if}
						{#if project.writeupSlug}
							<a href="/writeups/{project.writeupSlug}" class="btn btn-secondary">Writeup →</a>
						{/if}
						{#if project.category === 'homelab'}
							<a href="/homelab" class="btn btn-secondary">Homelab →</a>
						{/if}
					</div>
				</div>

				<p class="description">{project.description}</p>

				<ul class="highlights">
					{#each project.highlights as point (point)}
						<li>{point}</li>
					{/each}
				</ul>

				<p class="stack-line mono">{project.stack.join(' · ')}</p>
			</article>
		{/each}
	</div>
</section>

<style>
	.project-list {
		display: flex;
		flex-direction: column;
	}

	.project-entry {
		padding: 2rem 0;
		border-bottom: 1px solid var(--border);
		display: flex;
		flex-direction: column;
		gap: 0.85rem;
	}

	.project-entry:first-child {
		padding-top: 0;
	}

	.item-header {
		display: flex;
		flex-wrap: wrap;
		align-items: flex-start;
		justify-content: space-between;
		gap: 1rem;
	}

	.meta-line {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		font-size: 0.76rem;
		margin-bottom: 0.4rem;
	}

	.cat-label {
		color: var(--gold);
	}

	.sep {
		color: var(--border-hover);
	}

	.item-header h2 {
		font-size: 1.35rem;
		font-weight: 600;
	}

	.tagline {
		margin-top: 0.25rem;
		color: var(--text-muted);
		font-size: 0.94rem;
	}

	.item-links {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
	}

	.description {
		color: var(--text);
		opacity: 0.92;
		font-size: 0.95rem;
		max-width: 74ch;
	}

	.highlights {
		margin: 0;
		padding-left: 1.15rem;
		display: flex;
		flex-direction: column;
		gap: 0.4rem;
		color: var(--text-muted);
		font-size: 0.92rem;
		max-width: 76ch;
	}

	.highlights li::marker {
		color: var(--crimson);
	}

	.stack-line {
		font-size: 0.76rem;
		color: var(--text-dim);
		margin-top: 0.15rem;
	}
</style>
