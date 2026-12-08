<script lang="ts">
	import CopyEmailButton from '#lib/components/CopyEmailButton.svelte';
	import DiscordPresence from '#lib/components/DiscordPresence.svelte';
	import { certifications, homelab, projects, site, skills } from '#lib/data/site.ts';
	import { writeups } from '#lib/data/writeups.ts';

	const featuredProjects = projects.filter((p) => p.featured);
</script>

<svelte:head>
	<title>{site.name} | {site.domain}</title>
	<meta
		name="description"
		content="{site.name} ({site.handle}): {site.role}. Software, cybersecurity, and Linux homelab portfolio."
	/>
</svelte:head>

<section class="hero">
	<div class="container hero-grid">
		<div class="hero-copy">
			<h1 class="hero-title">Hi, I'm {site.name}.</h1>
			<p class="hero-role">{site.role}</p>
			<p class="hero-meta mono">{site.location} · {site.availability}</p>
			<p class="hero-bio">{site.bio}</p>

			<div class="hero-creds mono">
				<a
					href={site.links.networkPlusBadge}
					target="_blank"
					rel="noreferrer"
					class="cred-link"
				>
					CompTIA Network+ ↗
				</a>
				<span class="cred-sep" aria-hidden="true">/</span>
				<span>Security+ (In Progress)</span>
				<span class="cred-sep" aria-hidden="true">/</span>
				<span>4.0 GPA CS</span>
			</div>

			<div class="hero-actions">
				<a href="/resume" class="btn btn-primary">View Resume</a>
				<a href="/projects" class="btn btn-secondary">Projects</a>
				<a href="/homelab" class="btn btn-secondary">Homelab</a>
				<CopyEmailButton label="Copy Email" />
			</div>
		</div>

		<div class="hero-art" aria-hidden="true">
			<img
				src="/images/tails-hero.png"
				alt=""
				class="tails-hero-img"
				width="420"
				height="420"
				fetchpriority="high"
			/>
		</div>
	</div>
</section>

<section class="presence-section">
	<div class="container">
		<DiscordPresence />
	</div>
</section>

