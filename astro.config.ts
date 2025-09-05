import type { AstroUserConfig } from "astro";
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

const config = defineConfig(
	{
		devToolbar: { enabled: false },
		vite: {
			plugins: [tailwindcss()],
		},
	});

export default config satisfies AstroUserConfig;