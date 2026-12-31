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
	writeupSlug?: string;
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
	writeupSlug?: string;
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
	bio: 'CS student in North Texas (4.0 GPA, CompTIA Network+). I like figuring out how systems work under the hood and all the security measures behind them, mostly through my Fedora home server, Cisco 3560-CX switch, Network+/Security+ study, and C++ projects.',
	about: [
		"I'm finishing my Associate of Science in Computer Science at Grayson College (4.0 GPA, May 2027), then transferring to Southeastern Oklahoma State University in Fall 2027 for my B.S.",
		"I got into IT and cybersecurity out of a genuine love for learning how tech works and what it takes to lock it down. While studying for Network+ and Security+, I've especially enjoyed digging into topics like Spanning Tree Protocol (STP), WPA2 vs. WPA3, symmetric and asymmetric encryption, and the math behind RSA.",
		"At home, I run Fedora on an old gaming PC I bought from a friend and upgraded with a better GPU to run larger local LLMs, wired through a retired Cisco Catalyst 3560-CX switch I wiped and locked down over serial console. A friend recommended Fedora as a good middle ground between CLI and GUI with faster updates than Ubuntu, and running both daily got me hands-on with SELinux, firewalld, systemd, Podman, and Cisco IOS. For Summer 2027, I'm looking for an internship where I can put my networking knowledge to work hands-on (or start wherever a team needs me and grow from there)."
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
		items: ['Windows 11', 'Fedora Linux', 'Ubuntu Linux']
	},
	{
		group: 'Networking',
		items: ['TCP/IP', 'Cisco IOS (VLANs, STP)', 'DNS / DNSSEC', 'Pi-hole & Unbound', 'VRRP (Keepalived)', 'DHCP / APIPA', 'Subnetting', 'WPA2 / WPA3', 'Network Troubleshooting']
	},
	{
		group: 'Tools & Security',
		items: ['SSH', 'Tailscale', 'Wireshark', 'Nmap', 'systemd', 'journalctl', 'Podman', 'firewalld', 'SELinux']
	},
	{
		group: 'Programming & Hardware',
		items: ['C++ (C++17, Winsock2)', 'Git / GitHub', 'PC Assembly', 'Component Replacement', 'Hardware Troubleshooting']
	}
];

