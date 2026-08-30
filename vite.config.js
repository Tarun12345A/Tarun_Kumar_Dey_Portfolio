import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
// `base` must match the GitHub Pages project-site subpath exactly
// (https://Tarun12345A.github.io/Tarun_Kumar_Dey_Portfolio/) — every public
// asset reference in the app goes through src/utils/assetPath.js, which
// reads this value at runtime via import.meta.env.BASE_URL.
export default defineConfig({
  plugins: [react()],
  base: "/Tarun_Kumar_Dey_Portfolio/",
});
