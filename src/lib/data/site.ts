export type ProjectCategory = 'cyber' | 'homelab' | 'software';

export interface Project {
	slug: string;
	name: string;
	tagline: string;
	outcome: string;
	description: string;
	category: ProjectCategory;
	status: 'Deployed' | 'In Progress' | 'Live';
	stack: string[];
	highlights: string[];
	repoUrl?: string;
	liveUrl?: string;
	featured?: boolean;
	showOnResume?: boolean;
}

export interface Certification {
	name: string;
	code: string;
	issuer: string;
	date: string;
	status: 'Earned' | 'In Progress';
	badgeUrl?: string;
	note: string;
}

export interface HomelabService {
	name: string;
	runtime: string;
	endpoint: string;
	security: string;
	status: 'Running' | 'Planned';
	summary: string;
}

export interface EducationEntry {
	school: string;
	location?: string;
	degree: string;
	period: string;
	details: string;
}

export interface ExperienceEntry {
	role: string;
	organization: string;
	period: string;
	bullets: string[];
}

export const site = {
	handle: 'czezma',
	domain: 'czezma.dev',
	name: 'Aidan Head',
	role: 'CS Student & Aspiring Cybersecurity Analyst',
	location: 'North Texas, USA',
	availability: 'Seeking Summer 2027 IT / Cybersecurity Internship',
	bio: 'CS student in North Texas (4.0 GPA, CompTIA Network+). I like figuring out how systems work under the hood and all the security measures behind them, mostly through my Fedora home server, Network+/Security+ study, and C++ projects.',
	about: [
		"I'm finishing my Associate of Science in Computer Science at Grayson College (4.0 GPA, May 2027), then transferring to Southeastern Oklahoma State University in Fall 2027 for my B.S.",
		"I got into IT and cybersecurity out of a genuine love for learning how tech works and what it takes to lock it down. While studying for Network+ and Security+, I've especially enjoyed digging into topics like Spanning Tree Protocol (STP), WPA2 vs. WPA3, symmetric and asymmetric encryption, and the math behind RSA.",
		"At home, I run Fedora on an old gaming PC I bought from a friend and upgraded with a better GPU to run larger local LLMs. A friend recommended Fedora as a good middle ground between CLI and GUI with faster updates than Ubuntu, and running it daily got me hands-on with SELinux, firewalld, systemd, and Podman. For Summer 2027, I'm looking for an internship where I can put my networking knowledge to work hands-on (or start wherever a team needs me and grow from there)."
	],
	email: 'aidan.head.tech@gmail.com',
	discordUserId: '406538571697356801',
	resumePdfPath: '/resume_wbs.pdf',
	links: {
		github: 'https://github.com/Czezma',
		linkedin: 'https://www.linkedin.com/in/aidan-head/',
		networkPlusBadge: 'https://www.credly.com/badges/7c49d32e-4b3b-40eb-a9da-cef19e0e2e4f'
	}
};

export const certifications: Certification[] = [
	{
		name: 'CompTIA Network+',
		code: 'N10-009',
		issuer: 'CompTIA',
		date: 'July 2026',
		status: 'Earned',
		badgeUrl: site.links.networkPlusBadge,
		note: 'Routing, switching (STP), DNS/DHCP, subnetting, wireless security (WPA2/WPA3), and network troubleshooting.'
	},
	{
		name: 'CompTIA Security+',
		code: 'SY0-701',
		issuer: 'CompTIA',
		date: 'Expected January 2027',
		status: 'In Progress',
		note: 'Studying cryptography (symmetric, asymmetric, RSA), access controls, threat analysis, and security operations.'
	}
];

export const skills = [
	{
		group: 'Operating Systems',
		items: ['Fedora Linux', 'Ubuntu Linux', 'Windows 11']
	},
	{
		group: 'Networking',
		items: ['TCP/IP', 'DNS / Pi-hole', 'DHCP / APIPA', 'Subnetting', 'STP', 'WPA2 / WPA3']
	},
	{
		group: 'Tools & Security',
		items: ['SSH', 'Tailscale', 'Wireshark', 'Nmap', 'systemd', 'journalctl', 'Podman', 'firewalld', 'SELinux']
	},
	{
		group: 'Programming & Hardware',
		items: ['C++', 'Python', 'Git', 'PC Assembly', 'Ethernet / PoE']
	}
];

