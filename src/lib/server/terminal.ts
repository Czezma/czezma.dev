import {
	certifications,
	education,
	experience,
	homelab,
	projects,
	site,
	skills
} from '#lib/data/site.ts';
import { writeups } from '#lib/data/writeups.ts';

const WIDTH = 76;

interface Palette {
	reset: string;
	bold: string;
	dim: string;
	gold: string;
	amber: string;
	crimson: string;
	green: string;
	white: string;
	muted: string;
	cyan: string;
}

const ANSI_PALETTE: Palette = {
	reset: '\x1b[0m',
	bold: '\x1b[1m',
	dim: '\x1b[2m',
	gold: '\x1b[1;93m',
	amber: '\x1b[33m',
	crimson: '\x1b[91m',
	green: '\x1b[92m',
	white: '\x1b[1;97m',
	muted: '\x1b[37m',
	cyan: '\x1b[96m'
};

const PLAIN_PALETTE: Palette = {
	reset: '',
	bold: '',
	dim: '',
	gold: '',
	amber: '',
	crimson: '',
	green: '',
	white: '',
	muted: '',
	cyan: ''
};

const LOGO_LINES = [
	'   ██████╗███████╗███████╗███████╗███╗   ███╗ █████╗ ',
	'  ██╔════╝╚══███╔╝██╔════╝╚══███╔╝████╗ ████║██╔══██╗',
	'  ██║       ███╔╝ █████╗    ███╔╝ ██╔████╔██║███████║',
	'  ██║      ███╔╝  ██╔══╝   ███╔╝  ██║╚██╔╝██║██╔══██║',
	'  ╚██████╗███████╗███████╗███████╗██║ ╚═╝ ██║██║  ██║',
	'   ╚═════╝╚══════╝╚══════╝╚══════╝╚═╝     ╚═╝╚═╝  ╚═╝'
];

function wrapText(text: string, maxWidth: number, indent = ''): string[] {
	const words = text.trim().split(/\s+/);
	const lines: string[] = [];
	let current = '';

	for (const word of words) {
		if (!current) {
			current = word;
		} else if (current.length + 1 + word.length <= maxWidth) {
			current += ' ' + word;
		} else {
			lines.push(indent + current);
			current = word;
		}
	}
	if (current) lines.push(indent + current);
	return lines;
}

function rule(p: Palette, title?: string): string {
	if (!title) {
		return `${p.dim}${'─'.repeat(WIDTH)}${p.reset}`;
	}
	const label = ` ${title} `;
	const rem = Math.max(2, WIDTH - 2 - label.length);
	return `${p.dim}──${p.reset}${p.gold}${label}${p.reset}${p.dim}${'─'.repeat(rem)}${p.reset}`;
}

function kv(p: Palette, key: string, value: string, keyWidth = 11): string {
	const padded = key.padEnd(keyWidth, ' ');
	return `  ${p.amber}${padded}${p.reset} ${value}`;
}

function headerBlock(p: Palette, subtitle?: string): string[] {
	const lines: string[] = [''];
	for (const line of LOGO_LINES) {
		lines.push(`${p.gold}${line}${p.reset}`);
	}
	lines.push('');
	lines.push(
		`  ${p.white}${site.name}${p.reset} ${p.dim}(@${site.handle})${p.reset}  ${p.dim}·${p.reset}  ${p.muted}${site.role}${p.reset}`
	);
	lines.push(
		`  ${p.green}●${p.reset} ${p.green}${site.availability}${p.reset}  ${p.dim}·${p.reset}  ${p.dim}${site.location}${p.reset}`
	);
	if (subtitle) {
		lines.push(`  ${p.dim}View:${p.reset} ${p.cyan}${subtitle}${p.reset}`);
	}
	lines.push('');
	return lines;
}

function navFooter(p: Palette): string[] {
	return [
		'',
		rule(p, 'TRY OTHER ENDPOINTS'),
		`  ${p.cyan}curl czezma.dev/projects${p.reset}   ${p.dim}C++ security tools & homelab builds${p.reset}`,
		`  ${p.cyan}curl czezma.dev/homelab${p.reset}    ${p.dim}Fedora server, Cisco 3560-CX switch & Pi-hole/Unbound${p.reset}`,
		`  ${p.cyan}curl czezma.dev/resume${p.reset}     ${p.dim}Education, certs, skills & experience${p.reset}`,
		`  ${p.cyan}curl czezma.dev/writeups${p.reset}   ${p.dim}Technical writeups readable in your terminal${p.reset}`,
		'',
		`  ${p.dim}Tip: append ?plain=1 for no color, or ?html=1 for raw HTML.${p.reset}`,
		''
	];
}

