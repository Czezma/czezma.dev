export type WriteupCategory = 'homelab' | 'cybersecurity' | 'networking';

export interface WriteupSection {
	heading: string;
	paragraphs: string[];
	code?: {
		label?: string;
		content: string;
	};
	bullets?: string[];
	callout?: {
		title: string;
		body: string;
	};
}

export interface Writeup {
	slug: string;
	title: string;
	date: string;
	readTime: string;
	category: WriteupCategory;
	summary: string;
	tags: string[];
	repoUrl?: string;
	sections: WriteupSection[];
}

export const writeups: Writeup[] = [
	{
		slug: 'pihole-podman-fedora-selinux',
		title: 'Deploying Pi-hole v6 in Podman on Fedora Linux with SELinux & firewalld',
		date: '2026',
		readTime: '5 min read',
		category: 'homelab',
		summary:
			'How I isolated Pi-hole v6 inside a Podman container on a Fedora Linux server, handling SELinux volume labeling, firewalld rules, Podman bridge networking, and client-side DoH bypasses without changing the shared household router DNS.',
		tags: ['Fedora Linux', 'Podman', 'SELinux', 'firewalld', 'Pi-hole v6', 'DNS'],
		repoUrl: 'https://github.com/Czezma/pihole-homelab',
		sections: [
			{
				heading: 'The Goal & Constraint',
				paragraphs: [
					"I wanted network-level ad and tracker filtering for my own PC and iPhone without changing the router's global DNS settings for everyone else on the home network.",
					'Running Pi-hole inside Podman on my dedicated Fedora Linux server gave me clean container isolation while letting me practice real Linux security controls, including SELinux in enforcing mode and restrictive firewalld rules.'
				]
			},
			{
				heading: 'Network Setup & Firewalling',
				paragraphs: [
					'First, I reserved a static LAN IP for the Fedora host via DHCP reservation on my router so endpoints never lose track of the DNS server across reboots.',
					'On the Fedora host, I kept a default-deny posture in firewalld and explicitly exposed only DNS (53/tcp and 53/udp) plus port 8080 for the Pi-hole web UI.'
				],
				code: {
					label: 'firewalld allowlist',
					content: `sudo firewall-cmd --permanent --add-service=dns
sudo firewall-cmd --permanent --add-port=8080/tcp
sudo firewall-cmd --reload`
				}
			},
			{
				heading: 'Podman Isolation & SELinux (:Z)',
				paragraphs: [
					"Podman places containers on an internal virtual bridge subnet (10.88.0.0/16) behind NAT, and Fedora's SELinux enforces strict filesystem confinement by default. Without relabeling the bind mount, Pi-hole cannot write its config or gravity database.",
					'Adding :Z to the volume mount scopes the SELinux label strictly to that container, and setting FTLCONF_dns_listeningMode="ALL" allows Pi-hole to answer LAN queries crossing Podman\'s virtual bridge.'
				],
				code: {
					label: 'Podman launch flags (key options)',
					content: `podman run -d --name pihole \\
  --restart unless-stopped \\
  -p 53:53/tcp -p 53:53/udp -p 8080:80/tcp \\
  -e FTLCONF_dns_listeningMode="ALL" \\
  -v ./etc-pihole:/etc/pihole:Z \\
  docker.io/pihole/pihole:latest`
				}
			},
			{
				heading: 'Verification & Real-World Gotchas',
				paragraphs: [
					'I verified resolution directly with nslookup against the Fedora host, confirming normal domains like google.com resolved cleanly while ad and tracker domains like doubleclick.net returned 0.0.0.0.',
					'Testing on real Windows and iOS clients surfaced three practical lessons that rarely show up in textbook DNS diagrams:'
				],
				bullets: [
					'Alternate DNS is NOT a passive backup: OS resolvers query primary and secondary servers concurrently, so leaving a public secondary DNS leaks queries around Pi-hole.',
					'Browser DNS-over-HTTPS (DoH) and Apple iCloud Private Relay / Limit IP Address Tracking tunnel DNS over HTTPS (port 443), bypassing local port 53 filtering unless disabled on the local network.',
					"Podman's NAT bridge plus SELinux enforcing require intentional firewall, listening-mode, and :Z volume configuration, which makes for solid real-world Linux security practice."
				],
				callout: {
					title: 'Next Up',
					body: 'Pairing Pi-hole with Unbound for local recursive DNS with DNSSEC, plus routing mobile DNS over Tailscale when off the home LAN.'
				}
			}
		]
	},
	{
		slug: 'sentinel-cpp-auth-log-analyzer',
		title: 'Building Sentinel: Designing a C++ Linux Authentication Log Analyzer',
		date: '2026',
		readTime: '4 min read',
		category: 'cybersecurity',
		summary:
			'Notes on building Sentinel, a modular C++ command-line utility for reading Linux authentication logs, validating inputs safely, and laying the groundwork for brute-force and IP anomaly detection.',
		tags: ['C++', 'Linux', 'Log Analysis', 'Blue Team', 'Threat Detection'],
		repoUrl: 'https://github.com/Czezma/AuthLogAnalyzer',
		sections: [
			{
				heading: 'Why Build a Log Analyzer From Scratch?',
				paragraphs: [
					'Reading authentication logs is one of the fastest ways to spot unauthorized access attempts, credential stuffing, and SSH brute-force scans on Linux systems.',
					'Instead of only running pre-built SIEM tools, I started building Sentinel in C++ to strengthen my systems programming fundamentals while learning how detection pipelines actually ingest, validate, and correlate raw log entries.'
				]
			},
			{
				heading: 'Safe Test Data & Modular Design',
				paragraphs: [
					'Sentinel ships with a fabricated sample log (auth_sample.log) modeled on real Linux authentication events so every parser and detection check can be tested reproducibly without exposing real server records.',
					"So far, I've focused on building a clean foundation before layering detection heuristics on top:"
				],
				bullets: [
					'Interactive command-line menu with strict input validation so malformed user input never puts the CLI into an undefined state',
					'Modular function structure separating menu control, file I/O, and future parsing/detection passes',
					'Reliable line-by-line authentication log ingestion ready for structured token extraction'
				]
			},
			{
				heading: 'Detection Roadmap',
				paragraphs: [
					'Next milestones focus on turning raw log lines into actionable security summaries:'
				],
				bullets: [
					'Structured entry parsing (timestamp, service, username, source IP, accept/fail status)',
					'Per-IP failed login counters and sliding-window brute-force threshold detection',
					'Formatted security report export highlighting top offending IPs and targeted accounts',
					'Testing against real journalctl / auth log exports from my Fedora Linux homelab'
				]
			}
		]
	}
];

export function getWriteupBySlug(slug: string): Writeup | undefined {
	return writeups.find((w) => w.slug === slug);
}
