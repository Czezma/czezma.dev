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
		slug: 'fedora-tailscale-firewalld-ssh',
		title: 'Fixing Dropped SSH Over Tailscale on Fedora (firewalld Zones)',
		date: '2026',
		readTime: '3 min read',
		category: 'networking',
		summary:
			'How I tracked down why SSH from an iOS Shortcut over Tailscale was being silently ignored on my Fedora server even though sshd was listening on port 22 and Tailscale was routing fine.',
		tags: ['Fedora Linux', 'firewalld', 'Tailscale', 'SSH', 'Troubleshooting'],
		sections: [
			{
				heading: 'The Problem',
				paragraphs: [
					'I set up an iOS Shortcut to run quick SSH commands against my Fedora home server over Tailscale. Instead of connecting or returning an auth error, every SSH attempt was silently ignored and timed out.',
					'First I verified the obvious pieces: sshd was active and listening on port 22, and Tailscale itself was up and routing traffic between my phone and the server.'
				]
			},
			{
				heading: 'Finding the Root Cause in firewalld',
				paragraphs: [
					'Because the connection was dropping cleanly with no response from sshd, I checked how firewalld was handling the Tailscale network interface.',
					"Fedora had put the tailscale0 interface into its own tailscale firewall zone instead of the default one, and SSH wasn't allowed in that zone."
				],
				code: {
					label: 'Inspecting active firewalld zones',
					content: `sudo firewall-cmd --get-active-zones
sudo firewall-cmd --zone=tailscale --list-all`
				}
			},
			{
				heading: 'The Fix',
				paragraphs: [
					'I added the SSH service to the tailscale zone for both the live runtime config and the permanent config so it survives reboots. As soon as the rule was applied, SSH from my iOS Shortcut connected right away.'
				],
				code: {
					label: 'Allow SSH in the tailscale firewalld zone',
					content: `sudo firewall-cmd --zone=tailscale --add-service=ssh
sudo firewall-cmd --zone=tailscale --add-service=ssh --permanent`
				},
				callout: {
					title: 'Takeaway',
					body: 'When a daemon is listening and packets are routing, check which firewalld zone owns the specific interface (like tailscale0). Allowing a service in the default zone does not open it on interfaces assigned to a separate zone.'
				}
			}
		]
	},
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
					'Running Pi-hole inside Podman on my Fedora server kept it isolated from the rest of the host while forcing me to configure SELinux and firewalld properly.'
				]
			},
			{
				heading: 'Network Setup & Firewalling',
				paragraphs: [
					'First, I set a static LAN IP for the Fedora server using a DHCP reservation on my router so my devices always know where to send DNS queries.',
					'On Fedora, I kept firewalld locked down and only opened DNS (53/tcp and 53/udp) plus port 8080 for the Pi-hole web UI.'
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
					"Podman places containers on an internal virtual bridge subnet behind NAT, and Fedora's SELinux blocks unlabeled bind mounts by default. Without relabeling the mount, Pi-hole cannot write its config or gravity database.",
					'Adding :Z to the volume mount scopes the SELinux label to that container, and setting FTLCONF_dns_listeningMode="ALL" lets Pi-hole answer LAN queries routed across Podman\'s virtual bridge.'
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
					'Testing on my actual Windows PC and iPhone turned up three gotchas that rarely come up in textbook DNS diagrams:'
				],
				bullets: [
					'Alternate DNS is not a passive backup: Windows and iOS query primary and secondary servers at the same time, so leaving a public secondary DNS lets queries slip past Pi-hole.',
					'Browser DNS-over-HTTPS (DoH) and Apple iCloud Private Relay / Limit IP Address Tracking tunnel DNS over HTTPS (port 443), bypassing local port 53 filtering unless disabled on the local network.',
					"Running behind Podman's NAT bridge with SELinux enforcing means you have to set up firewall rules, listening mode, and :Z volume labels explicitly."
				],
				callout: {
					title: 'Update: Unbound + Automated Backups',
					body: 'Pi-hole now forwards allowed queries over the Podman bridge (10.88.0.1:5335) to a native Unbound resolver with DNSSEC validation (port 5335 labeled dns_port_t in SELinux). A nightly systemd timer also backs up the config with Pi-hole Teleporter and semanage export.'
				}
			}
		]
	},
	{
		slug: 'sentinel-cpp-auth-log-analyzer',
		title: 'Building Sentinel: A C++ Linux Authentication Log Analyzer',
		date: '2026',
		readTime: '4 min read',
		category: 'cybersecurity',
		summary:
			'Notes on building Sentinel, a C++17 CLI program combining my college coursework with cybersecurity concepts to parse SSH auth logs, catch suspicious IP activity, and export summary reports.',
		tags: ['C++17', 'Linux', 'Log Analysis', 'SSH', 'Networking'],
		repoUrl: 'https://github.com/Czezma/AuthLogAnalyzer',
		sections: [
			{
				heading: 'Why Build a Log Analyzer in C++?',
				paragraphs: [
					'I wanted a project that connected the C++ I was learning in college with the cybersecurity concepts I was studying outside of class.',
					'Authentication logs are one of the first places you look for suspicious login attempts or brute-force scans on Linux, so writing a parser from scratch felt like a practical way to learn both.'
				]
			},
			{
				heading: 'How It Works',
				paragraphs: [
					'Sentinel includes a fake sample log (auth_sample.log) based on Linux sshd logs so I can test parsing and detection without using real server logs.',
					"Instead of cramming everything into main.cpp, I split the program into separate C++17 modules so each part has one job:"
				],
				bullets: [
					'Interactive CLI menu with input validation so bad input never breaks the loop',
					'log_reader handles opening and reading .log files line by line, returning a ReadResult status instead of crashing on missing or empty files',
					'log_parser pulls out timestamps, usernames (including optional "invalid user" entries), FAILED/ACCEPTED status, IPv4 addresses, and ports into LogEntry structs',
					'isValidIPv4 and isValidPort check the extracted IP octets and port range (1–65535) so malformed or unrelated lines get skipped cleanly',
					'log_analyzer groups attempts per IP using std::unordered_map and std::set to flag brute-force attempts and IPs trying multiple usernames based on custom thresholds',
					'report_generator formats summary counts and flagged-IP alerts to any std::ostream, so one function handles both terminal display and exporting to a .txt file'
				]
			},
			{
				heading: 'Testing on Real Fedora Logs & Next Steps',
				paragraphs: [
					'I exported real SSH auth logs from my Fedora server using journalctl -u sshd (2,709 lines) and ran Sentinel against them. It skipped past the noisy PAM and disconnect lines and parsed all 1,000 login events cleanly.',
					'It also flagged my own LAN and Tailscale devices for a few password typos spread across hundreds of normal logins, which made it pretty clear why tools like fail2ban and real SIEMs look at sliding time windows instead of total counts. Next up:'
				],
				bullets: [
					'Add time-window checks (for example, flagging repeated failures within a 60-second window instead of across the whole file)',
					'Support IPv6 source addresses and public-key SSH login events'
				]
			}
		]
	}
];

export function getWriteupBySlug(slug: string): Writeup | undefined {
	return writeups.find((w) => w.slug === slug);
}
