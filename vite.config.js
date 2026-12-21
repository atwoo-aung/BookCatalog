import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { viteSingleFile } from "vite-plugin-singlefile";

// On a static server the root page opens the ready-made copy in docs.
// When Vite runs, load the editable React source instead.
const appEntry = {
  name: "book-library-entry",
  transformIndexHtml: {
    order: "pre",
    handler(html) {
      return html.replace(
        /<script id="static-entry">[\s\S]*?<\/script>/,
        '<script type="module" src="/src/main.jsx"></script>'
      );
    }
  }
};

export default defineConfig({
  base: "./",
  plugins: [appEntry, react(), viteSingleFile()],
  build: { outDir: "docs" }
});
