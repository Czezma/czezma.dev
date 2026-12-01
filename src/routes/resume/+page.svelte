<script lang="ts">
	import CopyEmailButton from '#lib/components/CopyEmailButton.svelte';
	import {
		certifications,
		education,
		experience,
		projects,
		site,
		skills,
		troubleshootingHighlights
	} from '#lib/data/site.ts';

	const resumeProjects = projects.filter((p) => p.showOnResume !== false);

	function printResume() {
		if (!site.resumePdfPath) {
			window.print();
			return;
		}
		const iframe = document.createElement('iframe');
		iframe.style.position = 'fixed';
		iframe.style.width = '0';
		iframe.style.height = '0';
		iframe.style.border = '0';
		iframe.src = site.resumePdfPath;
		iframe.onload = () => {
			try {
				iframe.contentWindow?.focus();
				iframe.contentWindow?.print();
			} catch {
				window.open(site.resumePdfPath, '_blank', 'noopener,noreferrer');
			}
			setTimeout(() => iframe.remove(), 60_000);
		};
		document.body.appendChild(iframe);
	}
</script>

<svelte:head>
	<title>Resume · {site.name} | {site.domain}</title>
	<meta
		name="description"
		content="Resume of {site.name}: Computer Science student, CompTIA Network+ certified, Fedora Linux homelab & C++ projects."
	/>
</svelte:head>

