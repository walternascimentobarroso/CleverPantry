import { describe, expect, it } from "vitest";
import { detectTheme, isDark } from "./theme";

describe("theme", () => {
	it("uses the stored theme, otherwise system", () => {
		expect(detectTheme("dark")).toBe("dark");
		expect(detectTheme("nope")).toBe("system");
		expect(detectTheme(null)).toBe("system");
	});

	it("follows the system only in system mode", () => {
		expect(isDark("system", true)).toBe(true);
		expect(isDark("system", false)).toBe(false);
		expect(isDark("light", true)).toBe(false);
		expect(isDark("dark", false)).toBe(true);
	});
});
