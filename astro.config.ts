import sitemap from "@astrojs/sitemap";
import githubDark from "@shikijs/themes/github-dark";
import expressiveCode, { ExpressiveCodeTheme } from "astro-expressive-code";
import { defineConfig } from "astro/config";
import { site } from "./src/config";

// GitHub Dark에서 보라색만 블로그의 초록색으로 바꿉니다.
const codeTheme = new ExpressiveCodeTheme(
	JSON.parse(JSON.stringify(githubDark).replace(/#b392f0/gi, "#6fe0a0")),
);

export default defineConfig({
	site: site.url,
	integrations: [
		expressiveCode({
			themes: [codeTheme],
			useDarkModeMediaQuery: false,
			styleOverrides: {
				borderRadius: "0",
				borderColor: "#353535",
				codeBackground: "#181818",
				codeFontFamily: "var(--mono)",
				codeFontSize: "0.9rem",
				uiFontFamily: "var(--mono)",
				frames: {
					frameBoxShadowCssValue: "none",
					terminalBackground: "#181818",
					terminalTitlebarBackground: "#202020",
					terminalTitlebarBorderBottomColor: "#353535",
					editorTabBarBackground: "#202020",
				},
			},
		}),
		sitemap(),
	],
});
