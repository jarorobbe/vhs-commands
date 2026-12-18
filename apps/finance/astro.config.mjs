import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({ base: "/finance", vite: { plugins: [tailwindcss()] } });
