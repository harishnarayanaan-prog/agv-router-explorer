import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  base: "/agv-router-explorer/simulation/",
  build: {
    outDir: "../../../simulation",
    emptyOutDir: false,
  },
});
