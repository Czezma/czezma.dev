export type ProjectCategory = 'cyber' | 'homelab';

export interface Project {
	slug: string;
	name: string;
	tagline: string;
	outcome: string;
	description: string;
	category: ProjectCategory;
	status: 'Deployed' | 'In Progress' | 'Live' | 'Complete';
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
	resumePdfPath: '/Aidan_Head_Resume.pdf',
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
		items: ['TCP/IP', 'DNS / DNSSEC', 'Pi-hole & Unbound', 'DHCP / APIPA', 'Subnetting', 'STP', 'WPA2 / WPA3']
	},
	{
		group: 'Tools & Security',
		items: ['SSH', 'Tailscale', 'Wireshark', 'Nmap', 'systemd', 'journalctl', 'Podman', 'firewalld', 'SELinux']
	},
	{
		group: 'Programming & Hardware',
		items: ['C++', 'Python', 'Git', 'PC Assembly', 'Hardware Troubleshooting']
	}
];

export const projects: Project[] = [
	{
		slug: 'sentinel-auth-log-analyzer',
		name: 'Sentinel (AuthLogAnalyzer)',
		tagline: 'C++ CLI tool that parses Linux SSH logs, flags suspicious IPs, and exports reports.',
		outcome: 'Parses SSH auth logs, flags brute-force and multi-username attempts per IP with custom thresholds, and exports reports to text files.',
		description:
			'Built to combine my C++ coursework from school with the cybersecurity concepts I study on my own. It reads a Linux auth .log file, pulls out login attempts, flags suspicious IPs, and outputs a summary report to the terminal or a .txt file.',
		category: 'cyber',
		status: 'Complete',
		stack: ['C++17', 'Linux Auth Logs', 'CLI', 'Git'],
		highlights: [
			'Split into separate C++17 modules: log_reader, log_parser, log_analyzer, report_generator, and utilities',
			'Validates IPv4 octets and TCP ports (1–65535), then tracks per-IP logins with unordered_map and set to catch brute-force and multi-username attempts',
			'Tested against real Fedora journalctl SSH logs (parsed 1,000 auth events out of 2,709 lines) and exports formatted reports to the terminal or a .txt file via std::ostream'
		],
		repoUrl: 'https://github.com/Czezma/AuthLogAnalyzer',
		featured: true
	},
	{
		slug: 'pihole-homelab',
		name: 'Pi-hole + Unbound Recursive DNS (Podman + Fedora)',
		tagline: 'Pi-hole v6 in Podman paired with native Unbound (DNSSEC) and automated systemd backups.',
		outcome: 'Blocks ads and resolves DNS recursively with DNSSEC validation on my PC and iPhone without changing household router DNS.',
		description:
			"I wanted ad blocking and local recursive DNS on my own devices without changing the router's DNS for everyone else in the house, so I paired Pi-hole v6 inside Podman with a native Unbound resolver and nightly systemd backups on my Fedora server.",
		category: 'homelab',
		status: 'Deployed',
		stack: ['Fedora Linux', 'Podman', 'Pi-hole v6', 'Unbound', 'DNSSEC', 'SELinux', 'firewalld', 'systemd'],
		highlights: [
			'Runs Pi-hole inside a Podman container with SELinux :Z volume labels, firewalld allowlists, and podman-restart.service for clean boot ordering',
			'Paired Pi-hole with native Unbound on port 5335 (labeled dns_port_t in SELinux) for local recursive lookups and DNSSEC validation, verified with dig',
			'Set up nightly backups with a systemd timer and bash script that archives Pi-hole Teleporter exports, Unbound configs, firewalld zones, and semanage rules (14-day retention)'
		],
		repoUrl: 'https://github.com/Czezma/pihole-homelab',
		featured: true
	},
	{
		slug: 'fedora-homelab-admin',
		name: 'Fedora Home Server & Bots',
		tagline: 'Repurposed gaming PC running Fedora, local LLMs, systemd bots, and Tailscale.',
		outcome: 'Runs my Discord bots and local LLMs in the background, with SSH only reachable over Tailscale.',
		description:
			'An old gaming PC I bought from a friend to use as a home server, upgraded with a better GPU to run larger local LLMs. It runs a few private Discord bots (music and group chat bots) as systemd services, managed over SSH and Tailscale.',
		category: 'homelab',
		status: 'Deployed',
		stack: ['Fedora Linux', 'systemd', 'journalctl', 'SSH', 'Tailscale', 'Local LLMs'],
		highlights: [
			'Upgraded the GPU on an old gaming PC so it could handle bigger local LLMs',
			'Runs private Discord bots as persistent systemd services and checks logs with journalctl',
			'Managed remotely over SSH and Tailscale (including iOS Shortcuts) with firewalld zone rules'
		],
		featured: true
	}
];