export const projects: Project[] = [
	{
		slug: 'sentinel-auth-log-analyzer',
		name: 'Sentinel (AuthLogAnalyzer)',
		tagline: 'C++ CLI tool for parsing Linux auth logs and spotting suspicious IP activity.',
		outcome: 'Parses SSH auth logs and flags brute-force and username enumeration/spraying per IP with configurable thresholds; report export in progress.',
		description:
			'Built to combine my C++ coursework from school with the cybersecurity concepts I study on my own. The goal is to read in a Linux .log file, parse it for suspicious IP-based login activity, and generate a security report.',
		category: 'cyber',
		status: 'In Progress',
		stack: ['C++', 'Linux Auth Logs', 'CLI', 'Git'],
		highlights: [
			'Modular C++17 CLI pipeline separating file I/O (log_reader), SSH log parsing with IPv4/port validation (log_parser), and detection (log_analyzer)',
			'Tracks failed/accepted attempts and unique targeted usernames per IP (unordered_map + set) to flag brute-force and username enumeration/spraying',
			'Supports configurable detection thresholds with validated input; next up: security report file export and testing against real Fedora logs'
		],
		repoUrl: 'https://github.com/Czezma/AuthLogAnalyzer',
		featured: true
	},
	{
		slug: 'pihole-homelab',
		name: 'Containerized DNS Sinkhole (Pi-hole + Podman)',
		tagline: 'Pi-hole v6 running in Podman on Fedora Linux with SELinux and firewalld.',
		outcome: 'Blocks ads and trackers on my PC and iPhone without changing the household router DNS.',
		description:
			"I wanted ad and tracker blocking on my own devices without changing the router's DNS for everyone else in the house, so I put Pi-hole v6 in a Podman container on my Fedora server.",
		category: 'homelab',
		status: 'Deployed',
		stack: ['Fedora Linux', 'Podman', 'Pi-hole v6', 'SELinux', 'firewalld', 'DNS'],
		highlights: [
			'Reserved a static LAN IP via DHCP and isolated Pi-hole on a Podman bridge network',
			'Kept SELinux enforcing with :Z volume labels and opened only ports 53 (TCP/UDP) and 8080 in firewalld',
			'Configured Windows and iOS endpoints with single-server DNS and verified sinkholing via nslookup'
		],
		repoUrl: 'https://github.com/Czezma/pihole-homelab',
		featured: true
	},
	{
		slug: 'fedora-homelab-admin',
		name: 'Fedora Home Server & Bots',
		tagline: 'Repurposed gaming rig running Fedora, local LLMs, systemd bots, and Tailscale.',
		outcome: 'Hosts persistent systemd services and local LLM workloads with SSH locked down to Tailscale.',
		description:
			'An old gaming rig I bought from a friend for a dedicated home server, upgraded with a better GPU to run larger local LLMs. It runs multiple private Discord bots (music playback and conversational group bots) as persistent systemd services, managed over SSH and Tailscale.',
		category: 'homelab',
		status: 'Deployed',
		stack: ['Fedora Linux', 'systemd', 'journalctl', 'SSH', 'Tailscale', 'Local LLMs'],
		highlights: [
			'Upgraded the GPU on a repurposed gaming desktop to support higher-parameter local LLMs',
			'Manages multiple private Discord bots as persistent systemd services with log monitoring via journalctl',
			'Administered remotely over SSH and Tailscale (including iOS Shortcut triggers) with firewalld zone rules'
		],
		featured: true
	},
	{
		slug: 'czezma-dev',
		name: 'czezma.dev',
		tagline: 'Personal site for my resume, projects, and homelab notes on Cloudflare Workers.',
		outcome: 'Live portfolio built with SvelteKit and deployed to Cloudflare Workers.',
		description:
			'Personal site built with SvelteKit and Cloudflare Workers to keep my resume, projects, homelab documentation, and writeups in one place.',
		category: 'software',
		status: 'Live',
		stack: ['SvelteKit', 'Svelte 5', 'TypeScript', 'Cloudflare Workers', 'Vite'],
		highlights: [
			'Single-file data config (src/lib/data/site.ts) for quick project, homelab, and resume updates',
			'Dedicated /resume page with direct PDF download/print alongside filterable projects and writeups',
			'Deployed via Wrangler on Cloudflare Workers'
		],
		repoUrl: 'https://github.com/Czezma/czezma.dev',
		liveUrl: 'https://czezma.dev',
		featured: false,
		showOnResume: false
	}
];

