<script lang="ts">
	import { site } from '#lib/data/site.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const post = $derived(data.writeup);
</script>

<svelte:head>
	<title>{post.title} · {site.name} | {site.domain}</title>
	<meta name="description" content={post.summary} />
</svelte:head>

<article class="container article-wrap">
	<header class="article-header">
		<a href="/writeups" class="back-link mono">← All Writeups</a>

		<div class="meta-row mono">
			<span class="cat-label">{post.category}</span>
			<span class="meta-dim">· {post.date} · {post.readTime}</span>
		</div>

		<h1>{post.title}</h1>
		<p class="lead">{post.summary}</p>

		<div class="header-footer">
			<p class="tags-line mono">{post.tags.join(' · ')}</p>

			{#if post.repoUrl}
				<a href={post.repoUrl} target="_blank" rel="noreferrer" class="btn btn-secondary mono repo-btn">
					GitHub ↗
				</a>
			{/if}
		</div>
	</header>

	<div class="article-body">
		{#each post.sections as section (section.heading)}
			<section class="prose-section">
				<h2>{section.heading}</h2>

				{#each section.paragraphs as p (p)}
					<p>{p}</p>
				{/each}

				{#if section.image}
					<figure class="article-figure">
						<img src={section.image.src} alt={section.image.alt} loading="lazy" />
						{#if section.image.caption}
							<figcaption>{section.image.caption}</figcaption>
						{/if}
					</figure>
				{/if}

				{#if section.code}
					<div class="code-block">
						{#if section.code.label}
							<div class="code-label mono">{section.code.label}</div>
						{/if}
						<pre class="mono"><code>{section.code.content}</code></pre>
					</div>
				{/if}

				{#if section.bullets}
					<ul class="prose-list">
						{#each section.bullets as item (item)}
							<li>{item}</li>
						{/each}
					</ul>
				{/if}

				{#if section.callout}
					<aside class="callout">
						<span class="callout-title mono">{section.callout.title}</span>
						<p>{section.callout.body}</p>
					</aside>
				{/if}
			</section>
		{/each}
	</div>
</article>

<style>
	.article-wrap {
		max-width: 740px;
		padding-top: 2.5rem;
	}

	.back-link {
		display: inline-block;
		font-size: 0.8rem;
		color: var(--text-dim);
		margin-bottom: 1.5rem;
		transition: color 0.15s ease;
	}

	.back-link:hover {
		color: var(--gold);
	}

	.article-header {
		padding-bottom: 1.75rem;
		border-bottom: 1px solid var(--border);
		margin-bottom: 2.25rem;
	}

	.meta-row {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		font-size: 0.78rem;
		margin-bottom: 0.7rem;
	}

	.cat-label {
		color: var(--gold);
	}

	.meta-dim {
		color: var(--text-dim);
	}

	.article-header h1 {
		font-size: clamp(1.75rem, 3.8vw, 2.35rem);
		line-height: 1.18;
		font-weight: 600;
	}

	.lead {
		margin-top: 0.85rem;
		font-size: 1rem;
		color: var(--text-muted);
		line-height: 1.65;
	}

	.header-footer {
		margin-top: 1.25rem;
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
	}

	.tags-line {
		font-size: 0.76rem;
		color: var(--text-dim);
	}

	.repo-btn {
		font-size: 0.78rem;
		padding: 0.42rem 0.8rem;
	}

	.article-body {
		display: flex;
		flex-direction: column;
		gap: 2.25rem;
	}

	.prose-section {
		display: flex;
		flex-direction: column;
		gap: 0.9rem;
	}

	.prose-section h2 {
		font-size: 1.3rem;
		font-weight: 600;
	}

	.prose-section p {
		color: var(--text-muted);
		font-size: 0.97rem;
		line-height: 1.72;
	}

	.article-figure {
		margin: 0.35rem 0;
		border-radius: var(--radius-md);
		overflow: hidden;
		background: var(--bg-card);
		border: 1px solid var(--border);
	}

	.article-figure img {
		display: block;
		width: 100%;
		height: auto;
		background: #07080a;
	}

	.article-figure figcaption {
		padding: 0.7rem 0.95rem;
		font-size: 0.84rem;
		color: var(--text-muted);
		line-height: 1.55;
		border-top: 1px solid var(--border);
	}

	.code-block {
		border-radius: var(--radius-md);
		background: #0f1116;
		border: 1px solid var(--border);
		overflow: hidden;
	}

	.code-label {
		padding: 0.42rem 0.9rem;
		font-size: 0.72rem;
		color: var(--text-dim);
		border-bottom: 1px solid var(--border);
		background: var(--bg-subtle);
	}

	.code-block pre {
		margin: 0;
		padding: 0.95rem 1rem;
		overflow-x: auto;
		font-size: 0.82rem;
		line-height: 1.6;
		color: #e4e7ee;
	}

	.prose-list {
		margin: 0;
		padding-left: 1.2rem;
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
		color: var(--text-muted);
		font-size: 0.95rem;
	}

	.prose-list li::marker {
		color: var(--crimson);
	}

	.callout {
		margin-top: 0.25rem;
		padding: 0.95rem 1.15rem;
		border-radius: var(--radius-sm);
		background: var(--bg-card);
		border: 1px solid var(--border);
		border-left: 3px solid var(--gold);
		display: flex;
		flex-direction: column;
		gap: 0.35rem;
	}

	.callout-title {
		font-size: 0.74rem;
		text-transform: uppercase;
		letter-spacing: 0.05em;
		color: var(--gold);
	}

	.callout p {
		font-size: 0.92rem;
		color: var(--text);
		line-height: 1.62;
	}
</style>