function renderHome(p: Palette): string {
	const lines = headerBlock(p);

	lines.push(rule(p, 'ABOUT'));
	for (const l of wrapText(site.bio, WIDTH - 2, '  ')) {
		lines.push(`${p.muted}${l}${p.reset}`);
	}
	lines.push('');

	lines.push(rule(p, 'PROFILE'));
	const earnedCerts = certifications
		.map((c) => (c.status === 'Earned' ? `${p.green}✓ ${c.name}${p.reset}` : `${p.amber}◐ ${c.name} (${c.date})${p.reset}`))
		.join(`  ${p.dim}·${p.reset}  `);
	lines.push(kv(p, 'Education', `${p.white}${education[0].school}${p.reset} ${p.dim}(A.S. CS, 4.0 GPA · ${education[0].period})${p.reset}`));
	lines.push(kv(p, 'Certs', earnedCerts));
	lines.push(kv(p, 'Homelab', `${p.muted}Fedora Linux · Cisco 3560-CX · Podman · Pi-hole v6 + Unbound · Tailscale${p.reset}`));
	lines.push(kv(p, 'Stack', `${p.muted}C++17 (Winsock2), Linux, Cisco IOS, TCP/IP, DNS/DNSSEC, Wireshark, Nmap${p.reset}`));
	lines.push('');

	lines.push(rule(p, 'FEATURED PROJECTS'));
	for (const proj of projects.filter((x) => x.featured)) {
		const statusColor = proj.status === 'Deployed' || proj.status === 'Live' ? p.green : p.gold;
		lines.push(
			`  ${p.white}▸ ${proj.name}${p.reset}  ${statusColor}[${proj.status}]${p.reset}`
		);
		for (const l of wrapText(proj.tagline, WIDTH - 4, '    ')) {
			lines.push(`${p.muted}${l}${p.reset}`);
		}
		if (proj.repoUrl) {
			lines.push(`    ${p.dim}${proj.repoUrl}${p.reset}`);
		}
	}
	lines.push('');

	lines.push(rule(p, 'LINKS'));
	lines.push(kv(p, 'Web', `${p.cyan}https://${site.domain}${p.reset}`));
	lines.push(kv(p, 'GitHub', `${p.cyan}${site.links.github}${p.reset}`));
	lines.push(kv(p, 'LinkedIn', `${p.cyan}${site.links.linkedin}${p.reset}`));
	lines.push(kv(p, 'Email', `${p.white}${site.email}${p.reset}`));
	lines.push(kv(p, 'Resume PDF', `${p.cyan}https://${site.domain}${site.resumePdfPath}${p.reset}`));

	lines.push(...navFooter(p));
	return lines.join('\n');
}

function renderProjects(p: Palette): string {
	const lines = headerBlock(p, '/projects');
	lines.push(rule(p, `PROJECTS (${projects.length})`));
	lines.push('');

	for (const proj of projects) {
		const statusColor = proj.status === 'Deployed' || proj.status === 'Live' ? p.green : p.gold;
		lines.push(`  ${p.white}${proj.name}${p.reset}  ${statusColor}[${proj.status}]${p.reset}`);
		lines.push(`  ${p.amber}Stack:${p.reset} ${p.dim}${proj.stack.join(' · ')}${p.reset}`);
		for (const l of wrapText(proj.outcome, WIDTH - 2, '  ')) {
			lines.push(`${p.muted}${l}${p.reset}`);
		}
		for (const h of proj.highlights) {
			const wrapped = wrapText(h, WIDTH - 6);
			wrapped.forEach((wl, idx) => {
				lines.push(idx === 0 ? `    ${p.gold}•${p.reset} ${p.dim}${wl}${p.reset}` : `      ${p.dim}${wl}${p.reset}`);
			});
		}
		if (proj.repoUrl) {
			lines.push(`  ${p.cyan}Repo:${p.reset}    ${proj.repoUrl}`);
		}
		if (proj.writeupSlug) {
			lines.push(`  ${p.cyan}Writeup:${p.reset} curl czezma.dev/writeups/${proj.writeupSlug}`);
		}
		lines.push('');
	}

	lines.push(...navFooter(p));
	return lines.join('\n');
}

