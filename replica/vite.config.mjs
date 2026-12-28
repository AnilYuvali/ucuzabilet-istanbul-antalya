import path from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Each git worktree gets its own dev port, chosen by its folder name, so they
// can run side by side. Keep in sync with .claude/launch.json.
const worktreePorts = {
  "Claude Opus": 5174,
  "Claude Fable": 5175,
  "Codex Astra": 5176,
  "Claude Opus Juice Design": 5177,
};
const checkout = path.basename(path.resolve(path.dirname(fileURLToPath(import.meta.url)), ".."));

export default defineConfig({
  base: "./",
  build: {
    modulePreload: false,
    cssCodeSplit: false,
    assetsDir: "",
    rollupOptions: { output: { format: "iife", inlineDynamicImports: true } },
    outDir: "dist/client",
  },
  optimizeDeps: {
    include: ["react", "react-dom/client"],
  },
  server: {
    host: "0.0.0.0",
    port: worktreePorts[checkout] ?? 5173,
    strictPort: true,
    allowedHosts: ["terminal.local"],
    warmup: {
      clientFiles: ["./src/main.jsx"],
    },
  },
  plugins: [react()],
});
