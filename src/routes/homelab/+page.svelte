<script lang="ts">
	import { homelab, site } from '#lib/data/site.ts';

	let expandedShot = $state<{ src: string; title: string; caption: string } | null>(null);
</script>

<svelte:head>
	<title>Linux Homelab · {site.name} | {site.domain}</title>
	<meta
		name="description"
		content="Fedora Linux homelab architecture, Podman container isolation, SELinux, firewalld, and Pi-hole DNS deployment by {site.name}."
	/>
</svelte:head>

<section class="page-hero">
	<div class="container">
		<span class="eyebrow">Infrastructure & Networking</span>
		<h1>Linux Homelab</h1>
		<p>{homelab.summary}</p>
	</div>
</section>

<div class="container lab-stack">
	<!-- Host Overview -->
	<section>
		<div class="specs-grid">
			{#each homelab.hostSpecs as spec (spec.label)}
				<div class="card spec-card">
					<span class="mono spec-label">{spec.label}</span>
					<strong class="mono spec-value">{spec.value}</strong>
				</div>
			{/each}
		</div>
	</section>

	<!-- DNS & Container Architecture Flow -->
	<section class="card arch-card">
		<div class="arch-head">
			<div>
				<span class="eyebrow">Packet Path</span>
				<h2>DNS Filtering Architecture</h2>
			</div>
			<div class="arch-links mono">
				<a href="/writeups/pihole-podman-fedora-selinux" class="section-link">
					Read full writeup →
				</a>
				<a
					href="https://github.com/Czezma/pihole-homelab"
					target="_blank"
					rel="noreferrer"
					class="section-link"
				>
					GitHub ↗
				</a>
			</div>
		</div>

		<div class="flow-diagram mono" aria-label="Homelab DNS packet flow">
			<div class="flow-node">
				<span class="node-kicker">LAN Clients</span>
				<strong>PC & iPhone</strong>
				<span class="node-meta">DNS → 192.168.1.53 · DoH off</span>
			</div>

			<span class="flow-arrow" aria-hidden="true">→</span>

			<div class="flow-node flow-node-accent">
				<span class="node-kicker">Fedora Host</span>
				<strong>firewalld + SELinux</strong>
				<span class="node-meta">Allow 53/tcp+udp · 8080/tcp</span>
			</div>

			<span class="flow-arrow" aria-hidden="true">→</span>

			<div class="flow-node">
				<span class="node-kicker">Podman Bridge</span>
				<strong>Pi-hole v6</strong>
				<span class="node-meta">10.88.0.0/16 · :Z volume mount</span>
			</div>

			<span class="flow-arrow" aria-hidden="true">→</span>

			<div class="flow-node">
				<span class="node-kicker">Resolution</span>
				<strong>Block or Forward</strong>
				<span class="node-meta">0.0.0.0 sinkhole · 1.1.1.1 / 9.9.9.9</span>
			</div>
		</div>
	</section>

	<!-- Services -->
	<section>
		<div class="section-header">
			<div>
				<span class="eyebrow">Stack</span>
				<h2>Services & Roadmap Nodes</h2>
			</div>
		</div>

		<div class="services-grid">
			{#each homelab.services as svc (svc.name)}
				<article class="card service-card">
					<div class="service-top">
						<h3>{svc.name}</h3>
						<span
							class="tag"
							class:tag-status={svc.status === 'Running'}
							class:tag-wip={svc.status === 'Planned'}
						>
							{svc.status}
						</span>
					</div>
					<p class="service-summary">{svc.summary}</p>
					<dl class="service-meta mono">
						<div>
							<dt>Runtime</dt>
							<dd>{svc.runtime}</dd>
						</div>
						<div>
							<dt>Endpoint</dt>
							<dd>{svc.endpoint}</dd>
						</div>
						<div>
							<dt>Controls</dt>
							<dd>{svc.security}</dd>
						</div>
					</dl>
				</article>
			{/each}
		</div>
	</section>

	<!-- Verification Screenshots -->
	<section>
		<div class="section-header">
			<div>
				<span class="eyebrow">Proof of Work</span>
				<h2>Verification Screenshots</h2>
			</div>
			<span class="mono hint-dim">Click to expand</span>
		</div>

		<div class="shots-grid">
			{#each homelab.screenshots as shot (shot.src)}
				<button
					type="button"
					class="card card-interactive shot-card"
					onclick={() => (expandedShot = shot)}
				>
					<div class="shot-frame">
						<img src={shot.src} alt={shot.title} loading="lazy" />
					</div>
					<div class="shot-copy">
						<h3>{shot.title}</h3>
						<p>{shot.caption}</p>
					</div>
				</button>
			{/each}
		</div>
	</section>

	<!-- Lessons & Next Steps -->
	<section class="two-col">
		<div class="card">
			<span class="eyebrow">Troubleshooting Notes</span>
			<h2 class="sub-h2">What I Learned</h2>
			<div class="lessons-list">
				{#each homelab.lessonsLearned as item (item.title)}
					<div class="lesson">
						<h3>{item.title}</h3>
						<p>{item.detail}</p>
					</div>
				{/each}
			</div>
		</div>

		<div class="card">
			<span class="eyebrow">Up Next</span>
			<h2 class="sub-h2">Homelab Roadmap</h2>
			<ul class="roadmap-list">
				{#each homelab.roadmap as step (step)}
					<li>{step}</li>
				{/each}
			</ul>
		</div>
	</section>
</div>

{#if expandedShot}
	<div
		class="lightbox"
		role="dialog"
		aria-modal="true"
		aria-label={expandedShot.title}
		tabindex="-1"
		onclick={(e) => {
			if (e.target === e.currentTarget) expandedShot = null;
		}}
		onkeydown={(e) => {
			if (e.key === 'Escape') expandedShot = null;
		}}
	>
		<div class="lightbox-inner">
			<div class="lightbox-top">
				<strong>{expandedShot.title}</strong>
				<button type="button" class="btn btn-secondary mono close-lb" onclick={() => (expandedShot = null)}>
					Close
				</button>
			</div>
			<img src={expandedShot.src} alt={expandedShot.title} class="lightbox-img" />
			<p class="lightbox-caption">{expandedShot.caption}</p>
		</div>
	</div>
{/if}

<style>
	.lab-stack {
		display: flex;
		flex-direction: column;
		gap: 2.25rem;
	}

	.specs-grid {
		display: grid;
		grid-template-columns: repeat(4, minmax(0, 1fr));
		gap: 1rem;
	}

	.spec-card {
		display: flex;
		flex-direction: column;
		gap: 0.35rem;
		padding: 1.15rem 1.25rem;
	}

	.spec-label {
		font-size: 0.72rem;
		text-transform: uppercase;
		letter-spacing: 0.06em;
		color: var(--text-dim);
	}

	.spec-value {
		font-size: 0.92rem;
		color: var(--text);
	}

	.arch-head {
		display: flex;
		flex-wrap: wrap;
		align-items: flex-end;
		justify-content: space-between;
		gap: 1rem;
		margin-bottom: 1.35rem;
	}

	.arch-head h2 {
		font-size: 1.45rem;
		margin-top: 0.3rem;
	}

	.arch-links {
		display: flex;
		flex-wrap: wrap;
		gap: 1.1rem;
	}

	.hint-dim {
		font-size: 0.78rem;
		color: var(--text-dim);
	}

	.shots-grid {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 1.25rem;
	}

	.shot-card {
		text-align: left;
		cursor: pointer;
		padding: 1rem;
		display: flex;
		flex-direction: column;
		gap: 0.9rem;
		color: inherit;
		font-family: inherit;
	}

	.shot-frame {
		border-radius: 10px;
		overflow: hidden;
		border: 1px solid var(--border);
		background: #040407;
		aspect-ratio: 16 / 10;
	}

	.shot-frame img {
		width: 100%;
		height: 100%;
		object-fit: cover;
	}

	.shot-copy h3 {
		font-size: 1.02rem;
	}

	.shot-copy p {
		margin-top: 0.35rem;
		font-size: 0.88rem;
		color: var(--text-muted);
	}

	.lightbox {
		position: fixed;
		inset: 0;
		z-index: 90;
		background: rgba(2, 2, 5, 0.86);
		backdrop-filter: blur(8px);
		display: flex;
		align-items: center;
		justify-content: center;
		padding: 1.5rem;
	}

	.lightbox-inner {
		max-width: 1000px;
		width: 100%;
		background: #0c0c13;
		border: 1px solid var(--border);
		border-radius: 16px;
		padding: 1.2rem;
		display: flex;
		flex-direction: column;
		gap: 0.9rem;
	}

	.lightbox-top {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
	}

	.close-lb {
		padding: 0.38rem 0.75rem;
		font-size: 0.78rem;
	}

	.lightbox-img {
		width: 100%;
		max-height: 72vh;
		object-fit: contain;
		border-radius: 10px;
		background: #040407;
		border: 1px solid var(--border);
	}

	.lightbox-caption {
		font-size: 0.9rem;
		color: var(--text-muted);
	}

	.flow-diagram {
		display: grid;
		grid-template-columns: 1fr auto 1fr auto 1fr auto 1fr;
		align-items: center;
		gap: 0.75rem;
	}

	.flow-node {
		padding: 1rem;
		border-radius: 12px;
		background: rgba(7, 7, 11, 0.72);
		border: 1px solid var(--border);
		display: flex;
		flex-direction: column;
		gap: 0.28rem;
	}

	.flow-node-accent {
		border-color: rgba(245, 197, 66, 0.35);
		background: linear-gradient(135deg, rgba(245, 197, 66, 0.07), rgba(155, 31, 169, 0.07));
	}

	.node-kicker {
		font-size: 0.68rem;
		text-transform: uppercase;
		letter-spacing: 0.06em;
		color: var(--gold);
	}

	.flow-node strong {
		font-size: 0.9rem;
		color: var(--text);
	}

	.node-meta {
		font-size: 0.74rem;
		color: var(--text-muted);
	}

	.flow-arrow {
		color: var(--crimson);
		font-size: 1.2rem;
		text-align: center;
	}

	.services-grid {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 1.15rem;
	}

	.service-card {
		display: flex;
		flex-direction: column;
		gap: 0.85rem;
	}

	.service-top {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.5rem;
	}

	.service-top h3 {
		font-size: 1.12rem;
	}

	.service-summary {
		color: var(--text-muted);
		font-size: 0.92rem;
		flex: 1;
	}

	.service-meta {
		margin: 0;
		padding-top: 0.85rem;
		border-top: 1px solid var(--border);
		display: flex;
		flex-direction: column;
		gap: 0.45rem;
		font-size: 0.76rem;
	}

	.service-meta div {
		display: flex;
		flex-direction: column;
		gap: 0.1rem;
	}

	.service-meta dt {
		color: var(--text-dim);
		text-transform: uppercase;
		letter-spacing: 0.05em;
		font-size: 0.68rem;
	}

	.service-meta dd {
		margin: 0;
		color: var(--text-muted);
	}

	.two-col {
		display: grid;
		grid-template-columns: 1.25fr 0.75fr;
		gap: 1.25rem;
	}

	.sub-h2 {
		font-size: 1.35rem;
		margin-top: 0.35rem;
		margin-bottom: 1.15rem;
	}

	.lessons-list {
		display: flex;
		flex-direction: column;
		gap: 1rem;
	}

	.lesson h3 {
		font-size: 1rem;
		margin-bottom: 0.25rem;
	}

	.lesson p {
		color: var(--text-muted);
		font-size: 0.93rem;
	}

	.roadmap-list {
		margin: 0;
		padding-left: 1.15rem;
		display: flex;
		flex-direction: column;
		gap: 0.7rem;
		color: var(--text-muted);
		font-size: 0.94rem;
	}

	.roadmap-list li::marker {
		color: var(--gold);
	}

	@media (max-width: 960px) {
		.specs-grid {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}

		.flow-diagram {
			grid-template-columns: 1fr;
		}

		.flow-arrow {
			transform: rotate(90deg);
		}

		.services-grid,
		.shots-grid,
		.two-col {
			grid-template-columns: 1fr;
		}
	}

	@media (max-width: 540px) {
		.specs-grid {
			grid-template-columns: 1fr;
		}
	}
</style>
