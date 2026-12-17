import { useEffect, useState } from "react";
import {
	addItem,
	consumeItem,
	type Item,
	type ItemChanges,
	type Location,
	migrateItem,
	type PurchaseDetails,
	removeItem,
	removeListItems,
	restockItem,
	storeItem,
	unconsumeItem,
	updateItem,
} from "./shoppingList";

const STORAGE_KEY = "shopping-list";

function loadItems(): Item[] {
	try {
		return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]").map(
			migrateItem,
		);
	} catch {
		return [];
	}
}

export function useShoppingList() {
	const [items, setItems] = useState<Item[]>(loadItems);

	useEffect(() => {
		localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
	}, [items]);

	return {
		items,
		add: (
			name: string,
			quantity: number,
			location?: Location,
			expiresAt?: string,
			listId?: string,
		) =>
			setItems((current) =>
				addItem(current, name, quantity, location, expiresAt, listId),
			),
		store: (
			id: string,
			location: Location,
			expiresAt?: string,
			details?: PurchaseDetails,
		) =>
			setItems((current) =>
				storeItem(current, id, location, expiresAt, details),
			),
		markBought: (id: string) =>
			setItems((current) => storeItem(current, id, "bought")),
		unmarkBought: (id: string) =>
			setItems((current) => storeItem(current, id, "shopping")),
		consume: (id: string) => setItems((current) => consumeItem(current, id)),
		unconsume: (id: string) =>
			setItems((current) => unconsumeItem(current, id)),
		restock: (id: string) => setItems((current) => restockItem(current, id)),
		update: (id: string, changes: ItemChanges) =>
			setItems((current) => updateItem(current, id, changes)),
		remove: (id: string) => setItems((current) => removeItem(current, id)),
		removeList: (listId: string) =>
			setItems((current) => removeListItems(current, listId)),
	};
}
