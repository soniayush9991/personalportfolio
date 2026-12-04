import react from "@vitejs/plugin-react-swc";
import fs from "node:fs";
import path from "node:path";
import { defineConfig, type Plugin } from "vite";

/** Lets `npm run preview` serve /about from dist/about/index.html, as the production host should. */
const cleanUrls = (): Plugin => ({
  name: "clean-urls",
  configurePreviewServer(server) {
    server.middlewares.use((req, _res, next) => {
      const [url, query] = (req.url ?? "/").split("?");
      const route = url.replace(/\/+$/, "");
      if (route && !route.includes(".") && fs.existsSync(path.join(__dirname, "dist", route, "index.html"))) {
        req.url = `${route}/index.html${query ? `?${query}` : ""}`;
      }
      next();
    });
  },
});

export default defineConfig({
  server: { port: 8080 },
  preview: { port: 4173 },
  plugins: [react(), cleanUrls()],
  resolve: { alias: { "@": path.resolve(__dirname, "./src") } },
});
