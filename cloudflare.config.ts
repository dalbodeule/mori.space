import { bindings, defineConfig } from "cf/config";

export default defineConfig({
	worker: {
		name: "mori-space",
		compatibilityDate: "2026-09-19",
		compatibilityFlags: [
			"nodejs_compat",
		],
		entrypoint: "./src/worker.ts",
		observability: {
			redactQueryString: true,
			logs: {
				enabled: true,
				headSamplingRate: 1,
				invocationLogs: false,
				persist: true,
			},
			traces: {
				enabled: true,
				headSamplingRate: 0.05,
				persist: true,
			},
		},
		env: {
			SITE_URL: bindings.text("https://mori.space"),
			DB: bindings.d1({
				name: "mori-space",
				id: "844091f4-36dc-4933-b4fa-2744381c6499"
			}),
			CACHE: bindings.kv({
				id: "0f71745735e84428a04bc05de1953473",
			}),
			MEDIA: bindings.r2({
				name: "mori-space-media",
			}),
		}
	},
});