<section class="home-section">
	<div class="container">
		<div class="section-header">
			<h2>About</h2>
		</div>

		<div class="about-grid">
			<div class="about-paragraphs">
				{#each site.about as paragraph (paragraph)}
					<p>{paragraph}</p>
				{/each}
			</div>

			<dl class="about-facts mono">
				<div class="fact-row">
					<dt>Current</dt>
					<dd>Grayson College · A.S. CS (4.0 GPA)</dd>
				</div>
				<div class="fact-row">
					<dt>Transfer</dt>
					<dd>Southeastern Oklahoma State Univ. (Fall 2027)</dd>
				</div>
				<div class="fact-row">
					<dt>Goal</dt>
					<dd>Summer 2027 Internship → Cybersecurity Analyst</dd>
				</div>
			</dl>
		</div>
	</div>
</section>

<section class="home-section">
	<div class="container">
		<div class="section-header">
			<h2>Projects</h2>
			<a href="/projects" class="section-link">All projects →</a>
		</div>

		<div class="project-rows">
			{#each featuredProjects as project (project.slug)}
				<article class="project-row">
					<div class="project-row-head">
						<div class="project-row-title">
							<h3>{project.name}</h3>
							<span
								class="status-label"
								class:is-live={project.status === 'Deployed' || project.status === 'Live' || project.status === 'Complete'}
								class:is-wip={project.status === 'In Progress'}
							>
								{project.status}
							</span>
						</div>

						<div class="project-row-links mono">
							{#if project.repoUrl}
								<a href={project.repoUrl} target="_blank" rel="noreferrer">GitHub ↗</a>
							{/if}
							{#if project.writeupSlug}
								<a href="/writeups/{project.writeupSlug}">Writeup →</a>
							{/if}
							{#if project.category === 'homelab'}
								<a href="/homelab">Homelab →</a>
							{/if}
						</div>
					</div>

					<p class="project-desc">{project.description}</p>
					<p class="project-stack mono">{project.stack.join(' · ')}</p>
				</article>
			{/each}
		</div>
	</div>
</section>

<section class="home-section">
	<div class="container">
		<div class="section-header">
			<h2>Linux Homelab</h2>
			<a href="/homelab" class="section-link">Full setup →</a>
		</div>

		<p class="homelab-intro">{homelab.summary}</p>

		<dl class="specs-strip mono">
			{#each homelab.hostSpecs as spec (spec.label)}
				<div class="spec-cell">
					<dt>{spec.label}</dt>
					<dd>{spec.value}</dd>
				</div>
			{/each}
		</dl>
	</div>
</section>

<section class="home-section">
	<div class="container">
		<div class="section-header">
			<h2>Writeups</h2>
			<a href="/writeups" class="section-link">All writeups →</a>
		</div>

		<div class="writeup-rows">
			{#each writeups as post (post.slug)}
				<a href="/writeups/{post.slug}" class="writeup-row">
					<div class="writeup-row-top">
						<h3>{post.title}</h3>
						<span class="mono writeup-meta">{post.category} · {post.readTime}</span>
					</div>
					<p class="writeup-summary">{post.summary}</p>
				</a>
			{/each}
		</div>
	</div>
</section>

<section class="home-section">
	<div class="container">
		<div class="section-header">
			<h2>Certifications & Skills</h2>
			<a href="/resume" class="section-link">Full resume →</a>
		</div>

		<div class="toolkit-grid">
			<div class="cert-list">
				{#each certifications as cert (cert.name)}
					<div class="cert-item">
						<div class="cert-head">
							<h3>{cert.name} <span class="mono cert-code">({cert.code})</span></h3>
							<span
								class="status-label"
								class:is-live={cert.status === 'Earned'}
								class:is-wip={cert.status === 'In Progress'}
							>
								{cert.date}
							</span>
						</div>
						<p class="cert-note">{cert.note}</p>
						{#if cert.badgeUrl}
							<a href={cert.badgeUrl} target="_blank" rel="noreferrer" class="mono verify-inline">
								Verify on Credly ↗
							</a>
						{/if}
					</div>
				{/each}
			</div>

			<dl class="skills-list">
				{#each skills as group (group.group)}
					<div class="skill-row">
						<dt class="mono">{group.group}</dt>
						<dd>{group.items.join(', ')}</dd>
					</div>
				{/each}
			</dl>
		</div>
	</div>
</section>

<style>
	.hero {
		padding: clamp(2.75rem, 6vw, 4.5rem) 0 clamp(2rem, 4vw, 3rem);
	}

	.hero-grid {
		display: grid;
		grid-template-columns: minmax(0, 1.25fr) minmax(0, 0.75fr);
		align-items: center;
		gap: 2.5rem;
	}

	.hero-title {
		font-size: clamp(2.1rem, 4.8vw, 3.15rem);
		font-weight: 700;
		letter-spacing: -0.03em;
	}

	.hero-role {
		margin-top: 0.5rem;
		font-size: 1.15rem;
		color: var(--text-muted);
		font-weight: 500;
	}

	.hero-meta {
		margin-top: 0.45rem;
		font-size: 0.8rem;
		color: var(--text-dim);
	}

	.hero-bio {
		margin-top: 1.15rem;
		max-width: 56ch;
		font-size: 0.98rem;
		color: var(--text-muted);
		line-height: 1.65;
	}

	.hero-creds {
		margin-top: 1.15rem;
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.45rem 0.6rem;
		font-size: 0.78rem;
		color: var(--text-muted);
	}

	.cred-link {
		color: var(--gold);
		text-decoration: underline;
		text-underline-offset: 3px;
		text-decoration-color: rgba(240, 180, 41, 0.4);
	}

	.cred-link:hover {
		text-decoration-color: var(--gold);
	}

	.cred-sep {
		color: var(--border-hover);
	}

	.hero-actions {
		margin-top: 1.6rem;
		display: flex;
		flex-wrap: wrap;
		gap: 0.6rem;
	}

	.hero-art {
		display: flex;
		align-items: center;
		justify-content: flex-end;
		pointer-events: none;
		user-select: none;
	}

	.tails-hero-img {
		width: min(100%, 340px);
		height: auto;
	}

	.presence-section {
		padding: 0 0 1.25rem;
	}

	.home-section {
		padding: 2.5rem 0;
	}

	/* About */
	.about-grid {
		display: grid;
		grid-template-columns: minmax(0, 1.45fr) minmax(0, 0.95fr);
		gap: 2.25rem;
		align-items: start;
	}

	.about-paragraphs {
		display: flex;
		flex-direction: column;
		gap: 0.85rem;
		color: var(--text-muted);
		font-size: 0.96rem;
		line-height: 1.68;
	}

	.about-facts {
		margin: 0;
		border-top: 1px solid var(--border);
	}

	.fact-row {
		padding: 0.75rem 0;
		border-bottom: 1px solid var(--border);
		display: flex;
		flex-direction: column;
		gap: 0.2rem;
	}

	.fact-row dt {
		font-size: 0.7rem;
		text-transform: uppercase;
		letter-spacing: 0.06em;
		color: var(--text-dim);
	}

	.fact-row dd {
		margin: 0;
		font-size: 0.82rem;
		color: var(--text);
	}

	/* Projects list */
	.project-rows {
		display: flex;
		flex-direction: column;
	}

	.project-row {
		padding: 1.25rem 0;
		border-bottom: 1px solid var(--border);
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
	}

	.project-row:first-child {
		padding-top: 0;
	}

	.project-row-head {
		display: flex;
		flex-wrap: wrap;
		align-items: baseline;
		justify-content: space-between;
		gap: 0.5rem 1rem;
	}

	.project-row-title {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.75rem;
	}

	.project-row h3 {
		font-size: 1.05rem;
		font-weight: 600;
	}

	.project-row-links {
		display: flex;
		gap: 1rem;
		font-size: 0.8rem;
		color: var(--text-muted);
	}

	.project-row-links a:hover {
		color: var(--gold);
	}

	.project-desc {
		color: var(--text-muted);
		font-size: 0.93rem;
		max-width: 72ch;
	}

	.project-stack {
		font-size: 0.76rem;
		color: var(--text-dim);
		margin-top: 0.15rem;
	}

	/* Homelab section */
	.homelab-intro {
		color: var(--text-muted);
		font-size: 0.95rem;
		max-width: 72ch;
		margin-bottom: 1.25rem;
	}

	.specs-strip {
		margin: 0;
		display: grid;
		grid-template-columns: repeat(4, minmax(0, 1fr));
		border: 1px solid var(--border);
		border-radius: var(--radius-md);
		background: var(--bg-card);
		overflow: hidden;
	}

	.spec-cell {
		padding: 0.9rem 1rem;
		border-right: 1px solid var(--border);
		display: flex;
		flex-direction: column;
		gap: 0.25rem;
	}

	.spec-cell:last-child {
		border-right: none;
	}

	.spec-cell dt {
		font-size: 0.68rem;
		text-transform: uppercase;
		letter-spacing: 0.06em;
		color: var(--text-dim);
	}

	.spec-cell dd {
		margin: 0;
		font-size: 0.8rem;
		color: var(--text);
	}

	/* Writeups index */
	.writeup-rows {
		display: flex;
		flex-direction: column;
	}

	.writeup-row {
		padding: 1.1rem 0;
		border-bottom: 1px solid var(--border);
		display: flex;
		flex-direction: column;
		gap: 0.35rem;
	}

	.writeup-row:first-child {
		padding-top: 0;
	}

	.writeup-row-top {
		display: flex;
		flex-wrap: wrap;
		align-items: baseline;
		justify-content: space-between;
		gap: 0.4rem 1rem;
	}

	.writeup-row h3 {
		font-size: 1.02rem;
		font-weight: 600;
		transition: color 0.15s ease;
	}

	.writeup-row:hover h3 {
		color: var(--gold);
	}

	.writeup-meta {
		font-size: 0.76rem;
		color: var(--text-dim);
		white-space: nowrap;
	}

	.writeup-summary {
		color: var(--text-muted);
		font-size: 0.91rem;
		max-width: 74ch;
	}

	/* Certs & Skills */
	.toolkit-grid {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(0, 1.15fr);
		gap: 2.5rem;
		align-items: start;
	}

	.cert-list {
		display: flex;
		flex-direction: column;
	}

	.cert-item {
		padding: 1rem 0;
		border-bottom: 1px solid var(--border);
		display: flex;
		flex-direction: column;
		gap: 0.4rem;
	}

	.cert-item:first-child {
		padding-top: 0;
	}

	.cert-head {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.5rem;
	}

	.cert-item h3 {
		font-size: 1rem;
		font-weight: 600;
	}

	.cert-code {
		font-size: 0.78rem;
		font-weight: 400;
		color: var(--text-dim);
	}

	.cert-note {
		color: var(--text-muted);
		font-size: 0.89rem;
	}

	.verify-inline {
		font-size: 0.78rem;
		color: var(--gold);
		align-self: flex-start;
	}

	.verify-inline:hover {
		text-decoration: underline;
	}

	.skills-list {
		margin: 0;
		border-top: 1px solid var(--border);
	}

	.skill-row {
		padding: 0.85rem 0;
		border-bottom: 1px solid var(--border);
		display: grid;
		grid-template-columns: 165px 1fr;
		gap: 0.75rem;
		align-items: baseline;
	}

	.skill-row dt {
		font-size: 0.76rem;
		color: var(--text-dim);
	}

	.skill-row dd {
		margin: 0;
		font-size: 0.9rem;
		color: var(--text-muted);
	}

	@media (max-width: 860px) {
		.hero-grid {
			grid-template-columns: 1fr;
		}

		.hero-art {
			display: none;
		}

		.about-grid,
		.toolkit-grid {
			grid-template-columns: 1fr;
			gap: 1.75rem;
		}

		.specs-strip {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}

		.spec-cell {
			border-bottom: 1px solid var(--border);
		}

		.spec-cell:nth-child(2n) {
			border-right: none;
		}

		.spec-cell:nth-last-child(-n + 2) {
			border-bottom: none;
		}
	}

	@media (max-width: 560px) {
		.specs-strip {
			grid-template-columns: 1fr;
		}

		.spec-cell {
			border-right: none;
		}

		.spec-cell:nth-last-child(2) {
			border-bottom: 1px solid var(--border);
		}

		.skill-row {
			grid-template-columns: 1fr;
			gap: 0.2rem;
		}
	}
</style>
