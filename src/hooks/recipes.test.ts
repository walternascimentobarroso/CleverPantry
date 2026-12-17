import { describe, expect, it } from "vitest";
import { matchIngredients } from "./recipes";
import { addItem } from "./shoppingList";

describe("matchIngredients", () => {
	it("matches on-hand items ignoring case and accents", () => {
		const items = addItem([], "FEIJÃO", 1, "pantry");
		expect(matchIngredients(["feijao", "arroz"], items)).toEqual([
			{ name: "feijao", have: true },
			{ name: "arroz", have: false },
		]);
	});

	it("ignores items still on the shopping list", () => {
		expect(matchIngredients(["arroz"], addItem([], "Arroz", 1))).toEqual([
			{ name: "arroz", have: false },
		]);
	});
});
