import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig({
  define: {
    global: "window",
  },
  plugins: [react()],
  server: {
    proxy: {
      "/api": {
        target: "https://api-auction.tenzorsoft.uz",
        changeOrigin: true,
        secure: false,
        rewrite: (path) => path.replace(/^\/api/, ""),
      },
    },
  },
});
