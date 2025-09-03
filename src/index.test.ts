import { describe, expect, it } from "vitest";

import { plugin } from "./index";

describe("vitesse plugin", () => {
	it("exports plugin object", () => {
		expect(plugin).toBeTypeOf("object");
	});

	it("should contain two themes", () => {
		expect(plugin.themes).toHaveLength(2);
	});
});
