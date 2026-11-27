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
	bio: 'Computer Science student (4.0 GPA) and CompTIA Network+ certified technologist with hands-on experience in Fedora Linux server administration, network troubleshooting, and C++ security tooling.',
	about: [
		'I am a Computer Science student in North Texas pursuing an Associate of Science at Grayson College (4.0 GPA, graduating May 2027) before transferring to Southeastern Oklahoma State University in Fall 2027 to complete my B.S. in Computer Science.',
		'Long term, I am working toward a career as a Cybersecurity Analyst focused on blue-team operations, Linux administration, and defensive tooling. Outside of coursework, I study for CompTIA Security+ (SY0-701), write C++ utilities, and run a hardened Fedora Linux homelab to turn networking and security concepts into working systems.'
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
		note: 'Verified networking fundamentals: TCP/IP, routing, DNS/DHCP, subnetting, firewalling, and network troubleshooting.'
	},
	{
		name: 'CompTIA Security+',
		code: 'SY0-701',
		issuer: 'CompTIA',
		date: 'Expected January 2027',
		status: 'In Progress',
		note: 'Preparing for core security operations, threat analysis, system hardening, and incident response.'
	}
];

export const skills = [
	{
		group: 'Operating Systems',
		items: ['Fedora Linux', 'Ubuntu Linux', 'Windows 11']
	},
	{
		group: 'Networking',
		items: ['TCP/IP', 'DNS / Pi-hole', 'DHCP / APIPA', 'Subnetting', 'Network Troubleshooting']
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
		tagline: 'C++ CLI utility for Linux authentication log inspection and threat detection.',
		outcome: 'Ingests and validates Linux auth logs safely via modular C++ CLI; failed-login and brute-force detection next.',
		description:
			'Command-line security utility written in C++ to analyze Linux authentication logs, surface failed login patterns, and flag suspicious brute-force activity.',
		category: 'cyber',
		status: 'In Progress',
		stack: ['C++', 'Linux Auth Logs', 'CLI', 'Git'],
		highlights: [
			'Implemented modular CLI menu interface, strict input validation, and authentication log file handling',
			'Uses fabricated Linux authentication logs (auth_sample.log) for repeatable detection testing',
			'Actively building log entry parsing, failed-login tracking, IP correlation, and brute-force alerts'
		],
		repoUrl: 'https://github.com/Czezma/AuthLogAnalyzer',
		featured: true
	},
	{
		slug: 'pihole-homelab',
		name: 'Containerized DNS Sinkhole (Pi-hole + Podman)',
		tagline: 'Isolated Pi-hole v6 DNS filtering stack running on Fedora Linux with Podman & SELinux.',
		outcome: 'Sinkholes ad and tracker domains across personal Windows and iOS devices without altering household router DNS.',
		description:
			'Self-hosted Pi-hole v6 DNS sinkhole deployed inside Podman on Fedora Linux with a router-reserved static IP, firewalld allowlisting, SELinux confinement, and restart persistence.',
		category: 'homelab',
		status: 'Deployed',
		stack: ['Fedora Linux', 'Podman', 'Pi-hole v6', 'SELinux', 'firewalld', 'DNS'],
		highlights: [
			'Assigned a router-reserved static LAN IP and isolated the container on a dedicated Podman bridge network',
			'Applied SELinux :Z volume labeling and minimal firewalld exposure (53/tcp+udp, 8080/tcp)',
			'Configured Windows and iOS endpoints with single-server DNS and verified sinkholing via nslookup'
		],
		repoUrl: 'https://github.com/Czezma/pihole-homelab',
		featured: true
	},
	{
		slug: 'fedora-homelab-admin',
		name: 'Linux Homelab & Server Administration',
		tagline: 'Self-hosted Fedora Linux server managed over SSH & Tailscale VPN.',
		outcome: 'Runs persistent systemd services and Python bots with zero public SSH ports exposed.',
		description:
			'Dedicated Fedora Linux home server hosting persistent systemd services, Python Discord bots, and containerized network utilities managed exclusively via Linux CLI.',
		category: 'homelab',
		status: 'Deployed',
		stack: ['Fedora Linux', 'systemd', 'journalctl', 'SSH', 'Tailscale', 'Python'],
		highlights: [
			'Administer persistent systemd services and Python Discord bots with live log monitoring via journalctl',
			'Manage remote server operations and system configuration securely over SSH and Tailscale VPN',
			'Maintain host hardening with SELinux enforcing and restrictive firewalld zone rules'
		],
		featured: true
	},
	{
		slug: 'czezma-dev',
		name: 'czezma.dev',
		tagline: 'Personal portfolio, resume, and homelab showcase deployed on Cloudflare Workers.',
		outcome: 'Edge-deployed static and SSR site showcasing resume, homelab architecture, and security writeups.',
		description:
			'Fast, lightweight personal website built with SvelteKit 3, Svelte 5, and TypeScript, pairing personal style with a clean, recruiter-friendly layout.',
		category: 'software',
		status: 'Live',
		stack: ['SvelteKit', 'Svelte 5', 'TypeScript', 'Cloudflare Workers', 'Vite'],
		highlights: [
			'Single-file data config (src/lib/data/site.ts) for clean project, homelab, and resume updates',
			'Print-optimized /resume view alongside filterable projects and interactive homelab breakdown',
			'Edge-deployed via Wrangler with custom Tails gradient-outline visual aesthetic'
		],
		repoUrl: 'https://github.com/Czezma/czezma.dev',
		liveUrl: 'https://czezma.dev',
		featured: false,
		showOnResume: false
	}
];

export const homelab = {
	summary:
		'My Fedora Linux homelab is where I practice real-world Linux server administration, container isolation, remote VPN operations, and network security.',
	hostSpecs: [
		{ label: 'Host OS', value: 'Fedora Linux' },
		{ label: 'Containers', value: 'Podman (Isolated Bridge)' },
		{ label: 'Remote Access', value: 'SSH + Tailscale VPN' },
		{ label: 'Host Security', value: 'SELinux Enforcing · firewalld' }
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
			name: 'Python Discord Bots & systemd Services',
			runtime: 'Native systemd units',
			endpoint: 'Host background daemons',
			security: 'CLI-managed · monitored via journalctl',
			status: 'Running',
			summary:
				'Persistent self-hosted Python bots and Linux automation services managed with systemd unit files and inspected via journalctl.'
		},
		{
			name: 'Tailscale + SSH Management Plane',
			runtime: 'WireGuard Mesh VPN + OpenSSH',
			endpoint: 'Private Tailnet · zero public ports',
			security: 'Encrypted mesh tunnel · remote CLI admin',
			status: 'Running',
			summary:
				'Secure remote administration of the Fedora host and services from anywhere without exposing SSH to the public internet.'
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