export const homelab = {
	summary:
		'I run Fedora on an old gaming PC I bought from a friend and upgraded with a better GPU for larger local LLMs. I picked Fedora for its CLI/GUI balance and faster release cadence compared to Ubuntu, and use it to host Pi-hole, private Discord bots, and networking experiments.',
	hostSpecs: [
		{ label: 'Hardware', value: 'Repurposed Gaming PC (Upgraded GPU): GTX 1070 -> RTX 3070' },
		{ label: 'Host OS', value: 'Fedora Linux' },
		{ label: 'Remote Access', value: 'SSH + Tailscale VPN' },
		{ label: 'Security', value: 'SELinux Enforcing · firewalld Zones' }
	],
	services: [
		{
			name: 'Pi-hole v6 Ad & Tracker Blocking',
			runtime: 'Podman (podman-restart.service)',
			endpoint: 'LAN DNS :53 (TCP/UDP) · Web UI :8080',
			security: 'SELinux :Z mount · firewalld allowlist · hashed password',
			status: 'Running',
			summary:
				'Blocks ad and tracker domains inside a Podman container and forwards allowed DNS queries across the Podman bridge to local Unbound.'
		},
		{
			name: 'Unbound Recursive DNS (DNSSEC)',
			runtime: 'Native systemd service',
			endpoint: '127.0.0.1 & 10.88.0.1 :5335 (host + Podman bridge only)',
			security: 'SELinux dns_port_t · strict access-control · DNSSEC',
			status: 'Running',
			summary:
				'Resolves allowed queries straight from root and authoritative DNS servers, checks DNSSEC signatures (returning SERVFAIL on invalid ones), and caches answers locally.'
		},
		{
			name: 'Automated Homelab Backups',
			runtime: 'systemd timer + bash script (Persistent=true)',
			endpoint: 'Daily 03:00 · 14-day rolling retention',
			security: 'chmod 600 archives · Pi-hole Teleporter export',
			status: 'Running',
			summary:
				'Backs up Pi-hole Teleporter exports, Unbound configs, firewalld zones, custom SELinux rules (semanage export), and Podman metadata into dated .tar.gz archives every night.'
		},
		{
			name: 'Private Discord Bots & Local LLMs',
			runtime: 'Native systemd units + upgraded GPU',
			endpoint: 'Background services on host',
			security: 'CLI-managed · checked via journalctl',
			status: 'Running',
			summary:
				'A few private Discord bots (music and group chat bots backed by local LLMs) kept running in the background with systemd.'
		},
		{
			name: 'Tailscale + SSH Management',
			runtime: 'WireGuard VPN + OpenSSH',
			endpoint: 'Private Tailnet · no public ports',
			security: 'Dedicated tailscale0 firewalld zone',
			status: 'Running',
			summary:
				'Remote SSH access and iOS Shortcut triggers over Tailscale so port 22 never has to be exposed to the internet.'
		}
	] as HomelabService[],
	lessonsLearned: [
		{
			title: 'SELinux port labels vs. firewalld',
			detail:
				'firewalld controls what network traffic can reach a port, while SELinux controls what local services are allowed to bind to. Running Unbound on port 5335 meant labeling 5335 (TCP/UDP) as dns_port_t with semanage before SELinux would let it start.'
		},
		{
			title: 'Why I kept Pi-hole LAN-only on a shared tailnet',
			detail:
				'I originally planned to set Pi-hole as a Tailscale Global Nameserver for my phone, then realized invited friends share the same tailnet. Overriding global DNS would make my home server a single point of failure for their internet, so I kept Pi-hole LAN-only.'
		},
		{
			title: 'Real SSH logs & false positives in Sentinel',
			detail:
				'Running Sentinel on 2,709 real journalctl SSH lines from my Fedora box parsed 1,000 auth events cleanly, and also flagged my own devices for a few spread-out password typos. It was a good hands-on look at why real tools track failures within a time window.'
		},
		{
			title: 'Tailscale SSH blocked by firewalld zone rules',
			detail:
				'An iOS Shortcut running SSH over Tailscale was being silently ignored even though sshd was listening on port 22 and Tailscale was routing packets properly. Fedora had placed the tailscale0 interface into its own tailscale firewalld zone, which did not allow SSH until I explicitly added it (runtime and permanent).'
		},
		{
			title: 'Secondary DNS is not a backup',
			detail:
				'Windows and iOS query primary and secondary DNS servers at the same time, so leaving a public secondary DNS configured lets traffic bypass Pi-hole.'
		},
		{
			title: 'Podman NAT & SELinux volume labels',
			detail:
				'Podman puts containers on a private bridge network and SELinux blocks unlabeled host mounts by default, so Pi-hole needed :Z volume labels, listening mode set to ALL, and podman-restart.service enabled with boot-order dependencies.'
		},
		{
			title: 'Encrypted DNS bypassing Pi-hole',
			detail:
				'Browser DNS-over-HTTPS (DoH) and Apple iCloud Private Relay / Limit IP Address Tracking send DNS over port 443 and have to be turned off on the local network so Pi-hole actually sees the queries.'
		}
	],
	roadmap: [
		'Sync nightly backups off-host to my Windows PC or an external drive so they are not only stored on the server',
		'Add time-windowed failure checks to Sentinel so spread-out password typos stop triggering false positives',
		'Look into an opt-in Tailscale Exit Node or WireGuard split-tunnel for remote phone DNS without affecting friends on the tailnet',
		'Set up basic uptime and disk usage monitoring on the Fedora server'
	],
	screenshots: [
		{
			src: '/images/homelab/podman_dns_verification.png',
			title: 'Podman Container & nslookup Verification',
			caption:
				'Checked that Pi-hole was listening on ports 53 and 8080, resolving google.com normally while blocking doubleclick.net to 0.0.0.0.'
		},
		{
			src: '/images/homelab/pihole_dashboard.png',
			title: 'Pi-hole v6 Dashboard (Active Clients)',
			caption:
				'Confirmed only my Windows PC and iPhone were routing DNS through Pi-hole without touching the rest of the household network.'
		}
	]
};

export const education: EducationEntry[] = [
	{
		school: 'Grayson College',
		location: 'Denison, TX',
		degree: 'Associate of Science in Computer Science',
		period: 'Expected May 2027',
		details:
			'GPA: 4.0/4.0 · 3× President’s List · Phi Theta Kappa Honor Society · Coursework: Programming Fundamentals I–III (C++, incl. Data Structures); Computer Organization (Spring 2027)'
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
			'Resolved customer inquiries and POS checkout issues calmly during peak shifts, keeping wait times low and earning consistent positive feedback.',
			'Processed high-volume POS transactions with consistent register accuracy while keeping inventory restocked to store standards and deadlines.'
		]
	}
];

export const troubleshootingHighlights = [
	'Diagnosed and resolved wired and wireless network issues (Windows DHCP/APIPA, Wi-Fi extenders, and packet loss/jitter) using ipconfig, subnet checks, and bypassing the router to isolate ISP vs. local equipment issues.',
	'Performed desktop hardware upgrades and component replacements (GPUs, RAM, NVMe SSDs, cooling), verifying POST, BIOS recognition, and system stability after installation.'
];