export const projects: Project[] = [
	{
		slug: 'beacon-tcp-network-monitor',
		name: 'Beacon (TCP Network Latency & Packet Loss Monitor)',
		tagline: 'Windows C++17 CLI that measures latency, jitter, and packet loss using non-blocking Winsock2 TCP probes.',
		outcome: 'Logs multi-target TCP bursts to CSV and generates automated morning vs. evening diagnostic reports to isolate intermittent ISP issues.',
		description:
			'Started after I logged 24 hours of connection data to prove intermittent evening packet loss to my ISP, which helped their NOC track down and fix an overloaded route. After that worked, I built my own C++17 version from scratch using non-blocking Winsock2 TCP probes so it avoids ICMP rate-limiting, logs bursts to CSV, and exports morning vs. evening summary reports.',
		category: 'cyber',
		status: 'Complete',
		stack: ['C++17', 'Winsock2', 'TCP/IP', 'CLI', 'CSV', 'Git'],
		highlights: [
			'Split into separate C++17 modules (prober, stats, logger, report_generator, utilities) using non-blocking Winsock2 sockets, select(), and SO_ERROR checks with a 1000 ms timeout to avoid blocking stalls and ICMP rate-limiting',
			'Sends 20-probe TCP bursts across Cloudflare (1.1.1.1:443), Google (8.8.8.8:443), and the local gateway (192.168.1.1:80) timed with std::chrono::steady_clock, calculating packet loss %, min/avg/max RTT, and mean consecutive ping-to-ping jitter',
			'Appends per-cycle CSV logs during scheduled runs and generates formatted terminal and _report.txt summaries comparing morning (06:00-11:59) vs. evening (18:00-23:59) WAN performance'
		],
		repoUrl: 'https://github.com/Czezma/Beacon',
		writeupSlug: 'beacon-cpp-tcp-network-monitor',
		featured: true
	},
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
			'Validates IPv4 octets and TCP ports (1–65535) and skips malformed lines, tracking per-IP logins with unordered_map and set to catch brute-force and multi-username attempts against configurable thresholds',
			'Tested against real Fedora journalctl SSH logs (parsed 1,000 auth events out of 2,709 lines) and exports structured .txt triage reports via std::ostream'
		],
		repoUrl: 'https://github.com/Czezma/AuthLogAnalyzer',
		writeupSlug: 'sentinel-cpp-auth-log-analyzer',
		featured: true
	},
	{
		slug: 'pihole-homelab',
		name: 'High-Availability DNS & Network Filtering (Pi-hole v6 + Unbound + Keepalived)',
		tagline: 'Containerized Pi-hole v6 + Unbound (DNSSEC) with Keepalived VRRP failover and automated systemd backups.',
		outcome: 'Filters ~45,500 daily DNS queries against 1,570,000+ blocklisted domains (24.4% blocked) with active/passive VRRP Virtual IP failover across two nodes.',
		description:
			"I wanted ad blocking and local recursive DNS on my own devices without changing the router's DNS for everyone else in the house, so I paired Pi-hole v6 inside Podman with a native Unbound resolver, Keepalived VRRP failover across two nodes, and nightly systemd backups on my Fedora server.",
		category: 'homelab',
		status: 'Deployed',
		stack: ['Fedora Linux', 'Podman', 'Pi-hole v6', 'Unbound', 'Keepalived (VRRP)', 'DNSSEC', 'SELinux', 'firewalld', 'systemd'],
		highlights: [
			'Deployed containerized Pi-hole v6 paired with an Unbound recursive resolver on Fedora Linux behind firewalld and SELinux rules, filtering ~45,500 daily DNS queries against 1,570,000+ blocklisted domains (24.4% blocked) with automatic reboot recovery',
			'Engineered active/passive DNS failover using Keepalived (VRRP Virtual IP) with automated health-check scripts across two nodes, keeping DNS available to LAN endpoints through server reboots or maintenance',
			'Set up nightly backups with a systemd timer and bash script that archives Pi-hole Teleporter exports, Unbound configs, firewalld zones, and semanage rules (14-day retention)'
		],
		repoUrl: 'https://github.com/Czezma/pihole-homelab',
		writeupSlug: 'pihole-podman-fedora-selinux',
		featured: true
	},
	{
		slug: 'cisco-catalyst-3560cx-switch',
		name: 'Cisco Catalyst 3560-CX Switch Setup & Hardening',
		tagline: 'Wiped and locked down a used 12-port Cisco Catalyst switch (HERMES-SW01) over serial console and SSHv2.',
		outcome: 'Turned a retired corporate 3560-CX into an SSHv2-only switch with Rapid PVST+, BPDU Guard on workstation ports, and unused jacks shut down in VLAN 999.',
		description:
			'Picked up a used fanless, fully managed Cisco Catalyst 3560-CX so I could practice Network+ and Security+ switching on real IOS hardware instead of only reading about it. Wiped the old corporate config over serial console, locked logins to SSHv2, and set up port controls across my desk.',
		category: 'homelab',
		status: 'Deployed',
		stack: ['Cisco IOS', 'SSHv2', 'Rapid PVST+', 'BPDU Guard', 'VLANs', 'Serial Console'],
		highlights: [
			'Wiped a used Catalyst 3560-CX over serial console, assigned a static management IP after checking for conflicts via ARP, and restricted remote access to SSHv2 (2048-bit RSA), disabling Telnet and HTTP/HTTPS',
			'Configured Rapid PVST+, PortFast and BPDU Guard on workstation ports, and a separate router uplink, shutting down unused ports and isolating them in VLAN 999'
		],
		writeupSlug: 'cisco-catalyst-3560cx-switch-hardening',
		featured: true
	},
	{
		slug: 'fedora-homelab-admin',
		name: 'Linux Homelab & Server Administration',
		tagline: 'Repurposed gaming PC running Fedora Linux, containerized/systemd services, local LLMs, and Tailscale.',
		outcome: 'Operates containerized and background Linux services via Podman and systemd with automatic restart on failure, managed over key-authenticated SSH and Tailscale.',
		description:
			'An old gaming PC I bought from a friend to use as a home server, upgraded with a better GPU to run larger local LLMs. It runs containerized and background Linux services via Podman and systemd with automatic restart on failure, managed over SSH and Tailscale.',
		category: 'homelab',
		status: 'Deployed',
		stack: ['Fedora Linux', 'Podman', 'systemd', 'journalctl', 'SSH', 'Tailscale', 'Local LLMs'],
		highlights: [
			'Operate a self-hosted Fedora Linux server managing containerized and background services via Podman and systemd units with automatic restart on failure, diagnosing service and SELinux faults through journalctl',
			'Secured remote administration over key-authenticated SSH and Tailscale VPN (including iOS Shortcuts) with firewalld zone rules so no public ports are exposed',
			'Upgraded the GPU on an old gaming PC so it could handle bigger local LLMs alongside homelab services'
		],
		featured: true
	}
];

