import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // The build-time renderer (src/entry-server.jsx) bundles its
  // dependencies so it runs in plain Node without ESM/CommonJS issues.
  ssr: { noExternal: true },
});
