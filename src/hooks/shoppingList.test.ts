import { describe, expect, it } from "vitest";
import {
	addItem,
	consumeItem,
	daysLeft,
	expiryStatus,
	type Item,
	isConsumed,
	isInList,
	isOnHand,
	isUseFirst,
	migrateItem,
	purchaseTotal,
	removeItem,
	removeListItems,
	restockItem,
	storeItem,
	unconsumeItem,
	updateItem,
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

	it("restocks a pantry item once, keeping it in the pantry", () => {
		const pantry = addItem([], "Leite", 3, "fridge");
		const restocked = restockItem(pantry, pantry[0].id);
		expect(restocked).toMatchObject([
			{ name: "Leite", quantity: 1, location: "shopping" },
			{ name: "Leite", quantity: 3, location: "fridge" },
		]);
		expect(restockItem(restocked, pantry[0].id)).toBe(restocked);
		expect(restockItem(restocked, "missing")).toBe(restocked);
	});

	it("updates an item and rejects invalid changes", () => {
		const [item] = addItem([], "Leite", 1, "fridge", "2026-12-20");
		const changes = {
			name: " Arroz ",
			quantity: 4,
			location: "pantry" as const,
		};
		expect(updateItem([item], item.id, changes)).toMatchObject([
			{ name: "Arroz", quantity: 4, location: "pantry", expiresAt: undefined },
		]);
		const items = [item];
		expect(updateItem(items, item.id, { ...changes, name: " " })).toBe(items);
		expect(updateItem(items, item.id, { ...changes, quantity: 0 })).toBe(items);
	});

	it("stores and clears the used percentage", () => {
		const [item] = addItem([], "Leite", 1, "fridge");
		const changes = { ...item, usedPercent: 50 as const };
		const used = updateItem([item], item.id, changes);
		expect(used[0].usedPercent).toBe(50);
		const cleared = updateItem(used, item.id, {
			...changes,
			usedPercent: undefined,
		});
		expect(cleared[0].usedPercent).toBeUndefined();
	});

	it("consumes an item and can revert it keeping location and expiry", () => {
		const stored = addItem([], "Leite", 1, "fridge", "2026-12-20");
		const consumed = consumeItem(stored, stored[0].id, today);
		expect(consumed[0]).toMatchObject({
			location: "fridge",
			expiresAt: "2026-12-20",
			consumedAt: "2026-12-16",
		});
		expect(isConsumed(consumed[0])).toBe(true);
		expect(isOnHand(consumed[0])).toBe(false);
		expect(isUseFirst(consumed[0], today)).toBe(false);
		const reverted = unconsumeItem(consumed, stored[0].id);
		expect(isConsumed(reverted[0])).toBe(false);
		expect(isOnHand(reverted[0])).toBe(true);
	});

	it("restocks from a consumed item", () => {
		const stored = addItem([], "Leite", 1, "fridge");
		const consumed = consumeItem(stored, stored[0].id, today);
		expect(restockItem(consumed, stored[0].id)[0]).toMatchObject({
			name: "Leite",
			location: "shopping",
		});
	});

	it("stores purchase details, trimmed, and keeps them when location changes", () => {
		const [item] = addItem([], "Café", 1, "bought");
		const stored = storeItem([item], item.id, "pantry", undefined, {
			brand: " Delta ",
			store: "Mercadona",
			price: 4.5,
		});
		expect(stored[0]).toMatchObject({
			brand: "Delta",
			store: "Mercadona",
			price: 4.5,
		});
		expect(storeItem(stored, item.id, "fridge")[0].brand).toBe("Delta");
	});

	it("drops blank details and negative prices on update", () => {
		const [item] = addItem([], "Café", 1, "pantry");
		const [updated] = updateItem([item], item.id, {
			name: "Café",
			quantity: 1,
			location: "pantry",
			brand: "  ",
			price: -1,
		});
		expect(updated.brand).toBeUndefined();
		expect(updated.price).toBeUndefined();
	});

	it("sums price x quantity of the shopping list only", () => {
		const items = [
			{ id: "1", name: "Café", quantity: 2, location: "bought", price: 4.5 },
			{ id: "2", name: "Pão", quantity: 1, location: "shopping" },
			{ id: "3", name: "Leite", quantity: 3, location: "fridge", price: 1 },
		] as Item[];
		expect(purchaseTotal(items)).toBe(9);
	});

	it("scopes shopping items to a list and removes only that list's items", () => {
		let items = addItem([], "Leite", 1);
		items = addItem(items, "Pão", 1, "shopping", undefined, "casa");
		items = addItem(items, "Arroz", 1, "fridge", undefined, "casa");
		expect(isInList(items[2], "default")).toBe(true);
		expect(isInList(items[1], "casa")).toBe(true);
		expect(removeListItems(items, "casa").map((item) => item.name)).toEqual([
			"Arroz",
			"Leite",
		]);
	});
});