export const homelab = {
	summary:
		'I run Fedora on an old gaming PC I bought from a friend (upgraded with a better GPU for larger local LLMs) alongside a hardened Cisco Catalyst 3560-CX switch (HERMES-SW01). I picked Fedora for its CLI/GUI balance and faster release cadence compared to Ubuntu, and use the lab for Pi-hole, private Discord bots, and hands-on networking and security projects.',
	hostSpecs: [
		{ label: 'Hardware', value: 'Repurposed Gaming PC + Cisco 3560-CX' },
		{ label: 'Host OS', value: 'Fedora Linux · Cisco IOS 15.2' },
		{ label: 'Remote Access', value: 'SSHv2 + Tailscale VPN' },
		{ label: 'Security', value: 'SELinux Enforcing · firewalld · BPDU Guard' }
	],
	services: [
		{
			name: 'Cisco Catalyst 3560-CX Switch (HERMES-SW01)',
			runtime: 'Cisco IOS 15.2(4)E2 · Fanless 12-Port GbE',
			endpoint: '192.168.1.2 (Vlan1 SVI) · SSHv2 only',
			security: '2048-bit RSA & DH · PortFast + BPDU Guard · VLAN 999 blackhole',
			status: 'Running',
			writeupSlug: 'cisco-catalyst-3560cx-switch-hardening',
			summary:
				'Fanless 12-port Gigabit switch connecting Fedora (Gi0/1), Chimera (Gi0/2), Aegis (Gi0/3), and my TV (Gi0/4) to the router uplink on Gi0/9. Wiped from an old corporate config over serial console, locked to SSHv2 only with Telnet and HTTP/HTTPS off, and hardened with Rapid PVST+, BPDU Guard, and unused ports shut down in VLAN 999.'
		},
		{
			name: 'Pi-hole v6 Ad & Tracker Blocking',
			runtime: 'Podman (podman-restart.service)',
			endpoint: 'LAN DNS :53 (TCP/UDP) · Web UI :8080',
			security: 'SELinux :Z mount · firewalld allowlist · hashed password',
			status: 'Running',
			writeupSlug: 'pihole-podman-fedora-selinux',
			summary:
				'Filters ~45,500 daily DNS queries across 6 Windows and iOS endpoints against 1,570,000+ blocklisted domains (24.4% blocked) inside Podman, forwarding allowed queries across the bridge to local Unbound.'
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
				'4 Python Discord bots (music and group chat bots backed by local LLMs) running as persistent systemd services with automatic restart on failure.'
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
			title: 'Old Cisco IOS SSH algorithms vs. modern OpenSSH',
			detail:
				'Even with a 2048-bit RSA key, SSHv2 forced, and Diffie-Hellman bumped to 2048 bits on IOS 15.2, modern OpenSSH rejected ssh-rsa, diffie-hellman-group14-sha1, and hmac-sha1 by default. Putting those flags under a single Host hermes block in ~/.ssh/config kept strong defaults everywhere else and let me ditch serial screen sessions.'
		},
		{
			title: 'Access ports vs. uplinks in the live MAC table',
			detail:
				'Checking show mac address-table dynamic after wiring my desk showed 1 MAC on each access port (Gi0/1-4) and 20 MACs behind the router uplink on Gi0/9. It made it pretty clear why PortFast, BPDU Guard, and 1-MAC limits belong on edge ports, never on uplinks.'
		},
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
		'Set up SPAN port mirroring on HERMES-SW01 (Gi0/8) to a zero-IP USB 3.0 GbE dongle on Fedora for Wireshark and Suricata/Zeek',
		'Enable Switch Port Security (sticky MACs) on access ports Gi0/1-4 and move Fedora off Wi-Fi onto its Gi0/1 Gigabit link',
		'Sync nightly backups off-host to my Windows PC or an external drive so they are not only stored on the server',
		'Add time-windowed failure checks to Sentinel so spread-out password typos stop triggering false positives',
		'Look into an opt-in Tailscale Exit Node or WireGuard split-tunnel for remote phone DNS without affecting friends on the tailnet',
		'Set up basic uptime and disk usage monitoring on the Fedora server'
	],
	screenshots: [
		{
			src: '/images/homelab/cisco_3560cx_hermes.jpg',
			title: 'Cisco Catalyst 3560-CX (HERMES-SW01) Deployed & Wired',
			caption:
				'Staged over RJ-45 serial console and wired with labeled Cat6 cables for Fedora (Gi0/1), Chimera (Gi0/2), Aegis (Gi0/3), my TV (Gi0/4), and the router uplink (Gi0/9).'
		},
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
