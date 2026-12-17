import { describe, expect, it } from "vitest";
import en from "./en.json";
import { detectLocale } from "./locale";
import pt from "./pt.json";

describe("i18n", () => {
	it("has the same keys in every language", () => {
		expect(Object.keys(en).sort()).toEqual(Object.keys(pt).sort());
	});

	it("prefers the stored locale, then the browser, then english", () => {
		expect(detectLocale("pt", "en-US")).toBe("pt");
		expect(detectLocale(null, "pt-BR")).toBe("pt");
		expect(detectLocale("fr", "fr-FR")).toBe("en");
		expect(detectLocale(null, "de")).toBe("en");
	});
});
