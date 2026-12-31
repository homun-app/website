// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import starlight from '@astrojs/starlight';
import sidebarTopics from 'starlight-sidebar-topics';
import tailwindcss from '@tailwindcss/vite';
import react from '@astrojs/react';

// https://astro.build/config
export default defineConfig({
	site: 'https://homun.app',
	redirects: {
		'/it': '/it/docs/',
		// Homun has one page, the home. This one said the same things.
		'/homun': '/',
		// The public roadmap is no longer published: every old URL leads to Vision & Changelog.
		...Object.fromEntries([
			'',
			'homun-flow',
			'operational-workspace',
			'team-spaces-roles',
			'homun-mobile',
			'more-ways-to-reach-homun',
			'adaptive-company-intelligence',
			'voice-meeting-capture',
			'developer-platform',
			'client-work',
			'sales-operations',
			'content-marketing',
			'internal-operations',
			'customer-support',
			'mobile-companion',
			'shared-spaces',
			'voice-capture',
		].map((slug) => [slug ? `/roadmap/${slug}` : '/roadmap', '/vision/'])),
		// Homun 2 docs pages with no counterpart in Homun 0.3.
		'/guides/channels': '/guides/connectors/',
		'/guides/proactivity': '/guides/automations/',
		'/guides/self-hosting': '/guides/download/',
		'/reference/components': '/reference/architecture/',
		'/reference/decisions': '/reference/architecture/',
		'/reference/memory-model': '/docs/engramma/how-it-works/',
		'/it/guides/channels': '/it/guides/connectors/',
		'/it/guides/proactivity': '/it/guides/automations/',
		'/it/guides/self-hosting': '/it/guides/download/',
		'/it/reference/components': '/it/reference/architecture/',
		'/it/reference/decisions': '/it/reference/architecture/',
		'/it/reference/memory-model': '/it/docs/engramma/how-it-works/',
	},
	integrations: [
		// Documentation lives under /docs (and /it/docs), served by Starlight and
		// themed espresso to match the marketing site. Marketing pages (/, /roadmap,
		// /changelog) are plain Astro pages using their own Tailwind layer.
		starlight({
			title: 'Homun',
			description: 'A team of AI bots that works on your computer — documentation.',
			favicon: '/favicon.svg',
			logo: {
				light: './src/assets/brand/homun-wordmark-light.svg',
				dark: './src/assets/brand/homun-wordmark-dark.svg',
				replacesTitle: true,
				alt: 'Homun',
			},
			customCss: [
				'@fontsource/ibm-plex-sans/400.css',
				'@fontsource/ibm-plex-sans/600.css',
				'@fontsource/ibm-plex-mono/400.css',
				'@fontsource/space-grotesk/600.css',
				'./src/styles/starlight-theme.css',
			],
			// Default the docs to light (matching the marketing site); toggle still works.
			components: {
				Head: './src/components/docs/AnalyticsHead.astro',
				Header: './src/components/docs/Header.astro',
				Footer: './src/components/docs/Footer.astro',
				ThemeProvider: './src/components/docs/ThemeProvider.astro',
			},
			expressiveCode: {
				themes: ['github-dark', 'github-light'],
				styles: { borderRadius: '0.5rem' },
			},
			defaultLocale: 'root',
			locales: {
				root: { label: 'English', lang: 'en' },
				it: { label: 'Italiano', lang: 'it' },
			},
			social: [
				{ icon: 'github', label: 'GitHub', href: 'https://github.com/homun-app' },
			],
			plugins: [sidebarTopics([
				{
					label: 'Homun',
					link: '/docs/',
					items: [
						{
							label: 'Overview',
							translations: { it: 'Panoramica' },
							items: [
								{ label: 'Welcome', translations: { it: 'Benvenuto' }, slug: 'docs' },
								{ label: 'Getting started', translations: { it: 'Per iniziare' }, slug: 'guides/getting-started' },
								{ label: 'Core concepts', translations: { it: 'Concetti base' }, slug: 'concepts' },
								{ label: 'Settings', translations: { it: 'Impostazioni' }, slug: 'guides/settings' },
							],
						},
						{
							label: 'Using Homun',
							translations: { it: 'Usare Homun' },
							items: [
								{ label: 'Bots & chat', translations: { it: 'Bot e chat' }, slug: 'guides/chat' },
								{ label: 'Teams', translations: { it: 'Squadre' }, slug: 'guides/teams' },
								{ label: 'Plugins', translations: { it: 'Plugin' }, slug: 'guides/connectors' },
								{ label: 'Skills', translations: { it: 'Skill' }, slug: 'guides/skills' },
								{ label: "The bots' computer", translations: { it: 'Il computer dei bot' }, slug: 'guides/local-computer' },
								{ label: 'Approvals & safety', translations: { it: 'Approvazioni e sicurezza' }, slug: 'guides/security' },
								{ label: 'Routines', translations: { it: 'Routine' }, slug: 'guides/automations' },
								{ label: 'Memory', translations: { it: 'Memoria' }, slug: 'guides/memory' },
								{ label: 'Models', translations: { it: 'Modelli' }, slug: 'guides/models' },
								{ label: 'Your copy', translations: { it: 'La tua copia' }, slug: 'guides/your-copy' },
							],
						},
						{
							label: 'Get Homun',
							translations: { it: 'Ottieni Homun' },
							items: [
								{ label: 'Download', slug: 'guides/download' },
							],
						},
						{
							label: 'Reference',
							translations: { it: 'Riferimento' },
							items: [
								{ label: 'Architecture', translations: { it: 'Architettura' }, slug: 'reference/architecture' },
							],
						},
						{ slug: 'privacy' },
						{ slug: 'license' },
					],
				},
				{
					label: 'Engramma',
					link: '/docs/engramma/',
					items: [
						{ slug: 'docs/engramma', label: 'Overview' },
						{ slug: 'docs/engramma/install' },
						{ slug: 'docs/engramma/quickstart' },
						{ slug: 'docs/engramma/concepts' },
						{ slug: 'docs/engramma/how-it-works', label: 'How search works' },
						{ slug: 'docs/engramma/connect', label: 'Connect your assistants' },
						{ slug: 'docs/engramma/policies-and-reviewers' },
						{ slug: 'docs/engramma/sync', label: 'Sync between devices' },
						{ slug: 'docs/engramma/import-and-the-vault', label: 'Import and the vault' },
						{ slug: 'docs/engramma/documents', label: 'Your documents' },
						{ slug: 'docs/engramma/embed-it', label: 'Embed it' },
						{ slug: 'docs/engramma/compatibility' },
						{ slug: 'docs/engramma/privacy' },
						{ slug: 'docs/engramma/cli-reference', label: 'CLI reference' },
						{ slug: 'docs/engramma/whats-next', label: "What's next" },
					],
				},
				{
					label: 'Totum',
					link: '/docs/totum/',
					items: [
						{ slug: 'docs/totum', label: 'Overview', translations: { it: 'Panoramica' } },
						{ slug: 'docs/totum/install' },
						{ slug: 'docs/totum/pair' },
						{ slug: 'docs/totum/agents' },
						{ slug: 'docs/totum/away' },
						{ slug: 'docs/totum/notifications' },
						{ slug: 'docs/totum/watch' },
						{ slug: 'docs/totum/battery' },
						{ slug: 'docs/totum/troubleshooting' },
					],
				},
			])],
		}),
		react(),
		sitemap({
			// Keep internal specimen sheets and the historical roadmap out of the sitemap.
			filter: (page) => !page.includes('/dev/') && !page.endsWith('/roadmap/archive/'),
		}),
	],
	// Tailwind v4 powers the marketing pages only (imported via Base.astro).
	vite: {
		plugins: [tailwindcss()],
		// The React islands of the marketing pages: pre-bundled up front, so the dev
		// server does not re-optimize (504 "Outdated Optimize Dep") the first time an
		// island below the fold hydrates.
		optimizeDeps: {
			include: [
				'react',
				'react-dom/client',
				'@radix-ui/react-accordion',
				'@radix-ui/react-dropdown-menu',
				'@radix-ui/react-popover',
				'@radix-ui/react-slot',
				'class-variance-authority',
				'clsx',
				'lucide-react',
				'sonner',
				'tailwind-merge',
			],
		},
		preview: {
			allowedHosts: [".lhr.life"],
		},
	},
});
