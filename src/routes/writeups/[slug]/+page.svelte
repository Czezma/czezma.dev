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
			<span class="tag tag-accent">{post.category}</span>
			<span class="meta-dim">{post.date} · {post.readTime}</span>
		</div>

		<h1>{post.title}</h1>
		<p class="lead">{post.summary}</p>

		<div class="header-footer">
			<div class="tag-row">
				{#each post.tags as tag (tag)}
					<span class="tag">{tag}</span>
				{/each}
			</div>

			{#if post.repoUrl}
				<a href={post.repoUrl} target="_blank" rel="noreferrer" class="btn btn-secondary mono repo-btn">
					View Repository ↗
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
						<span class="eyebrow">{section.callout.title}</span>
						<p>{section.callout.body}</p>
					</aside>
				{/if}
			</section>
		{/each}
	</div>
</article>

<style>
	.article-wrap {
		max-width: 820px;
		padding-top: 2.75rem;
	}

	.back-link {
		display: inline-block;
		font-size: 0.82rem;
		color: var(--text-muted);
		margin-bottom: 1.5rem;
		transition: color 0.18s ease;
	}

	.back-link:hover {
		color: var(--gold);
	}

	.article-header {
		padding-bottom: 2rem;
		border-bottom: 1px solid var(--border);
		margin-bottom: 2.25rem;
	}

	.meta-row {
		display: flex;
		align-items: center;
		gap: 0.85rem;
		font-size: 0.8rem;
		margin-bottom: 0.85rem;
	}

	.meta-dim {
		color: var(--text-dim);
	}

	.article-header h1 {
		font-size: clamp(1.85rem, 4vw, 2.65rem);
		line-height: 1.15;
	}

	.lead {
		margin-top: 1rem;
		font-size: 1.05rem;
		color: var(--text-muted);
		line-height: 1.65;
	}

	.header-footer {
		margin-top: 1.4rem;
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
	}

	.repo-btn {
		font-size: 0.8rem;
		padding: 0.5rem 0.9rem;
	}

	.article-body {
		display: flex;
		flex-direction: column;
		gap: 2.25rem;
	}

	.prose-section {
		display: flex;
		flex-direction: column;
		gap: 0.95rem;
	}

	.prose-section h2 {
		font-size: 1.4rem;
	}

	.prose-section p {
		color: var(--text-muted);
		font-size: 0.99rem;
		line-height: 1.72;
	}

	.code-block {
		border-radius: 12px;
		background: #0a0a10;
		border: 1px solid var(--border);
		overflow: hidden;
	}

	.code-label {
		padding: 0.45rem 0.95rem;
		font-size: 0.72rem;
		color: var(--text-dim);
		border-bottom: 1px solid var(--border);
		background: rgba(255, 255, 255, 0.02);
	}

	.code-block pre {
		margin: 0;
		padding: 1rem;
		overflow-x: auto;
		font-size: 0.84rem;
		line-height: 1.6;
		color: #e9e6f0;
	}

	.prose-list {
		margin: 0;
		padding-left: 1.25rem;
		display: flex;
		flex-direction: column;
		gap: 0.55rem;
		color: var(--text-muted);
		font-size: 0.96rem;
	}

	.prose-list li::marker {
		color: var(--crimson);
	}

	.callout {
		margin-top: 0.35rem;
		padding: 1.15rem 1.3rem;
		border-radius: 12px;
		background: linear-gradient(135deg, rgba(245, 197, 66, 0.07), rgba(155, 31, 169, 0.07));
		border: 1px solid rgba(245, 197, 66, 0.25);
		display: flex;
		flex-direction: column;
		gap: 0.4rem;
	}

	.callout p {
		font-size: 0.94rem;
		color: var(--text);
	}
</style>
