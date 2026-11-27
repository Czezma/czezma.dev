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
			<div class="status-pill mono">
				<span class="pulse-dot" aria-hidden="true"></span>
				<span>{site.availability} · {site.location}</span>
			</div>

			<h1 class="hero-title">
				Hi, I'm <span class="gradient-text">{site.name}</span>.
			</h1>

			<p class="hero-role">{site.role}</p>

			<p class="hero-bio">{site.bio}</p>

			<div class="hero-creds mono">
				<a
					href={site.links.networkPlusBadge}
					target="_blank"
					rel="noreferrer"
					class="cred-chip cred-chip-accent"
				>
					CompTIA Network+ ↗
				</a>
				<span class="cred-chip">Security+ (In Progress)</span>
				<span class="cred-chip">4.0 GPA · CS</span>
			</div>

			<div class="hero-actions">
				<a href="/resume" class="btn btn-primary">View Resume</a>
				<a href="/projects" class="btn btn-secondary">Projects</a>
				<a href="/homelab" class="btn btn-secondary">Linux Homelab</a>
				<CopyEmailButton label="Copy Email" />
			</div>
		</div>

		<div class="hero-art" aria-hidden="true">
			<div class="art-glow"></div>
			<img
				src="/images/tails-hero.png"
				alt=""
				class="tails-hero-img"
				width="520"
				height="520"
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
		<div class="about-card card">
			<div class="about-copy">
				<span class="eyebrow">About</span>
				<h2>Background & Direction</h2>
				<div class="about-paragraphs">
					{#each site.about as paragraph (paragraph)}
						<p>{paragraph}</p>
					{/each}
				</div>
			</div>
			<div class="about-milestones mono">
				<div class="milestone">
					<span class="spec-label">Current</span>
					<span class="spec-val">Grayson College · A.S. CS (4.0 GPA)</span>
				</div>
				<div class="milestone">
					<span class="spec-label">Transfer Plan</span>
					<span class="spec-val">Southeastern Oklahoma State Univ. (Fall 2027)</span>
				</div>
				<div class="milestone">
					<span class="spec-label">Target Track</span>
					<span class="spec-val">Summer 2027 Internship → Cybersecurity Analyst</span>
				</div>
			</div>
		</div>
	</div>
</section>

<section class="home-section">
	<div class="container">
		<div class="section-header">
			<div>
				<span class="eyebrow">Selected Work</span>
				<h2>Projects & Security Labs</h2>
			</div>
			<a href="/projects" class="section-link">All projects →</a>
		</div>

		<div class="projects-grid">
			{#each featuredProjects as project (project.slug)}
				<article class="card card-interactive project-card">
					<div class="project-top">
						<span class="tag tag-accent">{project.category}</span>
						<span
							class="tag"
							class:tag-status={project.status === 'Deployed' || project.status === 'Live'}
							class:tag-wip={project.status === 'In Progress'}
						>
							{project.status}
						</span>
					</div>

					<h3>{project.name}</h3>
					<p class="project-desc">{project.description}</p>
					<p class="project-outcome">{project.outcome}</p>

					<div class="tag-row">
						{#each project.stack as tech (tech)}
							<span class="tag">{tech}</span>
						{/each}
					</div>

					<div class="project-footer mono">
						{#if project.repoUrl}
							<a href={project.repoUrl} target="_blank" rel="noreferrer" class="repo-link">
								GitHub Repository ↗
							</a>
						{:else}
							<a href="/homelab" class="repo-link">Inspect Homelab →</a>
						{/if}
						{#if project.category === 'homelab' && project.repoUrl}
							<a href="/homelab" class="detail-link">Architecture →</a>
						{/if}
					</div>
				</article>
			{/each}
		</div>
	</div>
</section>

<section class="home-section">
	<div class="container">
		<div class="homelab-banner card">
			<div class="homelab-banner-copy">
				<span class="eyebrow">Infrastructure</span>
				<h2>Linux Homelab</h2>
				<p>{homelab.summary}</p>
				<div class="spec-pills mono">
					{#each homelab.hostSpecs as spec (spec.label)}
						<div class="spec-pill">
							<span class="spec-label">{spec.label}</span>
							<span class="spec-val">{spec.value}</span>
						</div>
					{/each}
				</div>
			</div>
			<div class="homelab-banner-cta">
				<a href="/homelab" class="btn btn-secondary">Inspect Homelab →</a>
			</div>
		</div>
	</div>
</section>

<section class="home-section">
	<div class="container">
		<div class="section-header">
			<div>
				<span class="eyebrow">Lab Notes</span>
				<h2>Recent Writeups</h2>
			</div>
			<a href="/writeups" class="section-link">All writeups →</a>
		</div>

		<div class="writeups-grid">
			{#each writeups as post (post.slug)}
				<a href="/writeups/{post.slug}" class="card card-interactive writeup-mini">
					<div class="project-top">
						<span class="tag tag-accent">{post.category}</span>
						<span class="mono mini-time">{post.readTime}</span>
					</div>
					<h3>{post.title}</h3>
					<p class="project-desc">{post.summary}</p>
					<span class="mono read-link">Read writeup →</span>
				</a>
			{/each}
		</div>
	</div>
</section>

<section class="home-section">
	<div class="container">
		<div class="section-header">
			<div>
				<span class="eyebrow">Toolkit</span>
				<h2>Skills & Certifications</h2>
			</div>
			<a href="/resume" class="section-link">Full resume →</a>
		</div>

		<div class="toolkit-grid">
			<div class="card cert-card">
				<span class="eyebrow">Certifications</span>
				<div class="cert-list">
					{#each certifications as cert (cert.name)}
						<div class="cert-item">
							<div class="cert-head">
								<h3>{cert.name} <span class="mono cert-code">({cert.code})</span></h3>
								<span
									class="tag"
									class:tag-status={cert.status === 'Earned'}
									class:tag-wip={cert.status === 'In Progress'}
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
			</div>

			<div class="skills-grid">
				{#each skills as group (group.group)}
					<div class="card skill-card">
						<h3 class="mono skill-heading">{group.group}</h3>
						<div class="tag-row">
							{#each group.items as item (item)}
								<span class="tag">{item}</span>
							{/each}
						</div>
					</div>
				{/each}
			</div>
		</div>
	</div>
</section>

<style>
	.hero {
		position: relative;
		padding: clamp(3.5rem, 8vw, 5.75rem) 0 clamp(2.75rem, 6vw, 4.5rem);
		overflow: hidden;
	}

	.hero-grid {
		position: relative;
		display: grid;
		grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr);
		align-items: center;
		gap: 2.5rem;
	}

	.hero-copy {
		position: relative;
		z-index: 2;
	}

	.status-pill {
		display: inline-flex;
		align-items: center;
		gap: 0.55rem;
		padding: 0.36rem 0.85rem;
		border-radius: 999px;
		font-size: 0.78rem;
		color: var(--text-muted);
		background: rgba(255, 255, 255, 0.04);
		border: 1px solid var(--border);
		margin-bottom: 1.35rem;
	}

	.pulse-dot {
		width: 8px;
		height: 8px;
		border-radius: 50%;
		background: #7ee787;
		box-shadow: 0 0 10px rgba(126, 231, 135, 0.75);
	}

	.hero-title {
		font-size: clamp(2.4rem, 5.5vw, 3.85rem);
		font-weight: 700;
		letter-spacing: -0.03em;
	}

	.hero-role {
		margin-top: 0.65rem;
		font-family: var(--font-display);
		font-size: clamp(1.15rem, 2.2vw, 1.45rem);
		color: var(--text);
		font-weight: 500;
	}

	.hero-bio {
		margin-top: 1.1rem;
		max-width: 54ch;
		font-size: 1.02rem;
		color: var(--text-muted);
	}

	.hero-creds {
		margin-top: 1.45rem;
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
	}

	.cred-chip {
		padding: 0.34rem 0.72rem;
		border-radius: 8px;
		font-size: 0.78rem;
		color: var(--text-muted);
		background: rgba(255, 255, 255, 0.035);
		border: 1px solid var(--border);
	}

	.cred-chip-accent {
		color: var(--gold);
		background: rgba(245, 197, 66, 0.09);
		border-color: rgba(245, 197, 66, 0.28);
		transition:
			border-color 0.2s ease,
			background-color 0.2s ease;
	}

	.cred-chip-accent:hover {
		border-color: var(--gold);
		background: rgba(245, 197, 66, 0.16);
	}

	.hero-actions {
		margin-top: 1.85rem;
		display: flex;
		flex-wrap: wrap;
		gap: 0.75rem;
	}

	/* Minimalistic Tails hero art */
	.hero-art {
		position: relative;
		display: flex;
		align-items: center;
		justify-content: flex-end;
		pointer-events: none;
		user-select: none;
	}

	.art-glow {
		position: absolute;
		right: 4%;
		width: 72%;
		height: 72%;
		border-radius: 50%;
		background: radial-gradient(
			circle at 50% 45%,
			rgba(245, 197, 66, 0.06) 0%,
			rgba(220, 74, 52, 0.045) 48%,
			rgba(155, 31, 169, 0.045) 75%,
			transparent 100%
		);
		filter: blur(46px);
		z-index: 0;
	}

	.tails-hero-img {
		position: relative;
		z-index: 1;
		width: min(100%, 465px);
		height: auto;
		opacity: 0.98;
	}

	.presence-section {
		padding: 0 0 1.25rem;
	}

	.home-section {
		padding: 2.5rem 0;
	}

	.projects-grid {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 1.25rem;
	}

	.project-card {
		display: flex;
		flex-direction: column;
		gap: 0.85rem;
	}

	.project-top {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.5rem;
	}

	.project-card h3 {
		font-size: 1.15rem;
	}

	.project-desc {
		color: var(--text-muted);
		font-size: 0.93rem;
		flex: 1;
	}

	.project-outcome {
		font-size: 0.85rem;
		color: var(--text);
		padding-left: 0.7rem;
		border-left: 2px solid var(--gold);
		line-height: 1.45;
	}

	.about-card {
		display: grid;
		grid-template-columns: minmax(0, 1.35fr) minmax(0, 0.9fr);
		gap: 1.75rem;
		align-items: start;
	}

	.about-copy h2 {
		font-size: clamp(1.45rem, 2.8vw, 1.85rem);
		margin-top: 0.35rem;
	}

	.about-paragraphs {
		margin-top: 0.85rem;
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
		color: var(--text-muted);
		font-size: 0.96rem;
		line-height: 1.65;
	}

	.about-milestones {
		display: flex;
		flex-direction: column;
		gap: 0.7rem;
	}

	.milestone {
		padding: 0.78rem 0.95rem;
		border-radius: 10px;
		background: rgba(7, 7, 11, 0.55);
		border: 1px solid var(--border);
		display: flex;
		flex-direction: column;
		gap: 0.2rem;
	}

	.project-footer {
		margin-top: 0.35rem;
		padding-top: 0.9rem;
		border-top: 1px solid var(--border);
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem;
		font-size: 0.8rem;
	}

	.repo-link {
		color: var(--text);
		transition: color 0.18s ease;
	}

	.repo-link:hover,
	.detail-link:hover {
		color: var(--gold);
	}

	.detail-link {
		color: var(--text-muted);
	}

	/* Homelab banner */
	.homelab-banner {
		display: flex;
		flex-wrap: wrap;
		align-items: flex-end;
		justify-content: space-between;
		gap: 1.75rem;
		background:
			linear-gradient(135deg, rgba(245, 197, 66, 0.05), rgba(155, 31, 169, 0.06)),
			var(--bg-card);
	}

	.homelab-banner-copy {
		flex: 1 1 560px;
	}

	.homelab-banner h2 {
		font-size: clamp(1.5rem, 3vw, 2rem);
		margin-top: 0.35rem;
	}

	.homelab-banner p {
		margin-top: 0.7rem;
		color: var(--text-muted);
		max-width: 64ch;
	}

	.spec-pills {
		margin-top: 1.3rem;
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(190px, 1fr));
		gap: 0.75rem;
	}

	.spec-pill {
		padding: 0.75rem 0.9rem;
		border-radius: 10px;
		background: rgba(7, 7, 11, 0.55);
		border: 1px solid var(--border);
		display: flex;
		flex-direction: column;
		gap: 0.2rem;
	}

	.spec-label {
		font-size: 0.7rem;
		text-transform: uppercase;
		letter-spacing: 0.06em;
		color: var(--text-dim);
	}

	.spec-val {
		font-size: 0.84rem;
		color: var(--text);
	}

	.writeups-grid {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 1.25rem;
	}

	.writeup-mini {
		display: flex;
		flex-direction: column;
		gap: 0.8rem;
	}

	.writeup-mini h3 {
		font-size: 1.15rem;
		line-height: 1.3;
	}

	.mini-time {
		font-size: 0.74rem;
		color: var(--text-dim);
	}

	.read-link {
		margin-top: 0.2rem;
		font-size: 0.8rem;
		color: var(--gold);
	}

	/* Toolkit */
	.toolkit-grid {
		display: grid;
		grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.6fr);
		gap: 1.25rem;
	}

	.cert-card {
		display: flex;
		flex-direction: column;
		gap: 1rem;
		background:
			linear-gradient(160deg, rgba(245, 197, 66, 0.06), rgba(12, 12, 17, 0.9)),
			var(--bg-card);
	}

	.cert-list {
		display: flex;
		flex-direction: column;
		gap: 1.15rem;
	}

	.cert-item {
		display: flex;
		flex-direction: column;
		gap: 0.45rem;
	}

	.cert-item + .cert-item {
		padding-top: 1.1rem;
		border-top: 1px solid var(--border);
	}

	.cert-head {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.5rem;
	}

	.cert-card h3 {
		font-size: 1.12rem;
	}

	.cert-code {
		font-size: 0.8rem;
		font-weight: 400;
		color: var(--text-dim);
	}

	.cert-note {
		color: var(--text-muted);
		font-size: 0.9rem;
	}

	.verify-inline {
		font-size: 0.8rem;
		color: var(--gold);
		align-self: flex-start;
	}

	.verify-inline:hover {
		text-decoration: underline;
	}

	.skills-grid {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 1rem;
	}

	.skill-card {
		display: flex;
		flex-direction: column;
		gap: 0.85rem;
	}

	.skill-heading {
		font-size: 0.82rem;
		text-transform: uppercase;
		letter-spacing: 0.06em;
		color: var(--gold);
	}

	@media (max-width: 960px) {
		.hero-grid {
			grid-template-columns: 1fr;
		}

		.hero-art {
			position: absolute;
			right: -40px;
			top: 50%;
			transform: translateY(-50%);
			width: 320px;
			opacity: 0.24;
			z-index: 1;
		}

		.projects-grid,
		.writeups-grid {
			grid-template-columns: 1fr;
		}

		.toolkit-grid,
		.about-card {
			grid-template-columns: 1fr;
		}
	}

	@media (max-width: 600px) {
		.skills-grid {
			grid-template-columns: 1fr;
		}
	}
</style>
