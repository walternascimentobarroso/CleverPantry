import { useEffect, useState } from "react";
import {
	addItem,
	type Item,
	type Location,
	migrateItem,
	removeItem,
	storeItem,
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
		) =>
			setItems((current) =>
				addItem(current, name, quantity, location, expiresAt),
			),
		store: (id: string, location: Location, expiresAt?: string) =>
			setItems((current) => storeItem(current, id, location, expiresAt)),
		markBought: (id: string) =>
			setItems((current) => storeItem(current, id, "bought")),
		unmarkBought: (id: string) =>
			setItems((current) => storeItem(current, id, "shopping")),
		remove: (id: string) => setItems((current) => removeItem(current, id)),
	};
}
