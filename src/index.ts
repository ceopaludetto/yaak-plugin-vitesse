import type { PluginDefinition } from "@yaakapp/api";

import black from "./assets/vitesse-black.json";
import darkSoft from "./assets/vitesse-dark-soft.json";
import dark from "./assets/vitesse-dark.json";
import lightSoft from "./assets/vitesse-light-soft.json";
import light from "./assets/vitesse-light.json";

export const plugin: PluginDefinition = {
	themes: [
		{ id: "vitesse-black", label: "Vitesse Black", dark: true, ...black },
		{ id: "vitesse-dark", label: "Vitesse Dark", dark: true, ...dark },
		{ id: "vitesse-dark-soft", label: "Vitesse Dark Soft", dark: true, ...darkSoft },
		{ id: "vitesse-light", label: "Vitesse Light", dark: false, ...light },
		{ id: "vitesse-light-soft", label: "Vitesse Light Soft", dark: false, ...lightSoft },
	],
};
