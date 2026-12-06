import vercel from "@sveltejs/adapter-vercel";
import cloudflare from "@sveltejs/adapter-cloudflare";
import { vitePreprocess } from "@sveltejs/vite-plugin-svelte";

// Cloudflare Pages is the main host (LiveATC blocks *.vercel.app origins).
// `ADAPTER=vercel` keeps the old Vercel build available.
const adapter = process.env.ADAPTER === "vercel" ? vercel() : cloudflare();

/** @type {import('@sveltejs/kit').Config} */
const config = {
	preprocess: vitePreprocess(),
	kit: { adapter },
};

export default config;
