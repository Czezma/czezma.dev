<script lang="ts">
	import { homelab, site } from '#lib/data/site.ts';

	let expandedShot = $state<{ src: string; title: string; caption: string } | null>(null);
</script>

<svelte:head>
	<title>Linux Homelab · {site.name} | {site.domain}</title>
	<meta
		name="description"
		content="Fedora Linux homelab, hardened Cisco Catalyst 3560-CX switch, Podman container isolation, SELinux, firewalld, and Pi-hole DNS deployment by {site.name}."
	/>
</svelte:head>

<section class="page-hero">
	<div class="container">
		<h1>Linux Homelab</h1>
		<p>{homelab.summary}</p>
	</div>
</section>

<div class="container lab-stack">
	<!-- Host Overview -->
	<section>
		<dl class="specs-strip mono">
			{#each homelab.hostSpecs as spec (spec.label)}
				<div class="spec-cell">
					<dt>{spec.label}</dt>
					<dd>{spec.value}</dd>
				</div>
			{/each}
		</dl>
	</section>

	<!-- Switch Topology -->
	<section>
		<div class="section-header">
			<h2>How My Desk Is Wired (HERMES-SW01)</h2>
			<div class="arch-links mono">
				<a href="/writeups/cisco-catalyst-3560cx-switch-hardening" class="section-link">
					Read full writeup →
				</a>
			</div>
		</div>

		<div class="flow-diagram mono" aria-label="Cisco Catalyst 3560-CX desk switch layout">
			<div class="flow-node">
				<span class="node-kicker">Uplink · Gi0/9</span>
				<strong>Home Router</strong>
				<span class="node-meta">1 Gbps · VLAN 1 · 20 LAN/Wi-Fi MACs</span>
			</div>

			<span class="flow-arrow" aria-hidden="true">→</span>

			<div class="flow-node flow-node-host">
				<span class="node-kicker">Managed Switch</span>
				<strong>Cisco 3560-CX (192.168.1.2)</strong>
				<span class="node-meta">SSHv2 only · 2048-bit RSA/DH · Rapid PVST+</span>
			</div>

			<span class="flow-arrow" aria-hidden="true">→</span>

			<div class="flow-node">
				<span class="node-kicker">Access · Gi0/1–4</span>
				<strong>Fedora · Chimera · Aegis · TV</strong>
				<span class="node-meta">Access mode · PortFast + BPDU Guard</span>
			</div>

			<span class="flow-arrow" aria-hidden="true">→</span>

			<div class="flow-node">
				<span class="node-kicker">Locked & Reserved</span>
				<strong>VLAN 999 · Gi0/8 SPAN</strong>
				<span class="node-meta">Unused ports shutdown · SPAN ready</span>
			</div>
		</div>
	</section>

	<!-- DNS & Container Architecture Flow -->
	<section>
		<div class="section-header">
			<h2>How DNS Traffic Flows</h2>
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
				<strong>6 Windows & iOS Devices</strong>
				<span class="node-meta">Static Host DNS · DoH off</span>
			</div>

			<span class="flow-arrow" aria-hidden="true">→</span>

			<div class="flow-node flow-node-host">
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
				<span class="node-kicker">Recursive DNS</span>
				<strong>Unbound (:5335)</strong>
				<span class="node-meta">0.0.0.0 sinkhole · DNSSEC root lookups</span>
			</div>
		</div>
	</section>

	<!-- Services -->
	<section>
		<div class="section-header">
			<h2>What's Running</h2>
		</div>

		<div class="services-grid">
			{#each homelab.services as svc (svc.name)}
				<article class="card service-card">
					<div class="service-top">
						<h3>{svc.name}</h3>
						<span
							class="status-label"
							class:is-live={svc.status === 'Running'}
							class:is-wip={svc.status === 'Planned'}
						>
							{svc.status}
						</span>
					</div>
					<p class="service-summary">{svc.summary}</p>
					{#if svc.writeupSlug}
						<a href="/writeups/{svc.writeupSlug}" class="section-link mono service-writeup-link">
							Read writeup →
						</a>
					{/if}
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
			<h2>Verification Screenshots</h2>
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
		<div>
			<div class="section-header">
				<h2>What I Learned</h2>
			</div>
			<div class="lessons-list">
				{#each homelab.lessonsLearned as item (item.title)}
					<div class="lesson">
						<h3>{item.title}</h3>
						<p>{item.detail}</p>
					</div>
				{/each}
			</div>
		</div>

		<div>
			<div class="section-header">
				<h2>Roadmap</h2>
			</div>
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
		gap: 2.75rem;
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
		font-size: 0.82rem;
		color: var(--text);
	}

	.arch-links {
		display: flex;
		flex-wrap: wrap;
		gap: 1.1rem;
	}

	.hint-dim {
		font-size: 0.76rem;
		color: var(--text-dim);
	}

	.flow-diagram {
		display: grid;
		grid-template-columns: 1fr auto 1fr auto 1fr auto 1fr;
		align-items: stretch;
		gap: 0.6rem;
	}

	.flow-node {
		padding: 0.9rem 1rem;
		border-radius: var(--radius-md);
		background: var(--bg-card);
		border: 1px solid var(--border);
		display: flex;
		flex-direction: column;
		gap: 0.25rem;
	}

	.flow-node-host {
		border-color: rgba(240, 180, 41, 0.4);
	}

	.node-kicker {
		font-size: 0.66rem;
		text-transform: uppercase;
		letter-spacing: 0.06em;
		color: var(--gold);
	}

	.flow-node strong {
		font-size: 0.86rem;
		color: var(--text);
	}

	.node-meta {
		font-size: 0.72rem;
		color: var(--text-muted);
	}

	.flow-arrow {
		color: var(--text-dim);
		font-size: 1rem;
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.services-grid {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 1rem;
	}

	.service-card {
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
	}

	.service-top {
		display: flex;
		align-items: baseline;
		justify-content: space-between;
		gap: 0.65rem;
	}

	.service-top h3 {
		font-size: 1rem;
		font-weight: 600;
	}

	.service-summary {
		color: var(--text-muted);
		font-size: 0.9rem;
		flex: 1;
	}

	.service-writeup-link {
		align-self: flex-start;
		font-size: 0.78rem;
	}

	.service-meta {
		margin: 0;
		padding-top: 0.75rem;
		border-top: 1px solid var(--border);
		display: flex;
		flex-direction: column;
		gap: 0.45rem;
		font-size: 0.75rem;
	}

	.service-meta div {
		display: flex;
		flex-direction: column;
		gap: 0.08rem;
	}

	.service-meta dt {
		color: var(--text-dim);
		text-transform: uppercase;
		letter-spacing: 0.05em;
		font-size: 0.66rem;
	}

	.service-meta dd {
		margin: 0;
		color: var(--text-muted);
	}

	.shots-grid {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 1rem;
	}

	.shot-card {
		text-align: left;
		cursor: pointer;
		padding: 0.85rem;
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
		color: inherit;
		font-family: inherit;
	}

	.shot-frame {
		border-radius: var(--radius-sm);
		overflow: hidden;
		border: 1px solid var(--border);
		background: #07080a;
		aspect-ratio: 16 / 10;
	}

	.shot-frame img {
		width: 100%;
		height: 100%;
		object-fit: cover;
	}

	.shot-copy h3 {
		font-size: 0.96rem;
		font-weight: 600;
	}

	.shot-copy p {
		margin-top: 0.3rem;
		font-size: 0.86rem;
		color: var(--text-muted);
	}

	.two-col {
		display: grid;
		grid-template-columns: 1.3fr 0.7fr;
		gap: 2.5rem;
		align-items: start;
	}

	.lessons-list {
		display: flex;
		flex-direction: column;
	}

	.lesson {
		padding: 0.9rem 0;
		border-bottom: 1px solid var(--border);
	}

	.lesson:first-child {
		padding-top: 0;
	}

	.lesson h3 {
		font-size: 0.96rem;
		font-weight: 600;
		margin-bottom: 0.25rem;
	}

	.lesson p {
		color: var(--text-muted);
		font-size: 0.9rem;
		line-height: 1.62;
	}

	.roadmap-list {
		margin: 0;
		padding-left: 1.15rem;
		display: flex;
		flex-direction: column;
		gap: 0.7rem;
		color: var(--text-muted);
		font-size: 0.9rem;
	}

	.roadmap-list li::marker {
		color: var(--gold);
	}

	.lightbox {
		position: fixed;
		inset: 0;
		z-index: 90;
		background: rgba(5, 6, 8, 0.88);
		display: flex;
		align-items: center;
		justify-content: center;
		padding: 1.5rem;
	}

	.lightbox-inner {
		max-width: 960px;
		width: 100%;
		background: var(--bg-card);
		border: 1px solid var(--border-hover);
		border-radius: var(--radius-lg);
		padding: 1rem 1.15rem;
		display: flex;
		flex-direction: column;
		gap: 0.8rem;
	}

	.lightbox-top {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
	}

	.close-lb {
		padding: 0.35rem 0.7rem;
		font-size: 0.76rem;
	}

	.lightbox-img {
		width: 100%;
		max-height: 72vh;
		object-fit: contain;
		border-radius: var(--radius-sm);
		background: #07080a;
		border: 1px solid var(--border);
	}

	.lightbox-caption {
		font-size: 0.88rem;
		color: var(--text-muted);
	}

	@media (max-width: 860px) {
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
		.specs-strip {
			grid-template-columns: 1fr;
		}

		.spec-cell {
			border-right: none;
		}

		.spec-cell:nth-last-child(2) {
			border-bottom: 1px solid var(--border);
		}
	}
</style>
