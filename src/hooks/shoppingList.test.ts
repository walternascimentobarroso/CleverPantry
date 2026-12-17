import { describe, expect, it } from "vitest";
import {
	addItem,
	daysLeft,
	expiryStatus,
	isOnHand,
	isUseFirst,
	migrateItem,
	removeItem,
	storeItem,
} from "./shoppingList";

const today = new Date(2026, 11, 16);

describe("shoppingList", () => {
	it("adds a trimmed item to shopping and ignores invalid input", () => {
		const items = addItem([], "  Leite ", 2);
		expect(items).toMatchObject([
			{ name: "Leite", quantity: 2, location: "shopping" },
		]);
		expect(addItem(items, "   ", 1)).toBe(items);
		expect(addItem(items, "Pão", 0)).toBe(items);
	});

	it("adds new items at the top", () => {
		const items = addItem(addItem([], "Leite", 1), "Pão", 1);
		expect(items.map((item) => item.name)).toEqual(["Pão", "Leite"]);
	});

	it("adds an item straight to a pantry location with expiry", () => {
		const items = addItem([], "Leite", 1, "fridge", "2026-12-20");
		expect(items[0]).toMatchObject({
			location: "fridge",
			expiresAt: "2026-12-20",
		});
		expect(addItem(items, " ", 1, "fridge")).toBe(items);
	});

	it("stores an item with optional expiry and removes items", () => {
		const [bread, milk] = addItem(addItem([], "Leite", 1), "Pão", 1);
		const stored = storeItem([milk, bread], milk.id, "fridge", "2026-12-20");
		expect(stored[0]).toMatchObject({
			location: "fridge",
			expiresAt: "2026-12-20",
		});
		expect(
			storeItem(stored, milk.id, "pantry", "")[0].expiresAt,
		).toBeUndefined();
		expect(removeItem(stored, bread.id)).toEqual([stored[0]]);
	});

	it("computes days left and status", () => {
		expect(daysLeft("2026-12-16", today)).toBe(0);
		expect(daysLeft("2026-12-22", today)).toBe(6);
		expect(daysLeft("2026-12-15", today)).toBe(-1);
		expect(expiryStatus(-1)).toBe("expired");
		expect(expiryStatus(0)).toBe("today");
		expect(expiryStatus(3)).toBe("soon");
		expect(expiryStatus(4)).toBe("ok");
	});

	it("flags items to use first only when stored with a near expiry", () => {
		const base = { id: "1", name: "x", quantity: 1 } as const;
		expect(
			isUseFirst(
				{ ...base, location: "fridge", expiresAt: "2026-12-18" },
				today,
			),
		).toBe(true);
		expect(
			isUseFirst(
				{ ...base, location: "fridge", expiresAt: "2026-12-30" },
				today,
			),
		).toBe(false);
		expect(isUseFirst({ ...base, location: "fridge" }, today)).toBe(false);
		expect(
			isUseFirst(
				{ ...base, location: "shopping", expiresAt: "2026-12-16" },
				today,
			),
		).toBe(false);
	});

	it("migrates legacy items", () => {
		const legacy = { id: "1", name: "x", quantity: 1 };
		expect(migrateItem({ ...legacy, bought: true })).toEqual({
			...legacy,
			location: "pantry",
		});
		expect(migrateItem({ ...legacy, bought: false })).toEqual({
			...legacy,
			location: "shopping",
		});
	});

	it("moves an item to bought and back without losing it", () => {
		const [item] = addItem([], "Leite", 1);
		const bought = storeItem([item], item.id, "bought");
		expect(bought[0].location).toBe("bought");
		expect(isOnHand(bought[0])).toBe(false);
		expect(isUseFirst({ ...bought[0], expiresAt: "2026-12-16" }, today)).toBe(
			false,
		);
		expect(storeItem(bought, item.id, "shopping")[0].location).toBe("shopping");
	});
});
