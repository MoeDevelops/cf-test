import tailwindcss from "@tailwindcss/vite"
import { defineConfig } from "vite"
import { VitePWA } from "vite-plugin-pwa"
import solid from "vite-plugin-solid"

export default defineConfig({
  plugins: [
    tailwindcss(),
    solid(),
    VitePWA({
      registerType: "autoUpdate",
      includeAssets: ["icon.svg"],
      manifest: {
        name: "CF-Test",
        short_name: "CF-Test",
        description: "CF-Test app",
        theme_color: "#16a34a",
        background_color: "#111827",
        display: "standalone",
        icons: [
          {
            src: "icon.svg",
            sizes: "24x24",
            type: "image/svg+xml",
          },
        ],
      },
    }),
  ],
  server: {
    proxy: {
      "/api": {
        target: "http://localhost:3000",
        changeOrigin: true,
      },
    },
  },
  build: {
    outDir: "../../build/web",
    emptyOutDir: true,
  },
})
