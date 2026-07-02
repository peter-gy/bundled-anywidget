import { defineConfig } from "vite";
import anywidgetBundle from "./js/anywidget-bundle/vite";

export default defineConfig({
	plugins: [
		anywidgetBundle({
			entry: "js/widget/index.ts",
			app: "js/widget.tsx",
			outDir: "src/bundled_anywidget/static",
			dev: { host: "127.0.0.1", port: 5173 },
			output: {
				entryFile: "widget.js",
				manualChunks(id) {
					if (!id.includes("/node_modules/")) return undefined;
					if (id.includes("/node_modules/@mui/")) return "mui";
					if (id.includes("/node_modules/@emotion/")) return "emotion";
					if (id.includes("/node_modules/react/") || id.includes("/node_modules/react-dom/")) {
						return "react";
					}
					return undefined;
				},
			},
		}),
	],
});