function renderHomelab(p: Palette): string {
	const lines = headerBlock(p, '/homelab');
	lines.push(rule(p, 'FEDORA HOME SERVER & CISCO SWITCH'));
	for (const l of wrapText(homelab.summary, WIDTH - 2, '  ')) {
		lines.push(`${p.muted}${l}${p.reset}`);
	}
	lines.push('');

	lines.push(rule(p, 'HOST SPECS'));
	for (const spec of homelab.hostSpecs) {
		lines.push(kv(p, spec.label, `${p.white}${spec.value}${p.reset}`, 13));
	}
	lines.push('');

	lines.push(rule(p, 'RUNNING SERVICES'));
	for (const svc of homelab.services) {
		const dot = svc.status === 'Running' ? `${p.green}● RUNNING${p.reset}` : `${p.amber}○ PLANNED${p.reset}`;
		lines.push(`  ${p.white}${svc.name}${p.reset}  ${dot}`);
		lines.push(`    ${p.amber}Runtime:${p.reset}  ${p.dim}${svc.runtime}${p.reset}`);
		lines.push(`    ${p.amber}Endpoint:${p.reset} ${p.dim}${svc.endpoint}${p.reset}`);
		lines.push(`    ${p.amber}Security:${p.reset} ${p.dim}${svc.security}${p.reset}`);
		for (const l of wrapText(svc.summary, WIDTH - 4, '    ')) {
			lines.push(`${p.muted}${l}${p.reset}`);
		}
		lines.push('');
	}

	lines.push(rule(p, 'NEXT ON ROADMAP'));
	for (const item of homelab.roadmap) {
		const wrapped = wrapText(item, WIDTH - 6);
		wrapped.forEach((wl, idx) => {
			lines.push(idx === 0 ? `  ${p.gold}▸${p.reset} ${p.muted}${wl}${p.reset}` : `    ${p.muted}${wl}${p.reset}`);
		});
	}

	lines.push(...navFooter(p));
	return lines.join('\n');
}

function renderResume(p: Palette): string {
	const lines = headerBlock(p, '/resume');

	lines.push(rule(p, 'EDUCATION'));
	for (const ed of education) {
		const loc = ed.location ? ` (${ed.location})` : '';
		lines.push(`  ${p.white}${ed.school}${p.reset}${p.dim}${loc}${p.reset}  ${p.amber}[${ed.period}]${p.reset}`);
		lines.push(`  ${p.gold}${ed.degree}${p.reset}`);
		for (const l of wrapText(ed.details, WIDTH - 2, '  ')) {
			lines.push(`${p.muted}${l}${p.reset}`);
		}
		lines.push('');
	}

	lines.push(rule(p, 'CERTIFICATIONS'));
	for (const cert of certifications) {
		const badge = cert.status === 'Earned' ? `${p.green}✓ Earned${p.reset}` : `${p.amber}◐ ${cert.status}${p.reset}`;
		lines.push(`  ${p.white}${cert.name}${p.reset} ${p.dim}(${cert.code})${p.reset}  ${badge}  ${p.dim}· ${cert.date}${p.reset}`);
		for (const l of wrapText(cert.note, WIDTH - 4, '    ')) {
			lines.push(`${p.muted}${l}${p.reset}`);
		}
	}
	lines.push('');

	lines.push(rule(p, 'TECHNICAL SKILLS'));
	for (const grp of skills) {
		const label = `${grp.group}:`;
		const joined = grp.items.join(', ');
		const wrapped = wrapText(joined, WIDTH - 4, '    ');
		lines.push(`  ${p.amber}${label}${p.reset}`);
		for (const l of wrapped) {
			lines.push(`${p.muted}${l}${p.reset}`);
		}
	}
	lines.push('');

	lines.push(rule(p, 'EXPERIENCE'));
	for (const exp of experience) {
		lines.push(`  ${p.white}${exp.role}${p.reset} ${p.dim}— ${exp.organization} (${exp.period})${p.reset}`);
		for (const b of exp.bullets) {
			const wrapped = wrapText(b, WIDTH - 6);
			wrapped.forEach((wl, idx) => {
				lines.push(idx === 0 ? `    ${p.gold}•${p.reset} ${p.muted}${wl}${p.reset}` : `      ${p.muted}${wl}${p.reset}`);
			});
		}
	}
	lines.push('');
	lines.push(kv(p, 'PDF Copy', `${p.cyan}https://${site.domain}${site.resumePdfPath}${p.reset}`));
	lines.push(kv(p, 'Email', `${p.white}${site.email}${p.reset}`));

	lines.push(...navFooter(p));
	return lines.join('\n');
}

