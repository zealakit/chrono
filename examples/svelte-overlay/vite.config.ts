import { svelte } from "@sveltejs/vite-plugin-svelte";
import { defineConfig } from "vite";

export default defineConfig({
  resolve: { dedupe: ["svelte"] },
  plugins: [svelte()],
});
