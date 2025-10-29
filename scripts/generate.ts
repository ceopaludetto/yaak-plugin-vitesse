import type { Theme } from "@yaakapp/api";

import { file } from "bun";

type ThemeColors = Pick<Theme, "base" | "components">;

const baseURL = "https://raw.githubusercontent.com/antfu/vscode-theme-vitesse/refs/heads/main/themes";

async function generateThemeFromName(name: string) {
	const res = await fetch(`${baseURL}/${name}.json`, { method: "GET" });
	if (!res.ok) throw new Error(`Failed to fetch theme [${name}] in GitHub`);

	const { colors } = await res.json();

	const theme: ThemeColors = {
		base: {
			surface: colors["editor.background"],
			surfaceActive: `${colors["terminal.ansiBrightGreen"]}30`,
			surfaceHighlight: colors["tab.hoverBackground"],

			text: colors["editor.foreground"],
			textSubtle: colors["tab.inactiveForeground"],
			textSubtlest: `${colors["tab.inactiveForeground"]}80`,

			border: colors["tab.border"],
			borderFocus: colors["tab.activeBorderTop"],
			borderSubtle: colors["tab.border"],
			selection: colors["editor.selectionBackground"],

			shadow: colors["scrollbar.shadow"],
			backdrop: colors["scrollbar.shadow"],

			notice: colors["terminal.ansiBrightYellow"],
			danger: colors["terminal.ansiBrightRed"],
			info: colors["terminal.ansiBrightBlue"],
			success: colors["terminal.ansiBrightGreen"],
			warning: colors["terminal.ansiBrightMagenta"],

			primary: colors["terminal.ansiBrightBlue"],
			secondary: colors["terminal.ansiBrightGreen"],
		},
	};

	const destination = file(`./src/assets/${name}.json`);
	await destination.write(JSON.stringify(theme));
}

await Promise.allSettled([
	generateThemeFromName("vitesse-black"),
	generateThemeFromName("vitesse-dark"),
	generateThemeFromName("vitesse-dark-soft"),
	generateThemeFromName("vitesse-light"),
	generateThemeFromName("vitesse-light-soft"),
]).then((res) => res.filter((item) => item.status === "rejected").forEach((item) => console.log(item.reason.message)));
