import type { AstroUserConfig, ViteUserConfig } from "astro";
import { defineConfig } from "astro/config";
import type { PluginOption } from "vite";
import tailwindcss from "@tailwindcss/vite";

const config = defineConfig(
	{
		devToolbar: { enabled: false },
		vite: {
			plugins: [tailwindcss()] as PluginOption[],
		} as ViteUserConfig,
	}) satisfies AstroUserConfig;

export default config;