<section class="page-hero">
	<div class="container resume-header">
		<div>
			<h1>{site.name}</h1>
			<p class="resume-sub">
				{site.role} · {site.location}
			</p>
			<div class="contact-row mono">
				{#if site.email}
					<a href="mailto:{site.email}">{site.email}</a>
					<span class="no-print"><CopyEmailButton compact label="Copy" /></span>
				{/if}
				<a href={site.links.linkedin} target="_blank" rel="noreferrer">linkedin.com/in/aidan-head ↗</a>
				<a href={site.links.github} target="_blank" rel="noreferrer">github.com/Czezma ↗</a>
			</div>
		</div>

		<div class="resume-actions no-print">
			{#if site.resumePdfPath}
				<a href={site.resumePdfPath} download="Aidan_Head_Resume.pdf" class="btn btn-primary">
					Download PDF
				</a>
				<button type="button" class="btn btn-secondary" onclick={printResume}>Print PDF</button>
			{:else}
				<button type="button" class="btn btn-primary" onclick={printResume}>Print / Save PDF</button>
			{/if}
		</div>
	</div>
</section>

<div class="container resume-body">
	<!-- Summary -->
	<section class="resume-section">
		<h2 class="resume-h2 mono">Summary</h2>
		<p class="summary-text">
			Computer Science student (4.0 GPA) with CompTIA Network+ certification and hands-on
			experience in Linux server administration, network troubleshooting, and C++ development.
			Seeking a Summer 2027 IT internship to apply networking and Linux skills on a team while
			continuing to grow technically.
		</p>
	</section>

	<!-- Certifications -->
	<section class="resume-section">
		<h2 class="resume-h2 mono">Certifications</h2>
		<div class="entry-stack">
			{#each certifications as cert (cert.name)}
				<div class="entry-row">
					<div class="entry-top">
						<div>
							<h3>{cert.name} <span class="mono code-dim">({cert.code})</span></h3>
							<p class="entry-sub">{cert.issuer} · {cert.date}</p>
						</div>
						{#if cert.badgeUrl}
							<a href={cert.badgeUrl} target="_blank" rel="noreferrer" class="mono verify-link">
								Verify Badge ↗
							</a>
						{:else}
							<span class="status-label is-wip">{cert.status}</span>
						{/if}
					</div>
					<p class="entry-detail">{cert.note}</p>
				</div>
			{/each}
		</div>
	</section>

	<!-- Technical Skills -->
	<section class="resume-section">
		<h2 class="resume-h2 mono">Technical Skills</h2>
		<div class="skills-table">
			{#each skills as group (group.group)}
				<div class="skill-row">
					<span class="mono skill-group">{group.group}</span>
					<span class="skill-items">{group.items.join(', ')}</span>
				</div>
			{/each}
		</div>
	</section>

	<!-- Education -->
	<section class="resume-section">
		<h2 class="resume-h2 mono">Education</h2>
		<div class="entry-stack">
			{#each education as edu (edu.school)}
				<div class="entry-row">
					<div class="entry-top">
						<div>
							<h3>
								{edu.school}{#if edu.location}<span class="loc-dim"> · {edu.location}</span>{/if}
							</h3>
							<p class="entry-sub">{edu.degree}</p>
						</div>
						<span class="mono entry-period">{edu.period}</span>
					</div>
					<p class="entry-detail">{edu.details}</p>
				</div>
			{/each}
		</div>
	</section>

	<!-- Technical Projects -->
	<section class="resume-section">
		<h2 class="resume-h2 mono">Technical Projects</h2>
		<div class="entry-stack">
			{#each resumeProjects as project (project.slug)}
				<div class="entry-row">
					<div class="entry-top">
						<div>
							<h3>{project.name}</h3>
							<p class="entry-sub mono">{project.stack.join(' · ')}</p>
						</div>
						{#if project.repoUrl}
							<a href={project.repoUrl} target="_blank" rel="noreferrer" class="mono verify-link">
								GitHub ↗
							</a>
						{/if}
					</div>
					<ul class="bullet-list">
						{#each project.highlights as bullet (bullet)}
							<li>{bullet}</li>
						{/each}
					</ul>
				</div>
			{/each}

			<div class="entry-row">
				<div class="entry-top">
					<div>
						<h3>Networking & Technical Troubleshooting</h3>
						<p class="entry-sub mono">DHCP / APIPA · Wi-Fi Troubleshooting · Desktop Hardware</p>
					</div>
				</div>
				<ul class="bullet-list">
					{#each troubleshootingHighlights as item (item)}
						<li>{item}</li>
					{/each}
				</ul>
			</div>
		</div>
	</section>

	<!-- Professional Experience -->
	<section class="resume-section">
		<h2 class="resume-h2 mono">Experience</h2>
		<div class="entry-stack">
			{#each experience as exp (exp.role)}
				<div class="entry-row">
					<div class="entry-top">
						<div>
							<h3>{exp.organization} | {exp.role}</h3>
						</div>
						<span class="mono entry-period">{exp.period}</span>
					</div>
					<ul class="bullet-list">
						{#each exp.bullets as bullet (bullet)}
							<li>{bullet}</li>
						{/each}
					</ul>
				</div>
			{/each}
		</div>
	</section>
</div>

<style>
	.resume-header {
		display: flex;
		flex-wrap: wrap;
		align-items: flex-end;
		justify-content: space-between;
		gap: 1.5rem;
	}

	.resume-sub {
		margin-top: 0.4rem;
		font-size: 1rem;
		color: var(--text-muted);
	}

	.contact-row {
		margin-top: 0.85rem;
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.65rem 1rem;
		font-size: 0.82rem;
		color: var(--gold);
	}

	.resume-actions {
		display: flex;
		flex-wrap: wrap;
		gap: 0.55rem;
	}

	.contact-row a:hover {
		text-decoration: underline;
	}

	.resume-body {
		max-width: 820px;
		display: flex;
		flex-direction: column;
		gap: 2.5rem;
	}

	.resume-section {
		display: flex;
		flex-direction: column;
		gap: 1rem;
	}

	.resume-h2 {
		font-size: 0.78rem;
		text-transform: uppercase;
		letter-spacing: 0.07em;
		color: var(--gold);
		padding-bottom: 0.5rem;
		border-bottom: 1px solid var(--border);
	}

	.summary-text {
		color: var(--text-muted);
		font-size: 0.96rem;
		max-width: 74ch;
	}

	.entry-stack {
		display: flex;
		flex-direction: column;
	}

	.entry-row {
		padding: 1rem 0;
		border-bottom: 1px solid var(--border);
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
	}

	.entry-row:first-child {
		padding-top: 0;
	}

	.entry-row:last-child {
		border-bottom: none;
		padding-bottom: 0;
	}

	.entry-top {
		display: flex;
		flex-wrap: wrap;
		align-items: baseline;
		justify-content: space-between;
		gap: 0.4rem 1rem;
	}

	.entry-row h3 {
		font-size: 1.04rem;
		font-weight: 600;
	}

	.code-dim,
	.loc-dim {
		font-size: 0.82rem;
		font-weight: 400;
		color: var(--text-dim);
	}

	.entry-sub {
		margin-top: 0.15rem;
		font-size: 0.84rem;
		color: var(--text-muted);
	}

	.entry-period {
		font-size: 0.78rem;
		color: var(--text-dim);
	}

	.verify-link {
		font-size: 0.78rem;
		color: var(--gold);
	}

	.verify-link:hover {
		text-decoration: underline;
	}

	.entry-detail {
		font-size: 0.91rem;
		color: var(--text-muted);
	}

	.bullet-list {
		margin: 0.15rem 0 0;
		padding-left: 1.15rem;
		display: flex;
		flex-direction: column;
		gap: 0.38rem;
		color: var(--text-muted);
		font-size: 0.91rem;
	}

	.bullet-list li::marker {
		color: var(--crimson);
	}

	.skills-table {
		display: flex;
		flex-direction: column;
	}

	.skill-row {
		padding: 0.65rem 0;
		border-bottom: 1px solid var(--border);
		display: grid;
		grid-template-columns: 185px 1fr;
		gap: 0.75rem;
		align-items: baseline;
	}

	.skill-row:first-child {
		padding-top: 0;
	}

	.skill-row:last-child {
		border-bottom: none;
		padding-bottom: 0;
	}

	.skill-group {
		font-size: 0.78rem;
		color: var(--text);
	}

	.skill-items {
		font-size: 0.91rem;
		color: var(--text-muted);
	}

	@media (max-width: 640px) {
		.skill-row {
			grid-template-columns: 1fr;
			gap: 0.2rem;
		}
	}
</style>
