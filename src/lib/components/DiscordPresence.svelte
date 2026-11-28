<script lang="ts">
	import { onMount } from 'svelte';
	import { site } from '#lib/data/site.ts';

	interface LanyardActivity {
		id: string;
		name: string;
		type: number;
		state?: string;
		details?: string;
		application_id?: string;
		timestamps?: {
			start?: number;
			end?: number;
		};
		assets?: {
			large_image?: string;
			large_text?: string;
			small_image?: string;
			small_text?: string;
		};
		emoji?: {
			name: string;
		};
	}

	interface LanyardSpotify {
		track_id: string;
		timestamps: { start: number; end: number };
		song: string;
		artist: string;
		album_art_url: string;
		album: string;
	}

	interface LanyardData {
		discord_user: {
			id: string;
			username: string;
			global_name?: string | null;
			avatar?: string | null;
		};
		discord_status: 'online' | 'idle' | 'dnd' | 'offline';
		activities: LanyardActivity[];
		listening_to_spotify: boolean;
		spotify: LanyardSpotify | null;
	}

	// Default Discord Client ID used by PKBeam/AMWin-RP
	const AMWIN_APP_ID = '1066220978406953012';

	const userId = $derived(site.discordUserId.trim());

	let presence = $state<LanyardData | null>(null);
	let loading = $state(false);
	let errorMsg = $state<string | null>(null);
	let now = $state(Date.now());

	const statusMeta: Record<string, { label: string; color: string }> = {
		online: { label: 'Online', color: '#3ba55d' },
		idle: { label: 'Idle', color: '#faa81a' },
		dnd: { label: 'Do Not Disturb', color: '#ed4245' },
		offline: { label: 'Offline', color: '#6f6880' }
	};

	function cleanText(value: string | undefined): string {
		if (!value) return '';
		// AMWin-RP pads 1-character titles/artists with NUL bytes for Discord RPC
		return value.replace(/\0/g, '').trim();
	}

	function isAppleMusicActivity(activity: LanyardActivity): boolean {
		if (activity.application_id === AMWIN_APP_ID) return true;
		const lower = activity.name.toLowerCase();
		return lower.includes('apple music') || lower.includes('amwin');
	}

	function isPaused(activity: LanyardActivity): boolean {
		const smallImg = activity.assets?.small_image?.toLowerCase() ?? '';
		const smallTxt = activity.assets?.small_text?.toLowerCase() ?? '';
		return smallImg.includes('pause') || smallTxt.includes('pause');
	}

	const customStatus = $derived(
		presence?.activities.find((a) => a.type === 4) ?? null
	);

	const appleMusicActivity = $derived(
		presence?.activities.find((a) => a.type !== 4 && isAppleMusicActivity(a)) ?? null
	);

	const mainActivity = $derived(
		presence?.activities.find(
			(a) => a.type !== 4 && a.name !== 'Spotify' && !isAppleMusicActivity(a)
		) ?? null
	);

	const avatarUrl = $derived.by(() => {
		const u = presence?.discord_user;
		if (!u) return null;
		if (u.avatar) {
			const ext = u.avatar.startsWith('a_') ? 'gif' : 'webp';
			return `https://cdn.discordapp.com/avatars/${u.id}/${u.avatar}.${ext}?size=128`;
		}
		return `https://cdn.discordapp.com/embed/avatars/0.png`;
	});

	function resolveAssetUrl(appId: string | undefined, image: string | undefined): string | null {
		if (!image) return null;
		if (image.startsWith('https://') || image.startsWith('http://')) {
			return image;
		}
		if (image.startsWith('mp:external/')) {
			const httpsIdx = image.indexOf('/https/');
			if (httpsIdx !== -1) return `https://${image.slice(httpsIdx + 7)}`;
			const httpIdx = image.indexOf('/http/');
			if (httpIdx !== -1) return `http://${image.slice(httpIdx + 6)}`;
			return `https://media.discordapp.net/external/${image.slice('mp:external/'.length)}`;
		}
		if (image.startsWith('spotify:')) {
			return `https://i.scdn.co/image/${image.slice('spotify:'.length)}`;
		}
		if (appId) {
			return `https://cdn.discordapp.com/app-assets/${appId}/${image}.png`;
		}
		return null;
	}

	function formatClock(totalSeconds: number): string {
		const clamped = Math.max(0, Math.floor(totalSeconds));
		const hrs = Math.floor(clamped / 3600);
		const mins = Math.floor((clamped % 3600) / 60);
		const secs = clamped % 60;
		const pad = (n: number) => String(n).padStart(2, '0');
		return hrs > 0 ? `${hrs}:${pad(mins)}:${pad(secs)}` : `${mins}:${pad(secs)}`;
	}

	function formatElapsed(startMs: number | undefined, currentMs: number): string | null {
		if (!startMs) return null;
		return `${formatClock((currentMs - startMs) / 1000)} elapsed`;
	}

	function trackProgress(startMs: number | undefined, endMs: number | undefined, currentMs: number): number {
		if (!startMs || !endMs || endMs <= startMs) return 0;
		return Math.min(100, Math.max(0, ((currentMs - startMs) / (endMs - startMs)) * 100));
	}

	function formatTrackTimestamps(
		startMs: number | undefined,
		endMs: number | undefined,
		currentMs: number
	): { current: string; total: string } | null {
		if (!startMs || !endMs || endMs <= startMs) return null;
		const totalSec = (endMs - startMs) / 1000;
		const elapsedSec = Math.min(totalSec, Math.max(0, (currentMs - startMs) / 1000));
		return {
			current: formatClock(elapsedSec),
			total: formatClock(totalSec)
		};
	}

	onMount(() => {
		const timer = setInterval(() => {
			now = Date.now();
		}, 1000);

		if (!userId) {
			return () => clearInterval(timer);
		}

		let ws: WebSocket | null = null;
		let heartbeat: ReturnType<typeof setInterval> | null = null;
		let closed = false;

		loading = true;

		fetch(`https://api.lanyard.rest/v1/users/${encodeURIComponent(userId)}`)
			.then((r) => r.json())
			.then((res: { success?: boolean; data?: LanyardData; error?: { message?: string } }) => {
				if (closed) return;
				if (res.success && res.data) {
					presence = res.data;
					errorMsg = null;
				} else {
					errorMsg = res.error?.message || 'Unable to load Discord presence';
				}
			})
			.catch(() => {
				if (!closed) errorMsg = 'Unable to reach Lanyard API';
			})
			.finally(() => {
				if (!closed) loading = false;
			});

		try {
			ws = new WebSocket('wss://api.lanyard.rest/socket');
			ws.onmessage = (event) => {
				if (closed) return;
				const msg = JSON.parse(event.data as string);
				if (msg.op === 1 && msg.d?.heartbeat_interval) {
					ws?.send(JSON.stringify({ op: 2, d: { subscribe_to_id: userId } }));
					heartbeat = setInterval(() => {
						if (ws?.readyState === WebSocket.OPEN) {
							ws.send(JSON.stringify({ op: 3 }));
						}
					}, msg.d.heartbeat_interval);
				} else if (msg.op === 0 && (msg.t === 'INIT_STATE' || msg.t === 'PRESENCE_UPDATE')) {
					presence = msg.d as LanyardData;
					errorMsg = null;
					loading = false;
				}
			};
		} catch {
			// REST fallback already handled above
		}

		return () => {
			closed = true;
			clearInterval(timer);
			if (heartbeat) clearInterval(heartbeat);
			if (ws) ws.close();
		};
	});
