import { defineConfig } from "vite";
import { fileURLToPath } from "node:url";

export default defineConfig({
  base: "./",
  build: {
    // Keep the two entry scripts independent so each also runs under file://.
    modulePreload: { polyfill: false },
    rolldownOptions: {
      input: ["index.html", "cv.html"].map((page) =>
        fileURLToPath(new URL(page, import.meta.url)),
      ),
    },
  },
});
