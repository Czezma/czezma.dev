export type WriteupCategory = 'homelab' | 'cybersecurity' | 'networking';

export interface WriteupSection {
	heading: string;
	paragraphs: string[];
	image?: {
		src: string;
		alt: string;
		caption?: string;
	};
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
		slug: 'cisco-catalyst-3560cx-switch-hardening',
		title: 'Setting Up & Hardening a Cisco Catalyst 3560-CX Switch (HERMES-SW01)',
		date: '2026',
		readTime: '5 min read',
		category: 'homelab',
		summary:
			'Taking a used Cisco Catalyst WS-C3560CX-8TC-S from a leftover corporate config over serial console to a hardened SSHv2-only switch with Rapid PVST+, PortFast, BPDU Guard, and unused ports parked in a VLAN 999 blackhole.',
		tags: ['Cisco IOS', 'Switching', 'SSHv2', 'STP / BPDU Guard', 'VLANs', 'Homelab'],
		sections: [
			{
				heading: 'Why I Grabbed a Real Managed Switch',
				paragraphs: [
					'Studying for Network+ and Security+ gave me the theory behind Spanning Tree, VLANs, SSH hardening, and Layer 2 security, and I wanted actual enterprise CLI hardware at my desk instead of only reading about it.',
					"I picked up a used fanless Cisco Catalyst WS-C3560CX-8TC-S (12 Gigabit ports, IOS 15.2) and named it HERMES-SW01 to match the Greek mythology theme across my machines (Chimera, Aegis, and Talos). Since it's fanless and pulls around 15-20W idle, it sits quietly right on top of my Fedora box."
				],
				image: {
					src: '/images/homelab/cisco_3560cx_hermes.jpg',
					alt: 'Cisco Catalyst 3560-CX switch (HERMES-SW01) sitting on top of the Fedora server with labeled Cat6 cables and active green link LEDs',
					caption:
						'HERMES-SW01 sitting on top of my Fedora server with labeled Cat6 cables for Fedora (Gi0/1), Chimera (Gi0/2), Aegis (Gi0/3), my TV (Gi0/4), and the router uplink (Gi0/9).'
				}
			},
			{
				heading: 'Serial Console Wipe & Baseline Checks',
				paragraphs: [
					'Like most retired corporate gear, it showed up with an old company config still sitting in flash (TACACS+, syslog, leftover VLANs) and unknown passwords. I hooked it up to my Fedora server with an FTDI USB-to-RJ45 console cable (/dev/ttyUSB0 at 9600 baud), wiped the old startup config and vlan.dat, and rebooted it back to factory defaults.',
					'Before touching any settings, I ran show vlan brief and show post to make sure all 12 ports were cleanly back in VLAN 1 and that every hardware self-test (MA BIST, TCAM BIST, and PortASIC loopbacks) passed.'
				]
			},
			{
				heading: 'Staging Management Over Serial (SSHv2 Only)',
				paragraphs: [
					'Instead of plugging an unconfigured switch straight into my home network, I staged the management config over serial first. I set the hostname, killed DNS lookups for mistyped commands (no ip domain-lookup), turned on service password-encryption, set a hashed enable secret and local privilege-15 admin account, added an Authorized Access Only banner, and turned on logging synchronous with a 15-minute exec-timeout so idle sessions drop automatically.',
					"For remote access, I generated a 2048-bit RSA keypair under home.arpa (RFC 8375), bumped the minimum Diffie-Hellman key size from 1024 to 2048 bits, locked line vty 0 15 down to SSHv2 only (no Telnet), and turned off the built-in HTTP/HTTPS web servers so there aren't old 2016 web interfaces sitting open."
				],
				code: {
					label: 'Core management & SSHv2 hardening (HERMES-SW01)',
					content: `hostname HERMES-SW01
no ip domain-lookup
service password-encryption
no ip http server
no ip http secure-server

ip domain-name home.arpa
username <admin> privilege 15 secret <hashed-secret>
crypto key generate rsa modulus 2048
ip ssh version 2
ip ssh dh min size 2048
ip ssh time-out 60
ip ssh authentication-retries 3
banner motd #Authorized Access Only#

line vty 0 15
 transport input ssh
 login local
 logging synchronous
 exec-timeout 15 0`
				},
				callout: {
					title: 'Gotcha: IOS 15.2 vs. Modern OpenSSH',
					body: "Before assigning 192.168.1.2 to interface vlan 1, I checked that it was free on my LAN with ping and ip neigh (since devices can firewall ICMP but still have to answer ARP), then reserved it on my router. When I went to test SSH, modern OpenSSH rejected IOS 15.2's older ssh-rsa, diffie-hellman-group14-sha1, and hmac-sha1 algorithms by default. Dropping those options into a single Host hermes block in ~/.ssh/config kept modern defaults everywhere else and let me ditch serial screen sessions for normal ssh hermes."
				}
			},
			{
				heading: 'Layer 2 Hardening & Wiring Everything Up',
				paragraphs: [
					'Once the router uplink on Gi0/9 went green and SSH worked, I wired up Fedora (Gi0/1), Chimera (Gi0/2), Aegis (Gi0/3), and my Hisense TV (Gi0/4), then checked show interfaces status and show mac address-table dynamic before shutting anything down. Seeing the live CAM table made access ports vs. uplinks click immediately: Gi0/1-4 each learned 1 MAC address (with the TV capping at 100 Mbps while everything else came up at Gigabit), while Gi0/9 learned 20 MACs sitting behind my home router.',
					"After confirming which ports were live, I switched Spanning Tree to Rapid PVST+ (802.1w), created VLAN 999 (BLACKHOLE), and locked each port down based on what's plugged into it:"
				],
				bullets: [
					'Access ports (Gi0/1-4): Set switchport mode access (turns off DTP so nothing can negotiate a trunk for VLAN hopping), plus spanning-tree portfast so PCs get online immediately and spanning-tree bpduguard enable to err-disable the port if a rogue switch or loop shows up',
					'Router uplink (Gi0/9): Labeled UPLINK-ROUTER in VLAN 1 with no PortFast and no BPDU Guard since it connects upstream to the router and the rest of the house',
					'SPAN port (Gi0/8): Labeled FEDORA-SPAN-RESERVED and left shutdown until I wire up the dedicated USB 3.0 GbE dongle for packet capture',
					'Unused ports (Gi0/5-7, Gi0/10-12): Moved into VLAN 999 (BLACKHOLE) and shut down electrically so empty jacks are dead at both Layer 1 and Layer 2, then saved RAM to flash with copy running-config startup-config'
				],
				code: {
					label: 'Verified port table (HERMES-SW01# show interfaces status)',
					content: `Port      Name               Status       Vlan       Duplex  Speed Type
Gi0/1     FEDORA-LAN         connected    1          a-full a-1000 10/100/1000BaseTX
Gi0/2     CHIMERA            connected    1          a-full a-1000 10/100/1000BaseTX
Gi0/3     AEGIS              connected    1          a-full a-1000 10/100/1000BaseTX
Gi0/4     HISENSE-TV         connected    1          a-full  a-100 10/100/1000BaseTX
Gi0/5     UNUSED-BLACKHOLE   disabled     999          auto   auto 10/100/1000BaseTX
Gi0/6     UNUSED-BLACKHOLE   disabled     999          auto   auto 10/100/1000BaseTX
Gi0/7     UNUSED-BLACKHOLE   disabled     999          auto   auto 10/100/1000BaseTX
Gi0/8     FEDORA-SPAN-RESERV disabled     1            auto   auto 10/100/1000BaseTX
Gi0/9     UPLINK-ROUTER      connected    1          a-full a-1000 10/100/1000BaseTX
Gi0/10    UNUSED-BLACKHOLE   disabled     999          auto   auto 10/100/1000BaseTX
Gi0/11    UNUSED-BLACKHOLE   disabled     999          auto   auto Not Present
Gi0/12    UNUSED-BLACKHOLE   disabled     999          auto   auto Not Present`
				}
			},
			{
				heading: 'Next Up',
				paragraphs: [
					"With the switch hardened, labeled, and saved to flash, here's what I'm building on top of it next:"
				],
				bullets: [
					'Set up a SPAN monitor session mirroring room traffic to Gi0/8 into a zero-IP USB 3.0 GbE adapter on Fedora for Wireshark, Suricata, and Zeek',
					'Add Switch Port Security (sticky MAC limits and violation testing) on access ports Gi0/1-4',
					"Move Fedora off its old USB Wi-Fi dongle and onto a clean static reservation over its Gi0/1 Gigabit link"
				]
			}
		]
	},
	{
		slug: 'beacon-cpp-tcp-network-monitor',
		title: 'Building Beacon: A C++17 TCP Latency & Packet Loss Monitor with Winsock2',
		date: '2026',
		readTime: '5 min read',
		category: 'networking',
		summary:
			'How tracking down intermittent evening packet loss with my ISP led me to build Beacon, a Windows C++17 CLI that uses non-blocking Winsock2 sockets, select(), and CSV reporting to measure TCP latency, jitter, and packet loss.',
		tags: ['C++17', 'Winsock2', 'TCP/IP', 'Networking', 'Diagnostics'],
		repoUrl: 'https://github.com/Czezma/Beacon',
		sections: [
			{
				heading: 'Why I Built Beacon',
				paragraphs: [
					'Beacon grew out of troubleshooting intermittent evening packet loss and jitter on my home internet connection that daytime technician speed tests kept missing.',
					'I logged 24 hours of diagnostic data and sent it over to my ISP\'s NOC, and they tracked it down to an overloaded route and switched us over, which fixed the issue. After that worked, I wanted to build my own version from scratch in C++17 to learn Windows socket programming and precision timing while making a tool I could actually use.'
				]
			},
			{
				heading: 'Why TCP Instead of ICMP?',
				paragraphs: [
					'The main design choice clicked from Network+ while I was gathering that 24-hour data for my ISP. Routers and ISPs often deprioritize or rate-limit ICMP ping, so relying only on ICMP can give misleading latency and packet loss results. Timing a TCP connect() handshake (SYN to SYN-ACK) sends traffic over the same data path as normal connections.',
					'Every cycle, Beacon probes Cloudflare (1.1.1.1:443) and Google (8.8.8.8:443) alongside my local gateway (192.168.1.1:80). I used HTTP port 80 for the local gateway instead of 443 because consumer routers rarely bind HTTPS on private LAN IPs to avoid self-signed cert issues. Logging the gateway right next to the WAN targets makes it easy to tell if packet loss is happening on my home network or out on the ISP side.'
				],
				callout: {
					title: 'Tradeoff',
					body: 'TCP probing works well for public endpoints and the local gateway, but it cannot probe intermediate ISP router hops since HTTP (80) and HTTPS (443) are closed to customers on those hops.'
				}
			},
			{
				heading: 'Learning Non-Blocking Winsock2 & select()',
				paragraphs: [
					'Building this meant spending a lot of time in Microsoft Learn figuring out Winsock2 and its older C-style socket syntax (WSAStartup, sockaddr_in, htons, inet_pton, and fd_set). A normal blocking connect() stalls for roughly 21 seconds on Windows when a packet drops, which would throw off a monitoring loop.',
					'To avoid that stall, prober.cpp puts each socket into non-blocking mode with ioctlsocket(sock, FIONBIO, &nonBlocking), expects WSAEWOULDBLOCK while the handshake is running, and waits on it with select() using a 1000 ms timeout. Setting the cutoff at 1000 ms avoids the 21-second hang and cuts off right before Windows\' ~1-second TCP SYN retry can mask single-packet loss. If select() marks the socket writable, getsockopt() with SO_ERROR checks that the handshake actually succeeded (soError == 0), and std::chrono::steady_clock calculates the RTT.'
				],
				code: {
					label: 'Non-blocking TCP handshake timing (prober.cpp)',
					content: `u_long nonBlocking = 1;
ioctlsocket(sock, FIONBIO, &nonBlocking);

auto start = std::chrono::steady_clock::now();
int result = connect(sock, reinterpret_cast<sockaddr*>(&addr), sizeof(addr));

if (result != 0 && WSAGetLastError() == WSAEWOULDBLOCK) {
    fd_set writeSet, exceptSet;
    TIMEVAL timeVal{ timeoutMs / 1000, (timeoutMs % 1000) * 1000 };
    FD_ZERO(&writeSet); FD_ZERO(&exceptSet);
    FD_SET(sock, &writeSet); FD_SET(sock, &exceptSet);

    if (select(0, nullptr, &writeSet, &exceptSet, &timeVal) > 0 && FD_ISSET(sock, &writeSet)) {
        int soError = 0, optLen = sizeof(soError);
        if (getsockopt(sock, SOL_SOCKET, SO_ERROR, reinterpret_cast<char*>(&soError), &optLen) == 0 && soError == 0) {
            auto end = std::chrono::steady_clock::now();
            return std::chrono::duration<double, std::milli>(end - start).count();
        }
    }
}`
				}
			},
			{
				heading: 'How It\'s Structured & Design Choices',
				paragraphs: [
					'Just like Sentinel, I split Beacon into separate C++17 modules instead of cramming everything into main.cpp: prober -> stats -> logger -> report_generator -> main, plus a utilities module for input validation and std::ostream formatting.',
					'Each target gets a burst of 20 TCP probes spaced 250 ms apart to avoid SYN rate-limits, and each cycle appends straight to CSV so data survives if a long run gets interrupted:'
				],
				bullets: [
					'stats.cpp filters valid RTT samples (using -1.0 as a sentinel value when a target is unreachable) and calculates packet loss %, min/avg/max RTT, and jitter using mean consecutive ping-to-ping difference. I picked that over RFC 3550 because RFC 3550\'s 1/16 smoothing factor under-reports jitter on short 20-probe bursts',
					'logger.cpp writes one row per target per burst (timestamp, hour, target, ip, port, loss_pct, min_ms, avg_ms, max_ms, jitter_ms) with a shared cycle timestamp and a separate hour column so reports can separate morning and evening traffic without reparsing date strings',
					'report_generator.cpp parses Beacon CSV logs (skipping corrupted rows with try/catch), groups per-target stats with std::unordered_map, compares Morning WAN (06:00-11:59) vs. Evening WAN (18:00-23:59) while excluding LocalGateway, and writes the report to both the terminal and a _report.txt file',
					'main.cpp gives an interactive CLI menu to run scheduled live monitoring (custom duration in minutes and interval in seconds) or generate a summary report from any existing CSV log'
				],
				code: {
					label: 'Standalone build & sample summary report output',
					content: `g++ -std=c++17 -O2 -static *.cpp -lws2_32 -o beacon.exe

===============================================================================================
                              BEACON - DIAGNOSTIC SUMMARY REPORT
===============================================================================================
PER-TARGET SUMMARY
LocalGateway  (192.168.1.1) | Bursts: 12 | Loss Events: 0 | Avg Loss: 0.00% | Peak Loss: 0.00%
                            | Min:  3.63 ms | Avg: 12.45 ms | Peak Max:  31.74 ms | Avg Jit:  8.98 ms
Google        (8.8.8.8)     | Bursts: 12 | Loss Events: 0 | Avg Loss: 0.00% | Peak Loss: 0.00%
                            | Min: 11.45 ms | Avg: 25.91 ms | Peak Max:  92.88 ms | Avg Jit: 15.28 ms
Cloudflare    (1.1.1.1)     | Bursts: 12 | Loss Events: 0 | Avg Loss: 0.00% | Peak Loss: 0.00%
                            | Min: 11.14 ms | Avg: 31.73 ms | Peak Max: 172.27 ms | Avg Jit: 19.71 ms`
				}
			},
			{
				heading: 'Limitations & Next Steps',
				paragraphs: [
					'Beacon v1.0 works on Windows for IPv4 monitoring, and I kept all the Winsock2 code isolated in prober.cpp so adding Linux/POSIX support later won\'t require rewriting the rest of the program. Next up:'
				],
				bullets: [
					'Cross-platform Linux/POSIX socket support alongside Winsock2',
					'Custom target lists via CLI flags or a config file instead of hardcoded defaults in main.cpp',
					'Concurrent multi-target probing with std::thread instead of probing targets one after another'
				]
			}
		]
	},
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