</script>

<div class="card presence-card" aria-live="polite">
	{#if !userId}
		<div class="presence-setup">
			<div class="setup-left">
				<span class="discord-badge" aria-hidden="true">
					<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
						<path
							d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028Z"
						/>
					</svg>
				</span>
				<div>
					<div class="presence-kicker mono">Discord Rich Presence</div>
					<p class="setup-text">
						Ready to go live. Set <code class="mono">discordUserId</code> in
						<code class="mono">src/lib/data/site.ts</code> and join the Lanyard server.
					</p>
				</div>
			</div>
			<a
				href="https://discord.gg/lanyard"
				target="_blank"
				rel="noreferrer"
				class="btn btn-secondary setup-btn mono"
			>
				Connect Lanyard ↗
			</a>
		</div>
	{:else if loading && !presence}
		<div class="presence-loading mono">
			<span class="status-dot" style="background: var(--gold)"></span>
			<span>Connecting to Discord presence…</span>
		</div>
	{:else if errorMsg && !presence}
		<div class="presence-loading mono">
			<span class="status-dot" style="background: var(--text-dim)"></span>
			<span>Discord status unavailable ({errorMsg})</span>
		</div>
	{:else if presence}
		{@const meta = statusMeta[presence.discord_status] ?? statusMeta.offline}
		{@const activityImg = resolveAssetUrl(
			mainActivity?.application_id,
			mainActivity?.assets?.large_image
		)}
		{@const amImg = resolveAssetUrl(
			appleMusicActivity?.application_id,
			appleMusicActivity?.assets?.large_image
		)}
		{@const amPaused = appleMusicActivity ? isPaused(appleMusicActivity) : false}
		{@const amSong = cleanText(appleMusicActivity?.details) || appleMusicActivity?.name || ''}
		{@const amArtist = cleanText(appleMusicActivity?.state)}
		{@const amAlbum = cleanText(appleMusicActivity?.assets?.large_text)}
		{@const amTimes = formatTrackTimestamps(
			appleMusicActivity?.timestamps?.start,
			appleMusicActivity?.timestamps?.end,
			now
		)}
		<div class="presence-grid">
			<!-- Left: Identity + status -->
			<div class="presence-user">
				<div class="avatar-wrap">
					{#if avatarUrl}
						<img src={avatarUrl} alt={presence.discord_user.username} class="avatar" width="48" height="48" />
					{/if}
					<span
						class="avatar-status"
						style="background: {meta.color}"
						title={meta.label}
					></span>
				</div>
				<div class="user-info">
					<div class="user-row">
						<strong class="user-name">
							{presence.discord_user.global_name || presence.discord_user.username}
						</strong>
						<span class="mono user-tag">@{presence.discord_user.username}</span>
					</div>
					<div class="status-line mono">
						<span style="color: {meta.color}">●</span>
						<span>{meta.label}</span>
						{#if customStatus?.state}
							<span class="sep">·</span>
							<span class="custom-text">
								{#if customStatus.emoji?.name}{customStatus.emoji.name} {/if}{customStatus.state}
							</span>
						{/if}
					</div>
				</div>
			</div>

			<!-- Right: Apple Music (AMWin-RP), Spotify, and/or Active App -->
			<div class="presence-activities">
				{#if appleMusicActivity}
					<div class="activity-row">
						{#if amImg}
							<img
								src={amImg}
								alt={amAlbum || amSong}
								class="activity-thumb"
								width="46"
								height="46"
								onerror={(e) => {
									(e.currentTarget as HTMLImageElement).style.display = 'none';
								}}
							/>
						{/if}
						<div class="activity-meta">
							<div class="activity-title">
								<span class="mono activity-badge apple-badge">
									{amPaused ? 'PAUSED' : 'APPLE MUSIC'}
								</span>
								<strong>{amSong}</strong>
							</div>
							{#if amArtist}
								<p class="activity-line">
									{amArtist}{#if amAlbum && amAlbum !== amSong} · {amAlbum}{/if}
								</p>
							{:else if amAlbum && amAlbum !== amSong}
								<p class="activity-line">{amAlbum}</p>
							{/if}
							{#if !amPaused && amTimes}
								<div class="progress-row">
									<div class="progress-track" aria-hidden="true">
										<div
											class="progress-fill apple-fill"
											style="width: {trackProgress(
												appleMusicActivity.timestamps?.start,
												appleMusicActivity.timestamps?.end,
												now
											)}%"
										></div>
									</div>
									<span class="mono progress-time">{amTimes.current} / {amTimes.total}</span>
								</div>
							{:else if !amPaused && appleMusicActivity.timestamps?.start}
								<span class="mono activity-time">
									{formatElapsed(appleMusicActivity.timestamps.start, now)}
								</span>
							{/if}
						</div>
					</div>
				{:else if presence.listening_to_spotify && presence.spotify}
					{@const sp = presence.spotify}
					{@const spTimes = formatTrackTimestamps(sp.timestamps.start, sp.timestamps.end, now)}
					<div class="activity-row">
						<img
							src={sp.album_art_url}
							alt={sp.album}
							class="activity-thumb"
							width="46"
							height="46"
						/>
						<div class="activity-meta">
							<div class="activity-title">
								<span class="mono activity-badge spotify-badge">SPOTIFY</span>
								<strong>{sp.song}</strong>
							</div>
							<p class="activity-line">by {sp.artist}</p>
							<div class="progress-row">
								<div class="progress-track" aria-hidden="true">
									<div
										class="progress-fill"
										style="width: {trackProgress(sp.timestamps.start, sp.timestamps.end, now)}%"
									></div>
								</div>
								{#if spTimes}
									<span class="mono progress-time">{spTimes.current} / {spTimes.total}</span>
								{/if}
							</div>
						</div>
					</div>
				{/if}

				{#if mainActivity}
					<div class="activity-row">
						{#if activityImg}
							<img
								src={activityImg}
								alt={mainActivity.assets?.large_text || mainActivity.name}
								class="activity-thumb"
								width="46"
								height="46"
								onerror={(e) => {
									(e.currentTarget as HTMLImageElement).style.display = 'none';
								}}
							/>
						{/if}
						<div class="activity-meta">
							<div class="activity-title">
								<span class="mono activity-badge">ACTIVE</span>
								<strong>{mainActivity.name}</strong>
							</div>
							{#if mainActivity.details}
								<p class="activity-line">{mainActivity.details}</p>
							{/if}
							{#if mainActivity.state}
								<p class="activity-line dim">{mainActivity.state}</p>
							{/if}
							{#if mainActivity.timestamps?.start}
								<span class="mono activity-time">
									{formatElapsed(mainActivity.timestamps.start, now)}
								</span>
							{/if}
						</div>
					</div>
				{/if}

				{#if !appleMusicActivity && !(presence.listening_to_spotify && presence.spotify) && !mainActivity}
					<div class="idle-note mono">
						{presence.discord_status === 'offline'
							? 'Currently away from keyboard.'
							: 'No active app or music right now.'}
					</div>
				{/if}
			</div>
		</div>
	{/if}
</div>

<style>
	.presence-card {
		padding: 1.05rem 1.35rem;
		background:
			linear-gradient(135deg, rgba(245, 197, 66, 0.04), rgba(155, 31, 169, 0.05)),
			var(--bg-card);
	}

	.presence-setup {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
	}

	.setup-left {
		display: flex;
		align-items: center;
		gap: 0.9rem;
	}

	.discord-badge {
		width: 40px;
		height: 40px;
		border-radius: 10px;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		background: rgba(88, 101, 242, 0.14);
		border: 1px solid rgba(88, 101, 242, 0.35);
		color: #8b96ff;
		flex-shrink: 0;
	}

	.presence-kicker {
		font-size: 0.72rem;
		text-transform: uppercase;
		letter-spacing: 0.07em;
		color: var(--gold);
	}

	.setup-text {
		margin-top: 0.15rem;
		font-size: 0.9rem;
		color: var(--text-muted);
	}

	.setup-text code {
		font-size: 0.82rem;
		color: var(--text);
		background: rgba(255, 255, 255, 0.06);
		padding: 0.1rem 0.38rem;
		border-radius: 5px;
	}

	.setup-btn {
		font-size: 0.8rem;
		padding: 0.52rem 0.9rem;
	}

	.presence-loading {
		display: flex;
		align-items: center;
		gap: 0.65rem;
		font-size: 0.82rem;
		color: var(--text-muted);
	}

	.status-dot {
		width: 8px;
		height: 8px;
		border-radius: 50%;
		flex-shrink: 0;
	}

	.presence-grid {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 1.15rem 1.75rem;
	}

	.presence-user {
		display: flex;
		align-items: center;
		gap: 0.85rem;
		min-width: 0;
	}

	.avatar-wrap {
		position: relative;
		width: 46px;
		height: 46px;
		flex-shrink: 0;
	}

	.avatar {
		width: 46px;
		height: 46px;
		border-radius: 50%;
		object-fit: cover;
		border: 1px solid var(--border);
	}

	.avatar-status {
		position: absolute;
		right: -1px;
		bottom: -1px;
		width: 13px;
		height: 13px;
		border-radius: 50%;
		border: 2.5px solid #0c0c12;
	}

	.user-info {
		min-width: 0;
	}

	.user-row {
		display: flex;
		flex-wrap: wrap;
		align-items: baseline;
		gap: 0.45rem;
	}

	.user-name {
		font-family: var(--font-display);
		font-size: 0.98rem;
		color: var(--text);
	}

	.user-tag {
		font-size: 0.76rem;
		color: var(--text-dim);
	}

	.status-line {
		margin-top: 0.15rem;
		font-size: 0.76rem;
		color: var(--text-muted);
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.35rem;
	}

	.sep {
		color: var(--text-dim);
	}

	.custom-text {
		color: var(--text-muted);
	}

	.presence-activities {
		flex: 1 1 320px;
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: flex-end;
		gap: 1rem 1.5rem;
	}

	.activity-row {
		display: flex;
		align-items: center;
		gap: 0.8rem;
		max-width: 420px;
		min-width: 240px;
		flex: 0 1 auto;
	}

	.activity-thumb {
		width: 46px;
		height: 46px;
		border-radius: 9px;
		object-fit: cover;
		border: 1px solid var(--border);
		flex-shrink: 0;
	}

	.activity-meta {
		min-width: 0;
		flex: 1;
	}

	.activity-title {
		display: flex;
		align-items: center;
		gap: 0.45rem;
		font-size: 0.9rem;
	}

	.activity-title strong {
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
	}

	.activity-badge {
		font-size: 0.64rem;
		padding: 0.12rem 0.4rem;
		border-radius: 5px;
		color: var(--gold);
		background: rgba(245, 197, 66, 0.12);
		border: 1px solid rgba(245, 197, 66, 0.25);
		flex-shrink: 0;
	}

	.apple-badge {
		color: #fb5c74;
		background: rgba(250, 45, 72, 0.13);
		border-color: rgba(250, 45, 72, 0.32);
	}

	.spotify-badge {
		color: #1ed760;
		background: rgba(30, 215, 96, 0.12);
		border-color: rgba(30, 215, 96, 0.28);
	}

	.activity-line {
		font-size: 0.8rem;
		color: var(--text-muted);
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
	}

	.activity-line.dim {
		color: var(--text-dim);
	}

	.activity-time {
		display: block;
		margin-top: 0.12rem;
		font-size: 0.7rem;
		color: var(--text-dim);
	}

	.progress-row {
		margin-top: 0.35rem;
		display: flex;
		align-items: center;
		gap: 0.55rem;
	}

	.progress-track {
		height: 3px;
		flex: 1;
		min-width: 90px;
		border-radius: 999px;
		background: rgba(255, 255, 255, 0.08);
		overflow: hidden;
	}

	.progress-fill {
		height: 100%;
		background: linear-gradient(90deg, #1ed760, var(--gold));
		transition: width 1s linear;
	}

	.apple-fill {
		background: linear-gradient(90deg, #fa2d48, var(--gold));
	}

	.progress-time {
		font-size: 0.68rem;
		color: var(--text-dim);
		white-space: nowrap;
	}

	.idle-note {
		font-size: 0.78rem;
		color: var(--text-dim);
	}

	@media (max-width: 720px) {
		.presence-activities {
			justify-content: flex-start;
		}
	}
</style>