export const homelab = {
	summary:
		'I run Fedora on an old gaming PC I bought from a friend and upgraded with a better GPU for larger local LLMs. I picked Fedora for its CLI/GUI balance and faster release cadence compared to Ubuntu, and use it to host Pi-hole, private Discord bots, and networking experiments.',
	hostSpecs: [
		{ label: 'Hardware', value: 'Repurposed Gaming PC (Upgraded GPU)' },
		{ label: 'Host OS', value: 'Fedora Linux' },
		{ label: 'Remote Access', value: 'SSH + Tailscale VPN' },
		{ label: 'Security', value: 'SELinux Enforcing · firewalld Zones' }
	],
	services: [
		{
			name: 'Pi-hole v6 DNS Sinkhole',
			runtime: 'Podman (--restart unless-stopped)',
			endpoint: 'LAN DNS :53 (TCP/UDP) · Web UI :8080',
			security: 'SELinux :Z mount · firewalld allowlist',
			status: 'Running',
			summary:
				'Network-level ad and tracker filtering on a dedicated Podman bridge network, forwarding clean queries to 1.1.1.1 and 9.9.9.9.'
		},
		{
			name: 'Private Discord Bots & Local LLMs',
			runtime: 'Native systemd units + upgraded GPU',
			endpoint: 'Host background daemons',
			security: 'CLI-managed · monitored via journalctl',
			status: 'Running',
			summary:
				'Multiple private bots (music playback and conversational group bots backed by local LLMs) running persistently under systemd.'
		},
		{
			name: 'Tailscale + SSH Management',
			runtime: 'WireGuard Mesh VPN + OpenSSH',
			endpoint: 'Private Tailnet · zero public ports',
			security: 'Dedicated tailscale0 firewalld zone',
			status: 'Running',
			summary:
				'Remote CLI administration and iOS Shortcut SSH triggers routed privately over Tailscale without exposing port 22 to the internet.'
		},
		{
			name: 'Unbound Recursive Resolver',
			runtime: 'Podman / Host Service',
			endpoint: 'Local upstream for Pi-hole',
			security: 'DNSSEC validation · direct root resolution',
			status: 'Planned',
			summary:
				'Pair Pi-hole with Unbound for full local recursive DNS resolution without relying on third-party upstream resolvers.'
		}
	] satisfies HomelabService[],
	lessonsLearned: [
		{
			title: 'Tailscale SSH blocked by firewalld zone rules',
			detail:
				'An iOS Shortcut running SSH over Tailscale was being silently ignored even though sshd was listening on port 22 and Tailscale was routing packets properly. Fedora had placed the tailscale0 interface into its own tailscale firewalld zone, which did not allow SSH until I explicitly added it (runtime and permanent).'
		},
		{
			title: 'Secondary DNS is not a strict fallback',
			detail:
				'Client OS resolvers query primary and secondary DNS servers concurrently, so leaving a public secondary DNS configured lets traffic bypass Pi-hole.'
		},
		{
			title: 'Podman NAT & SELinux confinement',
			detail:
				'Podman isolates containers on a private bridge subnet and SELinux blocks unlabeled bind mounts by default, requiring :Z volume labels and explicit cross-subnet DNS listening.'
		},
		{
			title: 'Encrypted client DNS bypasses',
			detail:
				'Browser DNS-over-HTTPS (DoH) and Apple iCloud Private Relay / Limit IP Address Tracking tunnel DNS over port 443 and must be disabled on local networks so Pi-hole filters all queries.'
		}
	],
	roadmap: [
		'Pair Pi-hole with Unbound for full local recursive DNS with DNSSEC',
		'Route mobile device DNS queries through Pi-hole remotely over Tailscale',
		'Automate scheduled backups for Pi-hole blocklists and server configs',
		'Feed real Linux auth logs from the Fedora host into Sentinel (AuthLogAnalyzer)'
	],
	screenshots: [
		{
			src: '/images/homelab/podman_dns_verification.png',
			title: 'Podman Container & nslookup Sinkhole Verification',
			caption:
				'Verified Pi-hole listening on ports 53 and 8080, resolving google.com normally while sinkholing doubleclick.net to 0.0.0.0.'
		},
		{
			src: '/images/homelab/pihole_dashboard.png',
			title: 'Pi-hole v6 Network Overview (Active Clients)',
			caption:
				'Confirmed only my manually configured Windows PC and iPhone endpoints route DNS through the Podman container without affecting household router defaults.'
		}
	]
};

export const education: EducationEntry[] = [
	{
		school: 'Grayson College',
		location: 'Denison, TX',
		degree: 'Associate of Science in Computer Science',
		period: 'Expected May 2027',
		details: 'GPA: 4.0/4.0 · 3× President’s List · Phi Theta Kappa Honor Society'
	},
	{
		school: 'Southeastern Oklahoma State University',
		degree: 'B.S. in Computer Science (Planned Transfer)',
		period: 'Transferring Fall 2027',
		details: 'Continuing undergraduate Computer Science study with a focus on cybersecurity & systems.'
	}
];

export const experience: ExperienceEntry[] = [
	{
		role: 'Sales Associate',
		organization: 'Dollar General',
		period: 'April 2024 – November 2024',
		bullets: [
			'Delivered responsive customer service in a fast-paced retail environment, maintaining the highest customer satisfaction rating among peers.',
			'Operated point-of-sale systems, processed transactions accurately, and resolved customer inquiries with professionalism.',
			'Managed inventory restocking to meet store quotas while maintaining organized merchandise and store standards.'
		]
	}
];

export const troubleshootingHighlights = [
	'Diagnosed and resolved Windows DHCP/APIPA and Wi-Fi connectivity issues using ipconfig, subnet verification, and link/signal analysis.',
	'Troubleshot wired and wireless network issues by evaluating Wi-Fi extender signal strength, Ethernet links, and endpoint IP configurations.',
	'Performed desktop hardware upgrades and component replacements (GPUs, RAM, NVMe SSDs, case fans) and assisted with physical Ethernet and PoE network equipment installation.'
];
