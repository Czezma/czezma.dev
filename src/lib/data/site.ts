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
			'Uses configurable thresholds and writes formatted reports to any std::ostream (terminal output or exported .txt file)'
		],
		repoUrl: 'https://github.com/Czezma/AuthLogAnalyzer',
		featured: true
	},
	{
		slug: 'pihole-homelab',
		name: 'Pi-hole DNS Blocking (Podman + Fedora)',
		tagline: 'Pi-hole v6 running in Podman on Fedora Linux with SELinux and firewalld.',
		outcome: 'Blocks ads and trackers on my PC and iPhone without changing the household router DNS.',
		description:
			"I wanted ad and tracker blocking on my own devices without changing the router's DNS for everyone else in the house, so I put Pi-hole v6 in a Podman container on my Fedora server.",
		category: 'homelab',
		status: 'Deployed',
		stack: ['Fedora Linux', 'Podman', 'Pi-hole v6', 'SELinux', 'firewalld', 'DNS'],
		highlights: [
			'Set a static LAN IP via DHCP reservation and ran Pi-hole on a Podman bridge network',
			'Kept SELinux enforcing with :Z volume labels and opened only ports 53 (TCP/UDP) and 8080 in firewalld',
			'Pointed my Windows PC and iPhone to the Fedora server for DNS and tested ad blocking with nslookup'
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
		{ label: 'Hardware', value: 'Repurposed Gaming PC (Upgraded GPU)' },
		{ label: 'Host OS', value: 'Fedora Linux' },
		{ label: 'Remote Access', value: 'SSH + Tailscale VPN' },
		{ label: 'Security', value: 'SELinux Enforcing · firewalld Zones' }
	],
	services: [
		{
			name: 'Pi-hole v6 Ad & Tracker Blocking',
			runtime: 'Podman (--restart unless-stopped)',
			endpoint: 'LAN DNS :53 (TCP/UDP) · Web UI :8080',
			security: 'SELinux :Z mount · firewalld allowlist',
			status: 'Running',
			summary:
				'Blocks ad and tracker domains inside a Podman container and forwards normal DNS queries to 1.1.1.1 and 9.9.9.9.'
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
		},
		{
			name: 'Unbound Recursive DNS',
			runtime: 'Podman / Host Service',
			endpoint: 'Local upstream for Pi-hole',
			security: 'DNSSEC · direct root lookups',
			status: 'Planned',
			summary:
				'Pair Pi-hole with Unbound so the server resolves DNS directly instead of forwarding to third-party resolvers.'
		}
	] satisfies HomelabService[],
	lessonsLearned: [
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
				'Podman puts containers on a private bridge network and SELinux blocks unlabeled host mounts by default, so Pi-hole needed :Z volume labels and listening mode set to ALL.'
		},
		{
			title: 'Encrypted DNS bypassing Pi-hole',
			detail:
				'Browser DNS-over-HTTPS (DoH) and Apple iCloud Private Relay / Limit IP Address Tracking send DNS over port 443 and have to be turned off on the local network so Pi-hole actually sees the queries.'
		}
	],
	roadmap: [
		'Pair Pi-hole with Unbound for local recursive DNS with DNSSEC',
		'Route phone DNS through Pi-hole over Tailscale when away from home',
		'Set up automatic backups for Pi-hole configs and server settings',
		'Test Sentinel (AuthLogAnalyzer) against real Linux auth logs from my Fedora server'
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
			'Delivered responsive customer service in a fast-paced retail environment, consistently earning positive customer feedback.',
			'Operated point-of-sale systems, processed transactions accurately, and resolved customer inquiries with professionalism.',
			'Managed inventory restocking to meet store quotas while maintaining organized merchandise and store standards.'
		]
	}
];

export const troubleshootingHighlights = [
	'Troubleshot wired and wireless network issues (Windows DHCP/APIPA, Wi-Fi extenders, and packet loss/jitter) using ipconfig, subnet checks, and bypassing the router to isolate ISP vs. local equipment issues.',
	'Performed desktop hardware upgrades and component replacements (GPUs, RAM, NVMe SSDs, case fans) and assisted with physical Ethernet and PoE network equipment installation.'
];