function renderWriteupsList(p: Palette): string {
	const lines = headerBlock(p, '/writeups');
	lines.push(rule(p, `TECHNICAL WRITEUPS (${writeups.length})`));
	lines.push('');

	for (const w of writeups) {
		lines.push(`  ${p.white}${w.title}${p.reset}`);
		lines.push(`  ${p.amber}${w.category.toUpperCase()}${p.reset}  ${p.dim}· ${w.date} · ${w.readTime} · ${w.tags.join(', ')}${p.reset}`);
		for (const l of wrapText(w.summary, WIDTH - 2, '  ')) {
			lines.push(`${p.muted}${l}${p.reset}`);
		}
		lines.push(`  ${p.cyan}Read:${p.reset} curl czezma.dev/writeups/${w.slug}`);
		lines.push('');
	}

	lines.push(...navFooter(p));
	return lines.join('\n');
}

function renderWriteupDetail(p: Palette, slug: string): { status: number; body: string } {
	const w = writeups.find((x) => x.slug === slug);
	if (!w) {
		return { status: 404, body: renderNotFound(p, `/writeups/${slug}`) };
	}

	const lines = headerBlock(p, `/writeups/${w.slug}`);
	lines.push(rule(p, w.category.toUpperCase()));
	for (const l of wrapText(w.title, WIDTH - 2, '  ')) {
		lines.push(`${p.white}${l}${p.reset}`);
	}
	lines.push(`  ${p.dim}${w.date} · ${w.readTime} · ${w.tags.join(' · ')}${p.reset}`);
	if (w.repoUrl) {
		lines.push(`  ${p.cyan}Repo:${p.reset} ${w.repoUrl}`);
	}
	lines.push('');

	for (const sec of w.sections) {
		lines.push(rule(p, sec.heading.toUpperCase()));
		for (const para of sec.paragraphs) {
			for (const l of wrapText(para, WIDTH - 2, '  ')) {
				lines.push(`${p.muted}${l}${p.reset}`);
			}
			lines.push('');
		}
		if (sec.image) {
			const cap = sec.image.caption ?? sec.image.alt;
			lines.push(`  ${p.cyan}[Photo]${p.reset} ${p.dim}https://${site.domain}${sec.image.src}${p.reset}`);
			for (const l of wrapText(cap, WIDTH - 4, '    ')) {
				lines.push(`${p.dim}${l}${p.reset}`);
			}
			lines.push('');
		}
		if (sec.bullets && sec.bullets.length > 0) {
			for (const b of sec.bullets) {
				const wrapped = wrapText(b, WIDTH - 6);
				wrapped.forEach((wl, idx) => {
					lines.push(idx === 0 ? `  ${p.gold}•${p.reset} ${p.muted}${wl}${p.reset}` : `    ${p.muted}${wl}${p.reset}`);
				});
			}
			lines.push('');
		}
		if (sec.callout) {
			lines.push(`  ${p.amber}[${sec.callout.title}]${p.reset}`);
			for (const l of wrapText(sec.callout.body, WIDTH - 4, '    ')) {
				lines.push(`${p.dim}${l}${p.reset}`);
			}
			lines.push('');
		}
		if (sec.code) {
			if (sec.code.label) {
				lines.push(`  ${p.dim}# ${sec.code.label}${p.reset}`);
			}
			for (const cl of sec.code.content.split('\n')) {
				lines.push(`  ${p.green}│${p.reset} ${p.white}${cl}${p.reset}`);
			}
			lines.push('');
		}
	}

	lines.push(...navFooter(p));
	return { status: 200, body: lines.join('\n') };
}

function renderNotFound(p: Palette, pathname: string): string {
	const lines = headerBlock(p, `${pathname} (404)`);
	lines.push(rule(p, '404 NOT FOUND'));
	lines.push(`  ${p.crimson}No terminal route found for:${p.reset} ${p.white}${pathname}${p.reset}`);
	lines.push(...navFooter(p));
	return lines.join('\n');
}

export function renderTerminalRoute(
	pathname: string,
	options: { color: boolean }
): { status: number; body: string } {
	const p = options.color ? ANSI_PALETTE : PLAIN_PALETTE;
	const clean = pathname.replace(/\/+$/, '') || '/';

	if (clean === '/') {
		return { status: 200, body: renderHome(p) };
	}
	if (clean === '/projects') {
		return { status: 200, body: renderProjects(p) };
	}
	if (clean === '/homelab') {
		return { status: 200, body: renderHomelab(p) };
	}
	if (clean === '/resume') {
		return { status: 200, body: renderResume(p) };
	}
	if (clean === '/writeups') {
		return { status: 200, body: renderWriteupsList(p) };
	}
	if (clean.startsWith('/writeups/')) {
		const slug = clean.slice('/writeups/'.length);
		return renderWriteupDetail(p, slug);
	}

	return { status: 404, body: renderNotFound(p, clean) };
}
