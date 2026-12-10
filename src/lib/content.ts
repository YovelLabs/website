// All site copy lives here, so it can change without touching the layout.

export const site = {
	name: 'YovelLabs',
	// the main address: www and agency.yovellabs.com redirect here (Cloudflare Redirect Rules)
	url: 'https://yovellabs.com',
	email: 'hello@yovellabs.com',
	// the headline in search results and link previews: the name plus what we do, under ~60 chars
	title: 'YovelLabs: AI agents and automation for your business',
	// one line under the name on the link preview picture (static/og-image.png)
	tagline: 'AI that works for you, built on your own data.',
	// Cloudflare Web Analytics site token (Web Analytics → the site → Manage site); it is
	// public, it ends up in the page anyway. Empty means no analytics.
	analyticsToken: '46437560c5da44658ae65c1b8d5396be',
	description:
		'YovelLabs builds AI agents, end-to-end automation and a Second Brain for your company, all on your own data. Get in touch by email.'
};

export const intro = {
	text: 'AI that works for you, built on your own data. Tell us what takes up your team’s time, and we’ll show you how to automate it.'
};

export const services = {
	label: 'What we build',
	items: [
		'AI Agents that do the work, not just answer questions',
		'Automation that runs your processes end to end',
		'Second Brain that keeps everything your company knows, ready to use'
	]
};
