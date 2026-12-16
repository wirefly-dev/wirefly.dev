// Screenshots of a pack's nodes for its README (docs/nodes/<file>.png): the editor under the top bar, the
// node selected and its inspector open, light theme, 1048×747 at 2× — as in every pack's README.
//
// A throwaway project with the pack installed and its example flow (from Wirefly's repository, ../wirefly):
//   mkdir /tmp/pack-demo && cd backend && WIREFLY_AUTH=off uv run wirefly run --port 1893 /tmp/pack-demo
//   curl -X POST localhost:1893/api/palette/install/git -H 'content-type: application/json' \
//        -d '{"url": "/home/.../wirefly-<pack>"}'
//   cp ../wirefly-<pack>/examples/<pack>.yaml /tmp/pack-demo/flows/ ; restart `wirefly run`
// Then, from this repository:
//   node scripts/pack-captures.mjs ../wirefly-<pack>/docs/nodes <node id>=<file> [<node id>=<file> ...]
//
// WIREFLY_URL (default http://localhost:1893), CHROMIUM (default /usr/bin/chromium).

import { mkdir } from 'node:fs/promises';
import { chromium } from 'playwright-core';

const APP = process.env.WIREFLY_URL ?? 'http://localhost:1893';
const VIEWPORT = { width: 1048, height: 747 + 52 }; // 52: the top bar, left out of the picture

const [out, ...pairs] = process.argv.slice(2);
if (!out || !pairs.length || pairs.some((p) => !p.includes('='))) {
	throw new Error('usage: pack-captures.mjs <out dir> <node id>=<file> [...]');
}

await mkdir(out, { recursive: true });
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM ?? '/usr/bin/chromium' });
try {
	const page = await browser.newPage({ viewport: VIEWPORT, deviceScaleFactor: 2, colorScheme: 'light' });
	await page.addInitScript(() => {
		localStorage.setItem('bn-theme', 'light');
		localStorage.setItem('bn-palette-shown', '0'); // the canvas and the inspector only
	});
	for (const pair of pairs) {
		const [id, file] = pair.split('=');
		await page.goto('about:blank'); // a fresh page: a hash change alone keeps the previous capture's style
		await page.goto(`${APP}/#/editor?node=${encodeURIComponent(id)}`, { waitUntil: 'networkidle' });
		await page.waitForTimeout(1000);
		await page.locator('button[title="Fit view"]').click(); // the whole flow, the node still selected
		await page.addStyleTag({ content: '.svelte-flow__minimap, .svelte-flow__panel .toolbar { display: none !important }' });
		await page.mouse.move(0, VIEWPORT.height - 1);
		await page.waitForTimeout(1200); // the fit's animation, and fresh statuses
		const top = await page.locator('header').first().evaluate((h) => h.getBoundingClientRect().bottom);
		await page.screenshot({ path: `${out}/${file}.png`, clip: { x: 0, y: top, width: VIEWPORT.width, height: VIEWPORT.height - top } });
		console.log(`  ${out}/${file}.png`);
	}
} finally {
	await browser.close();
}
