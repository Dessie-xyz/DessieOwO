import { bindings, defineConfig } from "cf/config";

export default defineConfig({
	worker: {
		name: "dessieowo3",
		compatibilityDate: "2026-04-08",
		compatibilityFlags: [
			"global_fetch_strictly_public",
		],
		entrypoint: "@astrojs/cloudflare/entrypoints/server",
		observability: {
			enabled: true,
		},
		env: {
			ASSETS: bindings.assets(),
		},
	},
});
