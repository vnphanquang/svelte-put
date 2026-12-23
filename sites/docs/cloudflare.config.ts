import { defineConfig, triggers } from 'cf/config';

export default defineConfig({
	accountId: '691bd78232f3bf301e232bd774b7f0b8',
	worker: {
		name: 'svelte-put',
		compatibilityDate: '2026-12-22',
		triggers: [
			triggers.fetch({
				pattern: 'vnphanquang.com/projects/svelte-put*',
				zone: 'vnphanquang.com',
			}),
			triggers.fetch({
				pattern: 'vnphanquang.com/projects/svelte-put',
				zone: 'vnphanquang.com',
			}),
		],
	},
});
