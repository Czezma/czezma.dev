<script lang="ts">
	import { projects, site, type ProjectCategory } from '#lib/data/site.ts';

	type Filter = 'all' | ProjectCategory;

	let activeFilter = $state<Filter>('all');

	const filters: { id: Filter; label: string }[] = [
		{ id: 'all', label: 'All' },
		{ id: 'cyber', label: 'Cybersecurity' },
		{ id: 'homelab', label: 'Linux & Homelab' },
		{ id: 'software', label: 'Software' }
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
		<span class="eyebrow">Portfolio</span>
		<h1>Projects</h1>
		<p>
			Hands-on cybersecurity tools, containerized Linux homelab services, and software I've built to
			turn concepts into working code.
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
			<article class="card card-interactive project-item">
				<div class="item-header">
					<div>
						<div class="badges">
							<span class="tag tag-accent">{project.category}</span>
							<span
								class="tag"
								class:tag-status={project.status === 'Deployed' || project.status === 'Live'}
								class:tag-wip={project.status === 'In Progress'}
							>
								{project.status}
							</span>
						</div>
						<h2>{project.name}</h2>
						<p class="tagline">{project.tagline}</p>
					</div>

					<div class="item-links">
						{#if project.repoUrl}
							<a href={project.repoUrl} target="_blank" rel="noreferrer" class="btn btn-secondary">
								View on GitHub ↗
							</a>
						{/if}
						{#if project.category === 'homelab'}
							<a href="/homelab" class="btn btn-secondary">Homelab Details →</a>
						{/if}
					</div>
				</div>

				<p class="description">{project.description}</p>
				<p class="outcome">{project.outcome}</p>

				<ul class="highlights">
					{#each project.highlights as point (point)}
						<li>{point}</li>
					{/each}
				</ul>

				<div class="tag-row">
					{#each project.stack as tech (tech)}
						<span class="tag">{tech}</span>
					{/each}
				</div>
			</article>
		{/each}
	</div>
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

	.project-list {
		display: flex;
		flex-direction: column;
		gap: 1.35rem;
	}

	.project-item {
		display: flex;
		flex-direction: column;
		gap: 1rem;
	}

	.item-header {
		display: flex;
		flex-wrap: wrap;
		align-items: flex-start;
		justify-content: space-between;
		gap: 1rem;
	}

	.badges {
		display: flex;
		gap: 0.45rem;
		margin-bottom: 0.55rem;
	}

	.item-header h2 {
		font-size: 1.45rem;
	}

	.tagline {
		margin-top: 0.3rem;
		color: var(--text-muted);
		font-size: 0.96rem;
	}

	.item-links {
		display: flex;
		flex-wrap: wrap;
		gap: 0.6rem;
	}

	.description {
		color: var(--text);
		opacity: 0.9;
		max-width: 78ch;
	}

	.outcome {
		font-size: 0.9rem;
		color: var(--text);
		padding-left: 0.75rem;
		border-left: 2px solid var(--gold);
		max-width: 74ch;
	}

	.highlights {
		margin: 0;
		padding-left: 1.2rem;
		display: flex;
		flex-direction: column;
		gap: 0.42rem;
		color: var(--text-muted);
		font-size: 0.94rem;
	}

	.highlights li::marker {
		color: var(--crimson);
	}
</style>
