import { describe, expect, it } from "vitest";
import { addItem, clearBought, removeItem, toggleItem } from "./shoppingList";

describe("shoppingList", () => {
	it("adds a trimmed item and ignores invalid input", () => {
		const items = addItem([], "  Leite ", 2);
		expect(items).toMatchObject([
			{ name: "Leite", quantity: 2, bought: false },
		]);
		expect(addItem(items, "   ", 1)).toBe(items);
		expect(addItem(items, "Pão", 0)).toBe(items);
	});

	it("toggles, removes and clears bought items", () => {
		const [milk, bread] = addItem(addItem([], "Leite", 1), "Pão", 1);
		const toggled = toggleItem([milk, bread], milk.id);
		expect(toggled[0].bought).toBe(true);
		expect(clearBought(toggled)).toEqual([bread]);
		expect(removeItem(toggled, bread.id)).toEqual([toggled[0]]);
	});
});
