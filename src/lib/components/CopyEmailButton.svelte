<script lang="ts">
	import { site } from '#lib/data/site.ts';

	interface Props {
		compact?: boolean;
		label?: string;
	}

	let { compact = false, label = 'Copy Email' }: Props = $props();
	let copied = $state(false);
	let resetTimer: ReturnType<typeof setTimeout> | null = null;

	async function copyEmail() {
		if (!site.email) return;
		try {
			await navigator.clipboard.writeText(site.email);
			copied = true;
			if (resetTimer) clearTimeout(resetTimer);
			resetTimer = setTimeout(() => {
				copied = false;
			}, 2000);
		} catch {
			window.location.href = `mailto:${site.email}`;
		}
	}
</script>

{#if site.email}
	<button
		type="button"
		class={compact ? 'copy-chip mono' : 'btn btn-secondary'}
		class:is-copied={copied}
		onclick={copyEmail}
		title="Copy {site.email}"
	>
		{#if copied}
			<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
				<path d="M20 6L9 17l-5-5" stroke-linecap="round" stroke-linejoin="round" />
			</svg>
			<span>Copied!</span>
		{:else}
			<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.9" aria-hidden="true">
				<rect x="9" y="9" width="13" height="13" rx="2" />
				<path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
			</svg>
			<span>{label}</span>
		{/if}
	</button>
{/if}

<style>
	.copy-chip {
		display: inline-flex;
		align-items: center;
		gap: 0.4rem;
		padding: 0.3rem 0.65rem;
		border-radius: 7px;
		font-size: 0.78rem;
		color: var(--text-muted);
		background: rgba(255, 255, 255, 0.04);
		border: 1px solid var(--border);
		cursor: pointer;
		transition:
			color 0.18s ease,
			border-color 0.18s ease,
			background-color 0.18s ease;
	}

	.copy-chip:hover {
		color: var(--gold);
		border-color: var(--border-hover);
	}

	.is-copied {
		color: #7ee787 !important;
		border-color: rgba(126, 231, 135, 0.38) !important;
	}
</style>
